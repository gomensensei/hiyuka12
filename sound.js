// Camera, UI and dinosaur cues, plus the original seven spoken takes.
// Only create the audio context after a gesture.  Playback never gates scoring.
(() => {
  'use strict'
  const spriteURL = new URL('audio/voice.js', document.currentScript?.src || document.baseURI)
  const clips = {
    intro: [0, 4.87], fukui: [0, 1.08], kani: [1.16, .78], kyoryu: [2.05, .74],
    hai: [2.9, .42], hiyuka: [3.36, 1.51], aru: [0,.714],
    rally:[0,1.385],thanks:[0,.706],
    call1: [2.9, 1.97], call2: [5.02, 2.60], call3: [7.75, 2.40], call4: [10.35, 2.47]
  }
  const db = value => Math.pow(10, value / 20)
  let ctx, master, ui, fx, speech, noise, muted = false
  let sample, extraTake, loading, decoding, currentVoice, request = 0, lastTake = 0
  const active = new Set()
  let bg, bgNode, bgKey, requested, bgLevel=0, speaking=false, movie=false, generation=0
  const library = {}
  function balance(){
    if(bg)set(bg, movie||muted?0:bgLevel*(speaking?.22:1),!bgLevel ? .047 : movie ? .059 : .17)
  }
  function music(key,level){
    requested=key;bgLevel=level
    if(!ctx||!bg)return
    balance()
    if(!level||bgKey===key||!library[key])return
    const ticket=++generation
    library[key].then(buf=>{
      if(!buf||ticket!==generation||requested!==key||!bgLevel)return
      if(bgNode){set(bgNode.gain,0,.055);bgNode.src.stop(ctx.currentTime+.34)}
      const src=ctx.createBufferSource(),v=gain(bg,0)
      src.buffer=buf;src.loop=true;src.connect(v)
      src.onended=()=>v.disconnect()
      src.start();set(v,1,.06)
      bgNode={gain:v,src};bgKey=key
    })
  }
  function adjustEffects(){
    if(!fx)return
    const attack=movie||speaking?.012:.12
    set(fx,db(movie?-20:speaking?-8:-2),attack)
    set(ui,db(movie?-15:speaking?-10:-5),attack)
  }
  function soundtrack(value){movie=value;balance();adjustEffects()}
  let cheerAt=-4
  function cheers(){
    if(ctx.currentTime-cheerAt<1.05)return
    cheerAt=ctx.currentTime
    library.cheers?.then(buffer=>{
      if(!buffer||muted)return
      const node=ctx.createBufferSource(),v=gain(fx,.00001)
      node.buffer=buffer;node.connect(v);active.add(node)
      const t=ctx.currentTime,offset=Math.random()*.85
      v.gain.exponentialRampToValueAtTime(.72,t+.072)
      v.gain.setValueAtTime(.63,t+.65)
      v.gain.exponentialRampToValueAtTime(.0001,t+2.22)
      node.onended=()=>{active.delete(node);v.disconnect()}
      node.start(t,offset,2.28)
    })
  }

  function load() {
    if (window.HIYU_VOICE_MP3) return Promise.resolve(window.HIYU_VOICE_MP3)
    if (!loading) loading = new Promise(resolve => {
      const script = document.createElement('script')
      script.onload = script.onerror = () => {
        loading = null
        script.remove()
        resolve(window.HIYU_VOICE_MP3)
      }
      script.src = spriteURL.href
      document.head.append(script)
    })
    return loading
  }

  function prepare() {
    if (sample) return Promise.resolve(sample)
    if (!decoding) decoding = load().then(data => {
      if (!data) return
      const bytes = Uint8Array.from(atob(data), c => c.charCodeAt(0))
      return new Promise((resolve, reject) => ctx.decodeAudioData(bytes.buffer, resolve, reject))
    }).then(buffer => (sample = buffer)).catch(() => null).finally(() => { decoding = null })
    return decoding
  }
  load() // local script transport permits opening index.html on disk

  function gain(output, level) {
    const node = ctx.createGain()
    node.gain.value = level
    node.connect(output)
    return node
  }
  function unlock() {
    if (muted) return false
    try {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext
        if (!AC) return false
        ctx = new AC({latencyHint: 'interactive'})
        const limiter = ctx.createDynamicsCompressor()
        limiter.threshold.value = -6
        limiter.knee.value = 4
        limiter.ratio.value = 12
        limiter.attack.value = .002
        limiter.release.value = .11
        limiter.connect(ctx.destination)
        master = gain(limiter, db(-1.5))
        speech = gain(master, db(1))
        fx = gain(master, db(-2))
        ui = gain(master, db(-5))
        bg = gain(master,0)
        for(const [id,b64] of Object.entries(window.gameSounds||{})){
          const bytes=Uint8Array.from(atob(b64),ch=>ch.charCodeAt(0))
          library[id]=ctx.decodeAudioData(bytes.buffer).catch(()=>null)
        }
        if(requested)music(requested,bgLevel)
        noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
        const data = noise.getChannelData(0)
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
        const silent = ctx.createBufferSource()
        silent.buffer = ctx.createBuffer(1, 1, ctx.sampleRate)
        silent.connect(master)
        silent.start()
        prepare()
        if (window.HIYU_ARU_MP3) {
          const bytes = Uint8Array.from(atob(window.HIYU_ARU_MP3), x => x.charCodeAt(0))
          extraTake = new Promise((resolve, reject) => ctx.decodeAudioData(bytes.buffer, resolve, reject)).catch(() => null)
        }
      }
      if (ctx.state !== 'running') ctx.resume().catch(() => {})
      return true
    } catch { return false }
  }
  function set(node, level, time = .012) {
    const t = ctx.currentTime
    node.gain.cancelScheduledValues(t)
    node.gain.setTargetAtTime(level, t, time)
  }
  function duck(key, seconds) {
    speaking=!!seconds;balance()
    adjustEffects()
    window.dispatchEvent(new CustomEvent('hiyu:voice', {detail: {key, seconds}}))
  }
  function stopVoice() {
    request++
    if (!currentVoice) return
    const {node, volume, key} = currentVoice
    currentVoice = null
    set(volume, 0, .005)
    node.stop(ctx.currentTime + .026)
    duck(key, 0)
  }
  function voice(key) {
    if (!ctx || muted) return 0
    if (key === 'call') {
      // Rotate the four original interpretations without consecutive repeats.
      lastTake = lastTake ? 1 + ((lastTake + Math.floor(Math.random() * 3)) % 4)
                          : 1 + Math.floor(Math.random() * 4)
      key += lastTake
    }
    if (!Object.prototype.hasOwnProperty.call(clips, key)) return 0
    stopVoice()
    const ticket = request
    const [start, seconds] = clips[key]
    function speak(buffer) {
      if (ticket !== request || !buffer || muted) return
      const node = ctx.createBufferSource()
      const volume = gain(speech, ['team','rally','thanks'].includes(key)?1.8:1)
      node.buffer = buffer
      node.connect(volume)
      currentVoice = {node, volume, key}
      node.onended = () => {
        volume.disconnect()
        if (currentVoice?.node === node) {
          currentVoice = null
          duck(key, 0)
        }
      }
      node.start(ctx.currentTime, start, seconds)
      duck(key, seconds)
    }
    if (key === 'aru') extraTake?.then(speak)
    else if (library[key]) library[key].then(speak)
    else if (sample) speak(sample)
    else prepare().then(speak)
    return seconds
  }
  function mute(value) {
    muted = Boolean(value)
    balance()
    if (!ctx) return
    set(master, muted ? 0 : db(-1.5), .004)
    if (muted) {
      stopVoice()
      for (const node of active) node.stop(ctx.currentTime + .02)
    }
  }

  // A single trigger can mix several short components. Schedule them on the
  // audio clock so the lens, mirror and second curtain remain tightly aligned.
  function play(key) {
    if (!ctx || muted || active.size > 110) return 0
    const t = ctx.currentTime
    const output = ['tap', 'focus', 'swipe', 'tick'].includes(key) ? ui : fx
    const jitter = .97 + Math.random() * .06
    let duration = 0
    function component(source, end, dt, length, level, attack, hold = 0) {
      const at = t + dt
      const envelope = gain(output, 0)
      envelope.gain.setValueAtTime(0, at)
      envelope.gain.linearRampToValueAtTime(level, at + attack)
      if (hold) envelope.gain.setValueAtTime(level * .85, at + attack + hold)
      envelope.gain.exponentialRampToValueAtTime(.00005, at + length)
      end.connect(envelope)
      active.add(source)
      source.onended = () => {
        active.delete(source)
        envelope.disconnect()
      }
      source.start(at)
      source.stop(at + length + .002)
      duration = Math.max(duration, dt + length)
    }
    function tone(dt, from, to, length, level, type = 'sine', attack = .003, hold = 0) {
      const node = ctx.createOscillator()
      node.type = type
      node.frequency.setValueAtTime(from, t + dt)
      node.frequency.exponentialRampToValueAtTime(to, t + dt + length * .78)
      component(node, node, dt, length, level, attack, hold)
    }
    function rush(dt, from, to, length, level, attack = .002, q = .9, hold = 0) {
      const node = ctx.createBufferSource()
      node.buffer = noise
      node.loop = true
      node.playbackRate.value = .88 + Math.random() * .24
      const filter = ctx.createBiquadFilter()
      filter.type = 'bandpass'
      filter.Q.value = q
      filter.frequency.setValueAtTime(from, t + dt)
      filter.frequency.exponentialRampToValueAtTime(to, t + dt + length * .8)
      node.connect(filter)
      component(node, filter, dt, length, level, attack, hold)
    }
    function bell(dt, hz, level = .18, length = .42) {
      tone(dt, hz, hz, length, level, 'sine', .004)
      tone(dt, hz * 2.012, hz * 2, length * .53, level * .28)
      tone(dt, hz * 3.97, hz * 3.97, length * .23, level * .095)
    }
    function sparkle(dt, notes, step, level = .16) {
      notes.forEach((hz, i) => bell(dt + step * i, hz, level, i === notes.length - 1 ? .65 : .37))
    }
    function stomp(dt, level) {
      tone(dt, 180 * jitter, 40, .44, level * .63, 'sine', .005)
      tone(dt + .018, 95, 48, .58, level * .36, 'triangle', .02)
      rush(dt, 890, 95, .26, level * .37)
      rush(dt + .03, 290, 92, .57, level * .47, .024)
    }
    switch (key) {
      case 'ropeReady':
        stomp(0,.55);stomp(.19,.55)
        tone(.38,1090,1710,.28,.134,'square',.017)
        break
      case 'bow':
        rush(0,940,140,.37,.28)
        stomp(.19,1);stomp(.28,.6)
        bell(.61,1567,.135,.6);bell(.71,1975,.115,.52)
        break
      case 'combo':
        sparkle(0,[740,1109,1480,2217],.037,.105)
        stomp(0,.32)
        break
      case 'crowd':
        cheers()
        duration=2.3;break
      case 'clap':
        for(let j=0;j<16;j++){
          const delay=.035*j+Math.random()*.056
          rush(delay,1300+Math.random()*1650,970,.12,.33,.001,1.7)
          rush(delay+.012,827,270,.098,.2,.001)
        }
        break
      case 'tally':
        tone(0,990,1710,.067,.069,'triangle')
        tone(.024,1460,1920,.066,.05);break
      case 'jump':
        tone(0,240,692,.16,.165,'triangle');rush(0,420,1280,.125,.17);break
      case 'land':
        tone(0,135,58,.136,.37);rush(.004,875,260,.162,.3);break
      case 'whoosh':
        rush(0,540,2890,.16,.24,.045,1.85)
        rush(.045,1900,370,.175,.225,.044);break
      case 'levelup':
        sparkle(0,[583,826,1104,1387,1653],.043,.123)
        bell(.222,2200,.105,.52);break
      case 'charge':case 'rise':
        tone(0,186,1028,.68,.13,'triangle',.061,.25)
        rush(0,245,3400,.73,.12,.14,1.75,.22)
        for(let j=0;j<7;j++)bell(.069*j,550+59*j*j,.048,.19)
        break
      case 'chain':
        for(let j=0;j<3;j++){rush(.046*j,3400,1850,.041,.18,.001,3);tone(.046*j,1130,512,.04,.049,'triangle')}
        break
      case 'pedal':
        rush(0,670,1770,.2,.18,.016,1.7)
        tone(.015,200,100,.12,.2,'triangle');break
      case 'cycleBrake':
        rush(0,3850,450,.29,.32,.006,2.3)
        tone(.023,745,1156,.16,.079,'triangle')
        tone(.16,1200,540,.148,.052);break
      case 'cycleBell':
        bell(0,1425,.196,.84);bell(.115,1900,.14,.72);bell(.21,1425,.18,.85)
        break
      case 'curtain':
        rush(0,375,1200,.42,.44,.079,1.9,.1)
        tone(.095,167,731,.27,.15,'triangle');break
      case 'knock':
        tone(.019,800,360,.09,.115,'square')
        bell(.067,1760,.067,.24)
        tone(0,199,49,.22,.5)
        rush(.003,830,293,.124,.39,.001,1.34)
        rush(.031,3000,710,.085,.25)
        break
      case 'thump':
        tone(0, 290*jitter, 64, .18, .44, 'triangle')
        rush(.025, 720, 3900, .15, .29)
        tone(.02, 460*jitter, 1410, .18, .15)
        break
      case 'crash':
        for(let j=0;j<7;j++){
          rush(j*.083, 2100-j*132, 115, .29, .33)
          tone(j*.083, 398*jitter-j*40, 60, .24, .23, 'triangle')
        }
        break
      case 'brake':
        rush(0, 2900, 704, .45, .37, .01, 1.8, .05)
        tone(.04, 1430, 480, .36, .054, 'sine', .08)
        break
      case 'wheel':
        rush(0, 630, 236, .14, .18)
        tone(.035, 160, 75, .1, .15, 'triangle')
        break
      case 'station':
        bell(0, 1100, .15, .92)
        bell(.17, 884, .16, .96)
        rush(0, 1950, 220, .78, .23)
        break
      case 'bite':
      case 'crunch':
        tone(0, 340*jitter, 76, .11, .33, 'triangle')
        rush(.009, 1857, 4100, .12, .35)
        rush(.042, 2138, 820, .115, .28)
        tone(.063, 149, 388, .134, .21)
        if(key==='crunch')for(let i=0;i<4;i++)rush(.02*i, 5320, 1016, .08, .37)
        break
      case 'cue0':case 'cue1':case 'cue2':{
        const hz=[465,635,905][+key[3]]
        tone(0, hz*1.6, hz, .119, .38, 'triangle')
        rush(0, 1420, 600, .062, .19)
        break
      }
      case 'static':
        rush(0, 4500, 1700, .34, .24, .004, .7, .08)
        tone(.043, 860, 210, .23, .099, 'square')
        break
      case 'applause':
        for(let j=0;j<32;j++)rush(Math.random()*.6,1300+Math.random()*1800,470,.16,.17,.003,.72)
        bell(.03, 1330, .17, .53)
        break
      case 'smooch':
        tone(.005, 505, 1160, .13, .23)
        tone(.112, 970, 320, .086, .31)
        rush(.118, 3260, 3880, .09, .24)
        bell(.18, 1600, .14, .58)
        break
      case 'talk':
        tone(0, 324*jitter, choosePitch(), .099, .135, 'triangle')
        function choosePitch(){ return 235+Math.random()*275 }
        break
      case 'recoil':
        tone(0,630,168,.11,.29,'triangle')
        tone(.10,168,492,.14,.26,'triangle')
        tone(.22,492,303,.105,.15,'triangle')
        break
      case 'slap':
        rush(0, 620, 3200, .085, .48)
        rush(.039, 2840, 570, .25, .62, .0009)
        tone(.035, 290, 50, .22, .6, 'triangle')
        tone(.08, 730, 120, .25, .15,'square')
        break
      case 'sun':case 'seed':case 'water':{
        const f={sun:645,seed:272,water:442}[key]
        tone(0, f*jitter, f*2.1, .15, .2, 'sine')
        rush(.002, f*3, f, .108, .22)
        if(key==='water')tone(.054, 290, 890, .19, .15)
        if(key==='seed')rush(.03, 3500, 800, .08, .17)
        if(key==='sun')bell(.013, 1650, .07, .21)
        break
      }
      case 'tap':
        tone(0, 710 * jitter, 1220, .1, .25)
        rush(0, 2400, 1200, .045, .11)
        break
      case 'tick':
        tone(0, 980 * jitter, 700, .064, .19, 'triangle')
        rush(0, 2600, 1900, .036, .12)
        break
      case 'focus':
        tone(0, 1396, 1396, .049, .14, 'sine', .004, .018)
        tone(.057, 1760, 1760, .072, .145, 'sine', .004, .02)
        break
      case 'shutter':
        // A spring catches, then the shutter curtains run in quick succession.
        rush(0, 3900, 1100, .062, .6, .0007)
        tone(0, 1680 * jitter, 400, .04, .21, 'triangle', .001)
        tone(.006, 470, 133, .107, .4, 'triangle', .001)
        rush(.009, 1300, 310, .115, .5, .0015, .57, .013)
        rush(.052, 870, 3700, .13, .26, .033, 2)
        rush(.092, 3900, 610, .11, .59, .001, .75, .011)
        tone(.093, 930 * jitter, 153, .06, .27, 'triangle', .001)
        tone(.094, 2350 * jitter, 2080, .096, .075, 'sine', .001)
        rush(.114, 2450, 980, .18, .32, .004, 1.1, .016)
        tone(.116, 260, 110, .145, .18)
        rush(.166, 1520, 1180, .072, .15)
        break
      case 'good':
        sparkle(.074, [784, 1046.5], .085, .21)
        break
      case 'perfect':
        sparkle(.073, [784, 1046.5, 1318.5, 1568], .064, .21)
        bell(.274, 1046.5, .12, .51)
        break
      case 'miss':
        tone(.095, 540, 431, .18, .21, 'triangle', .007, .042)
        tone(.223, 392, 268, .28, .18, 'triangle', .006, .05)
        break
      case 'stamp':
        rush(0, 880, 330, .13, .47, .002, .68, .006)
        tone(.001, 390 * jitter, 114, .16, .39, 'triangle', .002)
        tone(.069, 620 * jitter, 1090, .1, .13)
        break
      case 'step':
        stomp(0, .86)
        break
      case 'roar': {
        // A growl and a higher answering squeak. A subharmonic vibrato adds rasp.
        for (const [pitch, hz] of [[1, 585], [.51, 1260]]) {
          const node = ctx.createOscillator()
          node.type = 'sawtooth'
          node.frequency.setValueAtTime(82 * pitch, t)
          node.frequency.exponentialRampToValueAtTime(290 * pitch * jitter, t + .128)
          node.frequency.exponentialRampToValueAtTime(216 * pitch, t + .27)
          node.frequency.exponentialRampToValueAtTime(244 * pitch, t + .36)
          node.frequency.exponentialRampToValueAtTime(60 * pitch, t + .61)
          const mod = ctx.createOscillator()
          mod.frequency.setValueAtTime(35 * jitter, t)
          mod.frequency.linearRampToValueAtTime(22, t + .65)
          mod.connect(gain(node.frequency, 23 * pitch))
          mod.start(t)
          mod.stop(t + .83)
          const filter = ctx.createBiquadFilter()
          filter.type = 'bandpass'
          filter.frequency.setValueAtTime(hz * .63, t)
          filter.frequency.exponentialRampToValueAtTime(hz * 1.25, t + .14)
          filter.frequency.exponentialRampToValueAtTime(hz * .37, t + .6)
          filter.Q.value = 1.5
          node.connect(filter)
          component(node, filter, 0, .82, .34, .094, .34)
        }
        rush(.01, 1560, 290, .83, .19, .105, 1.04, .31)
        rush(.078, 410, 126, .73, .47, .05, .65, .26)
        rush(.368, 1100, 380, .53, .31, .099, .96)
        tone(.086, 140, 52, .67, .19, 'triangle', .042, .2)
        break
      }
      case 'transform':
        rush(0, 310, 4360, .92, .3, .42, 1.3)
        sparkle(.014, [392, 523.25, 659.25, 784, 1046.5, 1318.5, 1568, 2093], .067)
        stomp(.59, .68)
        bell(.61, 784, .18, .75)
        bell(.61, 1046.5, .18, .84)
        break
      case 'bonus':
        for(let j=0;j<5;j++)rush(.041*j,2600,950,.069,.22,.002)
        stomp(.236,.7)
        tone(.234,329,119,.146,.082,'sawtooth')

        sparkle(0, [523.25, 659.25, 784, 1046.5, 1568], .092, .19)
        tone(.37, 261.63, 261.63, .53, .21, 'triangle', .012)
        break
      case 'results':
        sparkle(0, [523.25, 659.25, 784], .102, .2)
        sparkle(.412, [659.25, 784, 1046.5], .097, .2)
        bell(.61, 1318.5, .12, .68)
        tone(.61, 523.25, 523.25, .68, .14, 'triangle', .01, .1)
        break
      case 'rare':
        sparkle(0, [1046.5, 1318.5, 1568, 2093, 2637, 3136], .048, .13)
        sparkle(.24, [784, 1046.5, 1568], .083, .15)
        break
      case 'swipe':
        rush(0, 630, 3490, .22, .19, .074)
        rush(.026, 1430, 630, .2, .115, .04)
        break
    }
    return duration
  }
  const duration = key => key === 'call' ? 2.6 : clips[key]?.[1] || 0
  window.SFX = Object.freeze({unlock, mute, play, voice, stopVoice, duration,music,soundtrack})
})()
