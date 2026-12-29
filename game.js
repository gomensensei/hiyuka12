'use strict'
const $all=s=>Array.from(document.querySelectorAll(s))
const storageKey='tool48:hiyuka12:1'
const titleWords=['坂川陽香','ハタチの','十二番勝負!']
const memories=[
 '2019.12.28　陽香以 Team 8 福井縣代表身分首次登台。說到福井，你會想起甚麼？',
 '「円」畫成一個圓，再讓它「スイー」滑過去。SNS 的答案則是 Speak nice speak！',
 '十一位新成員的大繩挑戰。八十次的目標，原來還可以跟主持人商量。',
 '戴上藍白車頭帽，綁起雙馬尾。福井放送的「かがやきちゃん」出發！',
 '從福井到東京，手上總有一盒沙律。「サラダ坂川」這個暱稱就是這樣來的。',
 '陽香拿起咪高峰，獨自介紹新劇場。從相片牆到座椅，全場都是她的舞台。',
 '2025.12.04　日本武道館。陽香把平日留意到的成員小習慣，變成全場一起笑的 MC。',
 '「ひゆか」加上「かに」，就是「ひゆかに」！這次只用三張相紙，還有機會遇到恐龍。',
 '《全力エンタメ学園》的臉部印章挑戰。這個表情，值得再蓋一次！',
 '陽香穿深藍，羚海穿亮藍。這次讓水上競技的造型走進運動會，兩人一起衝線。',
 '兩人的冠名節目《AKB48れみひゅーレディオ!!》。在這間錄音室，接話的時機由你決定。',
 '2025.08.13　《意思の大木》發行。陽香與羚海同站雙中心，一起為七年的回憶開花。'
]
let saved={}
try{saved=JSON.parse(localStorage.getItem(storageKey))||{}}catch{}
let muted=!!saved.muted,practice=false,results=[],g,mode='home',paused=false,frameAt=0,loaded=false
reduced=saved.reduced??matchMedia('(prefers-reduced-motion: reduce)').matches
const save=()=>{try{localStorage.setItem(storageKey,JSON.stringify(saved))}catch{}}
const sheet=$('#sheet'),article=$('article'),button=$('#go'),alt=$('#alt'),pads=$('#pads'),progress=$('#timer i')
const txt=(sel,text)=>{text=L(String(text));const e=$(sel);if(e.textContent!==text)e.textContent=text}
function buttonText(el,k,s){el.innerHTML=icon(k)+L(s)}
function clip(id){return Clips.play(id,$('#replay'),muted,['air','stamp'].includes(id)?'audio/'+id+'.mp3':'')}
function stop(){SFX.stopVoice();Clips.stop();sparks=[];trauma=0}
function unmute(){
 SFX.mute(muted);Clips.mute(muted)
 $('#sound').innerHTML=icon(muted?'mute':'sound');$('#sound').setAttribute('aria-label',muted?'開啟音效':'靜音')
}
function clickFX(){SFX.unlock();tune();SFX.play('tap')}
function tune(){
 const track=mode==='final'?'arcade':!g||[1,5,6,8,10].includes(g.id)?'study':'arcade'
 const quiet=mode==='live'&&[2,7,8,9,10].includes(g?.id)
 SFX.music(track,saved.noMusic||paused?0:quiet?.20:mode==='live'?.35:.40)
 $('#music').classList.toggle('off',!!saved.noMusic)
 $('#music').setAttribute('aria-pressed',String(!saved.noMusic))
}
$('#music').onclick=()=>{saved.noMusic=!saved.noMusic;clickFX();tune();save()}
function page(name){
 window.hideScoreShare?.()
 document.body.dataset.page=name
 $all('main').forEach(el=>el.hidden=el.id!==name)
 document.body.classList.remove('quizLive','finalLive')
 $('#language').hidden=name!=='home'
 document.body.classList.remove('bloomLive','duet')
 $('#pause').hidden=true;window.scrollTo(0,0)
}
function buildPoster(){
 const [name,first,second]=titleWords
 txt('.ribbon',name)
 $('h1').setAttribute('aria-label',name+' '+first+second+' 20歳 × お披露目7周年')
 document.title=name+' '+first+second+'｜20歳 × お披露目7周年'
 for(const [sel,word] of [['.top',first],['.base',second]]){
  $(sel).innerHTML=Array.from(word,ch=>'<i data-c="'+ch+'">'+ch+'</i>').join('')
 }
 $('#hero').src=art.birthdayH0.src;$('#partner').src=art.birthdayR0.src
 for(const [sel,who] of [['#hero','H'],['#partner','R']]){
  const el=$(sel)
  let hold
  el.tabIndex=0;el.setAttribute('role','button')
  el.setAttribute('aria-label',el.alt+'・打招呼')
  el.onclick=()=>{
   if(mode!=='home'||paused)return
   SFX.unlock()
   if(who==='H')SFX.voice('call')
   else SFX.play('perfect')
   clearTimeout(hold)
   el.src=art['birthday'+who+1].src
   hold=setTimeout(()=>{el.src=art['birthday'+who+0].src},1250)
  }
  el.onkeydown=e=>{if(!e.repeat&&['Enter','Space'].includes(e.code)){e.preventDefault();el.click()}}
 }
 const f=['#ff5a73','#ffd444','#11b7a5','#fff8ec']
 let sticker=''
 for(const [k,x,y,w,r] of [['crab',26,18,10,-14],['dino',65,10,9,18],['heart',6,21,6,-14],['mic',88,24,7,6],['flower',36,85,5,-16],['salad',59,84,6,11]]){
  sticker+='<img alt="" src="'+art[k].src+'" style="--x:'+x+'%;--y:'+y+'%;--w:'+w+'%;--r:'+r+'deg;--d:-'+x/10+'s">'
 }
 for(let j=0;j<26;j++){
  let x=(j*37+2)%100,y=(j*j*17+j*3)%101
  if((x>8&&x<92&&y>34&&y<81)||(x>23&&x<77&&y>20&&y<85))continue
  sticker+='<b class="'+(j%3?'':'star')+'" style="--x:'+x+'%;--y:'+y+'%;--r:'+((j*37)%110-55)+'deg;--w:'+(.48+j%4*.13)+'%;--d:-'+j*.11+'s;--color:'+f[j%4]+'"></b>'
 }
 $('#stickers').innerHTML=sticker
 buttonText($('#start'),'play','開始挑戰');buttonText($('#choose'),'map','自由選關')
 $('#help').innerHTML=icon('help');$('#pause').innerHTML=icon('pause')
}
function home(){
 window.resetRope()
 stop();g=null;mode='home';page('home');tune()
 const resume=$('#resume')
 resume.hidden=!(saved.run?.length>=1&&saved.run.length<levels.length)
 if(!resume.hidden)resume.textContent='繼續第 '+(saved.run.length+1)+' 關 ›'
 $('#best').innerHTML=icon('cup')+'最高總分 '+(saved.best||0).toLocaleString()+' pt'
}
function newRun(list=[]){
 practice=false;results=list.slice();brief(results.length)
}
function showMap(){
 window.resetRope()
 stop();g=null;mode='map';page('map');tune()
 const grid=$('#levels')
 grid.replaceChildren()
 levels.forEach((l,i)=>{
  const b=document.createElement('button')
  const src='art/level-'+pad(i+1)+'.webp'
  b.innerHTML='<img src="'+src+'" alt=""><b>'+pad(i+1)+'</b><span>'+l.short+'</span><small>'+(saved.scores?.[i]?saved.scores[i]+' pt':'練習')+'</small>'
  b.onclick=()=>{clickFX();practice=true;results=[];brief(i)}
  grid.append(b)
 })
}
function showTrack(){
 $('.track').innerHTML=levels.map((l,j)=>'<b class="'+(j<g.id&&!practice?'done':j===g.id?'live':'')+'">'+(j+1)+'</b>').join('')
}
function info(phase,goal,hint){txt('#phase',phase);txt('#goal',goal);txt('#hint',hint)}
function options(k,s,go,k2,s2,other){
 $('#panel').classList.remove('racePanel')
 $('#play').hidden=false;pads.hidden=true;alt.hidden=false
 buttonText(button,k,s);button.onclick=()=>{clickFX();go()}
 buttonText(alt,k2,s2);alt.onclick=()=>{clickFX();other()}
}
function brief(id){
 stop();page('game');mode='brief'
 const l=levels[id]
 g={id,l,t:0,anim:0,done:false,ok:false,hits:0,bad:0,points:0,after:0,preview:true,last:-8,flash:-8,fault:-8,wheel:0,status:'準備就緒'}
 l.init(g);tune()
 document.body.classList.toggle('duet',id>=9)
 txt('#title',l.title);txt('#number',(practice?'練習 ':'')+pad(id+1))
 info(practice?'自由練習':'第 '+(id+1)+' 關',l.goal,l.tryHint||l.hint)
 $('#moment').hidden=true
 setVehiclePicker(id===3)
 options('play','開始遊戲',begin,practice?'map':'home',practice?'選關':'首頁',practice?showMap:home)
 if(l.tryPad){updatePads();pads.hidden=false}
 showTrack();draw(0)
 if(id===2)SFX.play('ropeReady')
 if(id===6)SFX.voice('aru')
 if(id===9)SFX.voice('rally')
 if(id===0)SFX.voice('intro')
 if(id===7)SFX.voice('kani')
}
function setVehiclePicker(show){
 const picker=$('#vehicle')
 picker.hidden=!show
 if(!show)return
 const pick=bike=>{
  g.bike=saved.bike=bike
  for(const b of picker.children)b.setAttribute('aria-pressed',b.dataset.ride===(bike?'bike':'train'))
  save()
 }
 pick(!!saved.bike)
 for(const b of picker.children)b.onclick=()=>{clickFX();pick(b.dataset.ride==='bike')}
}
function levelEvent(name,id,extra={}){
 if(!window.Tool48Analytics||typeof window.gtag!=='function')return
 window.gtag('event',name,{tool_name:'hiyuka12',level_name:'stage_'+pad(id+1),game_mode:practice?'practice':'campaign',...extra})
}
const readyLength=1.35
function readyStart(){
 mode='ready'
 g.readyTime=0;g.readyBeat=0
 g.status='準備就緒'
 SFX.play('cue0')
}
function tickReady(dt){
 g.readyTime+=dt
 if(g.readyTime>=readyLength){
  mode='live'
  g.goAt=g.anim
  g.status='開始！'
  SFX.play('focus')
  tune()
 }else if(g.readyBeat<2&&g.readyTime>=(g.readyBeat+1)*readyLength/3){
  SFX.play('cue'+(++g.readyBeat))
 }
}
function begin(){
 if(!loaded||mode!=='brief')return
 levelEvent('level_start',g.id)
 mode='live';g.preview=false;g.t=g.anim=0;g.status='開始！';setVehiclePicker(false);$('#moment').hidden=true
 $('#play').hidden=true;$('#pause').hidden=false;pads.hidden=false
 document.body.classList.toggle('quizLive',g.id===6)
 const live=[
 '只看最底層，一次按一個顏色。','按住畫圓，留意四次不同的速度。','橙圈與白圈重合時按一下。','按住加速或煞車，讓黃星停在綠區。','連按按鈕，愈快吃完分數愈高！','記住提示，等斷訊後再按。','選出接在暱稱後的日文原句。','手指打開，按一次快門。','跟着兩下提示音，心形到白線時蓋印。','看白圈，跟着橙藍標記按鍵。','提防假動作，進入黃區才出手。','150 下過關，480 下見太陽！'
 ]
 info('挑戰中',g.l.goal,live[g.id]);updatePads();frameAt=performance.now()
 SFX.stopVoice()
 if(g.id===0&&g.round)g.l.resumeRound(g)
 // Let the hosts finish the rope cutscene before the countdown.
 if(g.phase==='bow')SFX.play('bow')
 else readyStart()
 tune()
 draw(0)
}
function end(r,ok,summary,wait=1.04){
 if(r.done)return
 levelEvent('level_end',r.id,{success:ok?1:0})
 r.done=true;r.ok=ok;r.summary=summary;r.wait=wait;r.after=0;mode='outro'
 r.status=ok?'過關！':'再試一次'
 $('#pause').hidden=true
 if(ok){punch(300,220,true);SFX.play('bonus');if(![1,2].includes(r.id))SFX.play([5,8,9,10,11].includes(r.id)?'crowd':'clap')}else SFX.play('miss')
}
function retryStage(){
 const checkpoint=g.id===0&&!g.ok?g.checkpoint:null
 brief(g.id)
 if(checkpoint)Object.assign(g,checkpoint,{checkpoint})
 begin()
}
function judge(){
 mode='judge';tune();document.body.classList.remove('quizLive','bloomLive')
 const {id,points,ok,summary}=g
 if(ok){
  saved.scores??={};saved.scores[id]=Math.max(saved.scores[id]||0,points)
  if(!practice){
   results[id]=points
   if(id===11){saved.best=Math.max(saved.best||0,total());saved.run=[]}
   else saved.run=results.slice()
  }
  save()
 }
 info(ok?'過關！':'再接再厲',summary,ok?'本關 '+points+' pt'+(practice?'  ・  最佳 '+saved.scores[id]+' pt':'  ・  累計 '+total()+' pt'):g.l.hint)
 $('#moment').hidden=!ok
 if(ok)txt('#moment',memories[id])
 if(!ok||practice)options('retry','再玩一次',retryStage,practice?'map':'home',practice?'自由選關':'回首頁',practice?showMap:home)
 else options('next',id===11?'查看總成績':'下一關',()=>id===11?finale():brief(id+1),'home','回首頁',home)
 if(ok&&!practice&&id===11)alt.hidden=true
 else alt.hidden=false
}
function total(){return results.reduce((a,b)=>a+b,0)}
function finale(){
 $('#moment').hidden=true
 document.body.classList.add('finalLive')
 mode='final';tune();g.anim=0;g.status='十二關完成';alt.hidden=false
 txt('#title','坂柳陽香の部屋');txt('#number','特別篇')
 info('全關制霸',total().toLocaleString()+' pt','')
 const grade=total()>=10320?'S':total()>=8400?'A':total()>=6000?'B':'C'
 g.grade=grade;$('.track').innerHTML=results.map((v,j)=>'<b class="done" title="'+levels[j].short+' '+v+' pt">'+(j+1)+'</b>').join('')
 $('#hint').innerHTML='最高總分 '+(saved.best||total()).toLocaleString()+' pt<div class="breakdown">'+results.map((v,j)=>'<span>'+levels[j].short+' <b>'+v+'</b></span>').join('')+'</div>'
 options('retry','再挑戰十二關',()=>newRun(),'home','返回首頁',home)
 window.showScoreShare?.()
 SFX.play('results');SFX.play('crowd');SFX.voice('thanks');burst(50,130,60,'paper');burst(550,130,60,'paper')
}
function resultScene(){
 scene('curtain')
 glitter(g.anim,35)
 tag('20歳 ＆ お披露目7周年',300,49,390,'#271e3e',gold,29,56)
 actor('host'+Number(g.anim%4<.42),300,266+sin(g.anim*3)*3,1.22)
 circle(487,194,65,gold,white,6);label(g.grade,487,196,78,ink)
 pop('坂柳陽香',300,506,62,gold,460)
 tag('ひゆか、おめでとう！',300,565,375,'#301e41',milk,24)
}
function updatePads(){
 const r=g,labels=r.labels||r.l.pads
 $('#panel').classList.toggle('racePanel',r.id===9)
 document.body.classList.toggle('bloomLive',r.id===11);pads.replaceChildren();pads.className=r.id===6?'quiz':r.id===9?'race':''
 labels.forEach((text,k)=>{
  const b=document.createElement('button')
  b.setAttribute('aria-label',L(text)+' '+(labels.length===1?'Space':(labels.length===2?'AD':'ASD')[k]))
  if(r.id!==11){
   const hotkey=document.createElement('kbd'),label=document.createElement('span')
   hotkey.textContent=labels.length===1?'SPACE':(labels.length===2?'AD':'ASD')[k]
   label.textContent=L(text)
   b.append(hotkey,label)
  }
  if(labels.length===2&&k)b.style.cssText='--pad:#2680ef;--shade:#1a51b1'
  if(r.id===6){
   const phrase=b.querySelector('span')
   phrase.lang='ja'
   if(text.includes('　')){
    const [a,z]=text.split('　')
    const start=document.createElement('b'),ending=document.createElement('b')
    start.textContent=a+'\u3000'
    ending.textContent=z
    phrase.replaceChildren(start,ending)
   }
  }
  if(r.id===11)bindTreePad(b)
  else{
   b.onpointerdown=e=>{if(e.button!==0||mode==='ready')return;e.preventDefault();b.setPointerCapture(e.pointerId);press(k)}
   b.onpointerup=b.onlostpointercapture=b.onpointercancel=()=>lift(k)
  }
  b.onclick=e=>{if(!e.detail&&e.pointerType===undefined&&!r.l.hold){press(k);lift(k)}}
  pads.append(b)
 })
}
function bindTreePad(b){
 // Both thumbs share one button. Releasing either thumb must leave the other active.
 const held=new Map()
 b.onpointerdown=e=>{
  if(e.button!==0||mode!=='live'||paused||held.has(e.pointerId))return
  e.preventDefault()
  b.setPointerCapture(e.pointerId)
  const box=b.getBoundingClientRect()
  const side=e.clientX<box.left+box.width/2?'leftTouch':'rightTouch'
  held.set(e.pointerId,side)
  b.classList.add(side)
  press(0)
 }
 b.onpointerup=b.onlostpointercapture=b.onpointercancel=e=>{
  const side=held.get(e.pointerId)
  if(!held.delete(e.pointerId))return
  if(![...held.values()].includes(side))b.classList.remove(side)
  if(!held.size)lift(0)
 }
}
function press(k){
 if(mode==='brief'&&!paused&&g.l.tryPad&&pads.children[k]){
  pads.children[k].classList.add('down')
  g.l.tryPad(g,k)
  draw(0)
  return
 }
 if(mode!=='live'||paused||k<0||k>=(g.labels||g.l.pads).length||g.chosen&&g.id===6)return
 const b=pads.children[k];b.classList.add('down')
 g.l.tap(g,k)
 draw(0)
}
function lift(k){
 pads.children[k]?.classList.remove('down')
 if(g?.l.release)g.l.release(g,k)
}
function setPaused(flag){
 paused=flag;tune();frameAt=performance.now()
 if(flag){
   if(g)(g.labels||g.l.pads).forEach((_,k)=>lift(k))
   SFX.stopVoice();Clips.stop()
 }
}
function openHelp(isPause=false){
 if(sheet.open)return
 setPaused(true);article.innerHTML=isPause?'<h2>遊戲暫停</h2><p>'+g.l.hint+'</p>':'<h2>十二番勝負！</h2><p>依次挑戰十二關，失手可以重試。每關最高 1,000 分，總分上限 12,000 分。自由選關只更新單關紀錄。</p><p>按畫面按鈕或鍵盤 A、S、D 操作。兩鍵關卡用 A、D，單鍵關卡可按空白鍵或遊戲畫面。按 Esc 暫停。</p>'
 article.innerHTML+='<label><input type="checkbox" id="less" '+(reduced?'checked':'')+'> 減少畫面震動及粒子</label>'
 if(!isPause){
  article.innerHTML+='<details><summary>陽香原聲與節目片段</summary><p>「あるある」取自陽香錄音前的熱身。答對後會顯示成員插圖，並播放該句原聲。第十一關使用陽香在《全力エンタメ学園》第 12 集的吐槽原聲。第九關蓋印使用第 32 集的「だ〜いちゅき」原聲。</p><div class="listen"><button id="introTake">福井自介</button><button id="aruTake">あるある</button><button id="stampTake" lang="ja">だ〜いちゅき</button><button id="airTake">おかしいだろー！</button></div><p><a href="https://x.com/Hiyuka_1007/status/1996580419827884189" target="_blank" rel="noopener">武道館 MC 原帖</a>　<a href="https://www.youtube.com/watch?v=6t-oLHkTNUs" target="_blank" rel="noopener">あるある 影片</a><br><a href="https://www.youtube.com/watch?v=laBcoFJ4Se4&amp;t=583s" target="_blank" rel="noopener">臉部蓋印 09:43</a>　<a href="https://www.youtube.com/watch?v=aPznmLtjedw&amp;t=467s" target="_blank" rel="noopener">第 12 集吐槽 07:47</a></p></details><details><summary>遊戲日記 · 2026.12.29</summary><p>新增三輪積木、四次滑圓和變化跳繩。劇場鏡頭逐輪加速，成員題改用日文原句。太空旅程新增十個星球。150 下過關，480 下才會見到太陽！進度只儲存在此瀏覽器。</p></details>'
  for(const [id,key] of [['introTake','intro'],['aruTake','aru'],['stampTake','stamp'],['airTake','air']]){
   const b=$('#'+id)
   if(muted){b.disabled=true;b.textContent+='（靜音）'}
   b.onclick=()=>{stop();SFX.unlock();if(key==='air'||key==='stamp')clip(key);else SFX.voice(key)}
  }
  const history=article.querySelector('details:last-of-type p')
  for(const entry of [
   '首次遊玩會跟隨瀏覽器的語言偏好。每關開始及重試時，請等到「GO!」才按鍵。',
   '二人三足可在起跑前試按橙藍兩鍵。「意思の大木」加闊了雙色按鈕，方便左右拇指交替連按。'
  ]){
   const item=document.createElement('p')
   item.textContent=L(entry)
   history.before(item)
  }
  Clips.bind(article)
 }
 $('#less').onchange=e=>{saved.reduced=reduced=e.target.checked;document.body.classList.toggle('reduce',reduced);save()}
 function action(text,fn){let b=document.createElement('button');b.textContent=text;b.onclick=()=>{sheet.close();setPaused(false);clickFX();fn()};article.append(b)}
 action(isPause?'繼續遊戲':'關閉',()=>{})
 if(isPause){action('重新挑戰本關',()=>{brief(g.id);begin()});action(practice?'返回選關':'返回首頁',practice?showMap:home)}
 sheet.showModal()
}
sheet.onclose=()=>{SFX.stopVoice();Clips.stop();setPaused(false)}
const inPlay=()=>mode==='ready'||mode==='live'
$('#brand').addEventListener('click',()=>{if(inPlay()&&!paused)openHelp(true)})
$('#choose').onclick=()=>{clickFX();showMap()}
$('#start').onclick=()=>{clickFX();newRun()}
$('#resume').onclick=()=>{clickFX();newRun(saved.run)}
$('.back').onclick=()=>{clickFX();home()}
$('#sound').onclick=()=>{saved.muted=muted=!muted;unmute();clickFX();save()}
$('#help').onclick=()=>{clickFX();openHelp()}
$('#pause').onclick=()=>{clickFX();openHelp(true)}
canvas.onpointerdown=e=>{if(mode==='live'&&(g.labels||g.l.pads).length===1){e.preventDefault();canvas.setPointerCapture(e.pointerId);press(0);if(!g.l.hold)lift(0)}}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{if(g?.l.hold&&(g.labels||g.l.pads).length===1)lift(0)}
function key(e){
 if(!g)return -1
 const n=(g.labels||g.l.pads).length
 if(n===1&&['Space','KeyS','Enter'].includes(e.code))return 0
 return (n===2?['KeyA','KeyD']:['KeyA','KeyS','KeyD']).indexOf(e.code)
}
document.addEventListener('keydown',e=>{
 if(document.querySelector("#scoreDialog[open]"))return
 if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.('a')&&e.code==='Enter')return
 if(e.code==='Escape'){
  e.preventDefault()
  if(sheet.open){e.preventDefault();sheet.close()}
  else if(inPlay())openHelp(true)
  else if(mode==='brief'||mode==='judge')practice?showMap():home()
  else if(mode==='map'||mode==='final')home()
  return
 }
 if(paused)return
 if(mode==='ready'){if(key(e)>=0||e.code==='Space')e.preventDefault();return}
 if(mode==='live'||(mode==='brief'&&g.l.tryPad)){
  const i=key(e);if(i>=0){e.preventDefault();press(i);return}
 }
 if(e.code==='Space'&&mode==='brief'){e.preventDefault();begin()}
})
document.addEventListener('keyup',e=>{const i=key(e);if(i>=0)lift(i)})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&inPlay()&&!paused)openHelp(true)})
window.addEventListener('blur',()=>{if(g?.l.hold)(g.labels||g.l.pads).forEach((_,i)=>lift(i))})
function drawStartCue(r){
 const ready=mode==='ready'
 const age=ready?r.readyTime:r.anim-r.goAt
 if(!ready&&!(mode==='live'&&age>=0&&age<.43))return
 const color=r.id>=9?'#2286ff':'#f33d37'
 const enter=clamp(age/.16),exit=ready?0:clamp((age-.19)/.24)
 const scale=reduced?1:1-.25*(1-enter)**2+.065*sin(enter*Math.PI)-.2*exit
 c.save()
 c.globalAlpha=1-exit
 if(ready)box(0,0,600,600,0,'#0a243961')
 at(300,ready?280:231-(reduced?0:exit*82),-.065,()=>{
  const word=ready?'READY?':'GO!',size=ready?95:121,w=ready?408:302
  const fill=c.createLinearGradient(0,-42,0,50)
  fill.addColorStop(0,'#fffce0');fill.addColorStop(.52,ready?'#ffdf58':'#fff');fill.addColorStop(1,ready?'#ff9722':'#ffdb40')
  for(const side of [-1,1]){
   const x=side*(w/2+37)
   star(x,-28*side,19,gold,age*(reduced?0:2))
   star(x+side*16,34*side,10,white)
  }
  label(word,0,11,size,ink,w,ink,'Pop',31)
  label(word,0,5,size,color,w,white,'Pop',26)
  label(word,0,6,size,color,w,color,'Pop',16)
  label(word,0,0,size,fill,w,ink,'Pop',8)
 },scale)
 if(ready){
  for(let i=0;i<3;i++){
   const x=240+i*60
   box(x-24,370,48,15,8,i<=r.readyBeat?gold:'#142946',white,3)
  }
 }
 c.restore()
}
function draw(dt){
 if(!g)return
 const r=g
 c.setTransform(1.8,0,0,1.8,0,0);c.lineCap=c.lineJoin='round'
 c.save()
 if(!reduced&&trauma>0){const a=trauma*trauma/11;c.translate(a*sin(r.anim*74),a*cos(r.anim*96))}
 if(mode==='final')resultScene()
 else r.l.draw(r)
 c.restore()
 effects(dt)
 drawStartCue(r)
 if(mode==='live'){
  drawScores(r)
  if(!r.pauseUntil&&[0,4,5,11].includes(r.id)){
   const last=Math.ceil(r.dur-r.t)
   if(last>0&&last<4&&r.alertAt!==last){r.alertAt=last;SFX.play('tick')}
  }
  if(r.anim-r.fault<.53&&r.error)pop(r.error.s,r.error.x,r.error.y,35,pink,450)
  else if(r.note&&r.anim-r.note.at<.45)pop(r.note.s,r.note.x,r.note.y,37,r.note.col,340)
 }
 if(mode==='judge'&&r.id!==11&&!r.hiddenEvent&&!r.mcActive&&!r.gold){
  tag(r.ok?'CLEAR！':'再試一次',300,538,324,r.ok?jade:ink,white,35,66)
 }
 const remain=Math.max(0,r.clock??(r.dur-r.t))
 txt('#now',r.status);txt('#time',mode==='final'?'★ '+r.grade:r.id===3?'時限 '+remain.toFixed(1)+' s':remain.toFixed(1)+' s')
 const targetScore=mode==='final'?total():r.points
 if(r.score===undefined||reduced||mode==='final'||mode==='judge')r.score=targetScore
 if(dt&&r.score!==targetScore){
  const diff=targetScore-r.score
  r.score+=Math.sign(diff)*Math.ceil(Math.abs(diff)*Math.min(1,dt*17))
  if(r.anim-(r.rollAt??-1)>.095&&mode!=='final'){r.rollAt=r.anim;SFX.play('tally')}
 }
 txt('#score',r.score+' pt')
 progress.style.transform='scaleX('+(mode==='final'?1:clamp(remain/r.dur))+')'
 progress.style.background=mode!=='final'&&remain<3?pink:'#60e2c3'
}
function frame(now){
 const dt=clamp((now-frameAt)/1000,0,.1);frameAt=now
 if(!paused&&g){
  const r=g
  if(mode==='ready')tickReady(dt)
  else{
   r.anim+=dt
   if(mode==='live'){
    r.t+=dt
    if(Clips.active()&&r.chosen&&r.clock==null)r.dur+=dt
    r.l.tick(r,dt)
   }
   else if(mode==='outro'){r.after+=dt;if(r.after>=r.wait)judge()}
  }
  draw(dt)
 }
 requestAnimationFrame(frame)
}
function init(){
 const ready=loadArt();buildPoster();home();unmute();document.body.classList.toggle('reduce',reduced)
 $('#start').disabled=$('#choose').disabled=$('#resume').disabled=true
 ready.then(()=>{loaded=true;$('#start').disabled=$('#choose').disabled=$('#resume').disabled=false;requestAnimationFrame(frame)})
}
init()
