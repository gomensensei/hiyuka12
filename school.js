'use strict'
// Team 8 newcomers' two-part school special.
// The Hiyukani head remains in its original coordinate system. Re-cut the bob,
// collar and cuffs for the 2020 gym kit without moving any of the facial anchors.
;(()=>{
 const path=(d,fill,stroke='none',width=1,more='')=>'<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" '+more+'/>'
 const pen=(d,color,width)=>path(d,'none',color,width)
 const ell=(x,y,w,h,col)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+col+'"/>'
 const group=(spec,svg)=>'<g transform="'+spec+'">'+svg+'</g>'
 const both=s=>s+group('translate(384 0) scale(-1 1)',s)
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const documentSVG=(inside,box='0 -40 384 620',w=768,h=1240)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="'+box+'" stroke-linejoin="round" stroke-linecap="round">'+inside+'</svg>'
 const getLayer=(raw,id)=>{
  const start=raw.indexOf('<g id="'+id+'"')
  if(start<0)throw Error('Unknown school portrait layer '+id)
  let depth=0
  for(const m of raw.slice(start).matchAll(/<\/?g\b[^>]*>/g)){
   depth+=m[0].startsWith('</')?-1:m[0].endsWith('/>')?0:1
   if(!depth)return raw.slice(start,start+m.index+m[0].length)
  }
 }
 const flush='#efab91',skin='#ffdccd',milky='#fffdf4',navy='#223a77',deep='#13265a',edge='#dd957f'
 const grad=(name,start,mid,end)=>'<linearGradient id="'+name+'" x1="0" x2="1" y2=".2"><stop stop-color="'+start+'"/><stop offset=".53" stop-color="'+mid+'"/><stop offset="1" stop-color="'+end+'"/></linearGradient>'
 const trackDefs=grad('coat','#182858','#31478b','#1c306a')+grad('hairSchool','#31252a','#443437','#231d25')
 const bobBase=path('M88 214C86 183 86 111 113 71Q137 31 189 34C262 26 296 91 295 148L302 233Q302 248 310 255Q295 253 283 236L284 258Q264 274 236 274L216 263L219 272Q189 278 150 270L142 263L140 273L97 258Q89 248 90 237L79 251Z','#281e25')
 const fringe=path('M112 257Q83 236 90 156C86 90 126 27 186 33Q268 21 292 126Q298 165 294 221L301 249Q291 242 286 225L287 251Q275 262 248 267Q260 255 259 216L250 171L244 134L241 151L231 154L228 132L227 153L214 150L209 128L208 153L194 151L190 117L185 151L175 150L172 132L170 150L157 151L156 139L153 151L144 151L142 137L131 167Q124 184 129 231Q134 250 142 263L127 260Q118 249 116 236L117 257Z','url(#hairSchool)')+
 path('M189 37Q120 58 110 139Q106 149 106 179Q97 78 172 41ZM189 37Q253 33 281 122Q259 58 192 40Z','#574449')+
 path('M115 119Q126 78 181 77L180 81Q226 71 265 101L269 113Q243 96 215 97L205 101L204 96L183 99L180 94L171 100L155 98L154 102L146 100L141 105L133 102Z','#6c5453','none',0,'opacity=".57"')+
 repeat(12,i=>pen('M'+(137+9*i)+' '+(83-14*sin(i*.29))+'q'+(i-5)*1.9+' 24 '+(i-5)*1.6+' '+(50+10*sin(i*.31)),i%2?'#584046':'#35242c',1.8))+
 path('M103 139Q96 204 120 248Q109 211 113 180ZM277 117Q295 211 272 249Q280 181 277 117Z','#4e3a40')
 const badge=group('translate(208 290) rotate(-7)',path('M0 0L24 -1L25 47L0 47Z',milky)+
  pen('M5 7V21M2 12H9M2 20L8 18M9 23Q12 17 11 7L21 5M12 12L20 11Q19 18 13 22M14 13L21 22M6 28Q7 39 3 43M12 29V41M19 27V43','#30252d',1.8))
 const warmup=path('M178 237L178 282L205 282L205 235Z',skin)+path('M177 243Q190 257 205 244V255Q190 262 177 254Z',flush)+
  path('M132 295Q135 266 160 258L173 256Q189 267 210 256Q250 261 251 292L240 342L243 388H140L144 342Z','url(#coat)')+
  path('M175 255Q191 261 210 255L196 290H186Z',milky)+
  both(path('M142 299Q149 339 157 339L176 351L146 346Q123 339 142 299Z',deep)+
  path('M174 251Q161 249 150 265Q175 267 192 289Z',deep)+
  pen('M153 264Q173 261 192 287',milky,2.8)+pen('M152 352L168 339','#122757',2.6))+
  path('M143 369Q184 375 242 369L244 386Q192 392 142 388Z',deep)+
  pen('M192 287V385',milky,3.4)+pen('M192 286V299','#bed8ed',5)+badge
 const sleeve=(d,stripes)=>pen(d,deep,37)+pen(d,navy,34)+pen(stripes,milky,3.15)+group('translate(5 0)',pen(stripes,milky,1.85))
 const hand=path('M-11 5Q-22 -1 -20 -13L-14 -20Q-11 -24 -8 -20L-9 -26Q-6 -32 -2 -26L0 -29Q4 -32 7 -26Q10 -27 13 -23L14 -14Q15 -5 9 4Z',skin,edge,1.3)+
  pen('M-10 -21L-10 -15M-2 -25L-2 -15M6 -25L6 -16M-17 -10Q-7 -19 0 -11Q2 -7 -10 -5',edge,1.2)
 const palm=path('M-11 3Q-23 -9 -19 -24L-16 -43C-17 -49 -11 -51 -10 -45L-9 -28L-8 -58Q-6 -64 -2 -60L0 -29L1 -62Q4 -67 7 -61L7 -29L10 -55Q13 -60 16 -54L15 -22Q24 -42 28 -34L21 -13Q19 -4 11 4Z',skin,edge,1)+
  pen('M16 -22Q9 -21 6 -15M-11 -26L-8 -19M-8 -9Q-2 -7 8 -9',edge,1.3)
 // Back of her right hand. Fingers rest together along the bridge of the nose.
 const coverNose=path('M-12 6L-13 -3Q-21 -13 -21 -22L-24 -34Q-24 -40 -20 -39Q-17 -38 -15 -31L-14 -51C-14 -58 -7 -58 -7 -51L-6 -56C-6 -62 1 -63 2 -56L2 -53C3 -60 10 -59 10 -52L10 -43C11 -48 17 -47 17 -42L17 -18Q17 -7 12 0L12 6Z',skin,edge,1)+
  pen('M-7 -51L-7 -26M2 -53L1 -25M10 -43L9 -23M-15 -31L-14 -23','#dc957f',.95)+
  [[-10.6,-51.5],[-2.4,-56.4],[6,-53],[13.4,-42.6]].map(([x,y])=>ell(x,y,2.15,3.1,'#e9ad9f')+ell(x,y+.25,1.84,2.65,'#fff2e9')).join('')+
  path('M-13 -5Q-4 0 12 -4L12 5H-12Z','#f5b89f')
 const schoolTears=both(path('M138 173Q158 184 177 175Q167 191 154 183Q149 208 139 209Q132 202 141 190L144 181Z','#7acde6','#eaffff',1.4)+
  ell(145,193,2.4,5,'#f5ffff')+ell(156,178,8,1.8,'#f6ffff'))
 function student(mood){
  const sad=mood==='cry',happy=mood==='laugh'||mood==='won',up=mood==='won'
  const raw=hiyuPortrait({coat:'red',hand:-1,jaw:-1,smile:!sad,grin:happy&&!up?1:0,wink:false,layersOnly:true})
  const defs=raw.slice(0,raw.indexOf('</defs>'))+trackDefs+'</defs>'
  let face=getLayer(raw,'face').replace(/<path d="M132 377[^>]+\/>/,'')
  let eyes=getLayer(raw,'eyes')
  if(sad){
   face=face.replace(/<path d="M205 517[^]*?(?=<path d="M187 516)/,path('M209 531Q259 484 310 530Q294 562 266 556Q218 551 209 531Z','#9e5354')+path('M212 529Q267 501 304 529Q269 506 212 529Z',milky))
   eyes=both(pen('M140 169Q153 181 175 173','#41262a',3.8)+pen('M141 166L150 173','#41262a',1.8)+pen('M140 158Q161 159 172 150','#754647',2.2)+ell(155,184,18,7,'#ff918466'))+schoolTears
  }
  const far=up?
   both(sleeve('M147 290L103 272L61 222','M140 278L105 261L68 218')+group('translate(63 220) rotate(-29) scale(.78)',palm)):
   both(sleeve('M148 285L124 326L153 347','M137 278L113 326L143 349'))
  const near=sad?sleeve('M134 329Q163 312 181 245','M123 328Q156 303 170 245')+group('translate(181 246) rotate(8) scale(1.24)',coverNose)+pen('M165 244Q183 249 198 249',deep,6):
   up?'':mood==='laugh'?sleeve('M249 327Q238 306 231 249','M239 327Q228 306 221 249')+group('translate(231 250) rotate(-18) scale(-.79 .79)',palm)+group('translate(160 348) rotate(70)',hand):
   group('translate(160 348) rotate(70)',hand)+group('translate(226 350) rotate(-67)',hand)
  const tilt=sad?6:up?-5:happy?4:0
  const turn=s=>group('rotate('+tilt+' 192 253)',s)
  return documentSVG(defs+turn(bobBase)+far+warmup+turn(face+eyes+fringe)+near)
 }
 for(const mood of ['calm','cry','won','laugh'])loadImg('rookie-'+mood,data(student(mood)))

 // The two red blazers, white sailor hats and the hosts' different hairlines
 // are drawn as independent portraits so they can lean over the retry button.
 function director(specs){
  const suit=path('M4 227L16 159Q21 144 48 136L63 131L104 129L129 138Q152 140 159 163L170 227Z','#c71936')+
   path('M61 131Q87 123 110 133L91 214Z','#fffdf1')+
   path('M52 137L28 163L51 165L42 178L91 221L61 132ZM116 133L137 155L126 160L133 175L88 222Z','#ff3b49')+
   pen('M61 133L92 221L110 135','#93162b',2)+pen('M25 175L30 214M148 169L143 220','#94172c',2)
  const specsArt=specs?
   ell(58,86,23,17,'#fff8f344')+ell(110,86,23,17,'#fff8f344')+
   pen('M26 77L37 80Q59 73 82 80L88 80Q113 73 133 80L144 78M37 81Q37 100 53 101Q73 104 81 84M88 82Q89 100 104 101Q127 104 133 80','#30242d',5)+pen('M45 84L47 89M98 83L100 88',white,2):''
  const head=ell(85,86,58,59,'#362427')+ell(28,101,9,14,skin)+ell(143,101,9,14,skin)+
   path('M31 67Q84 34 137 63L138 106Q133 143 88 148Q48 146 35 113Z',skin)+
   path(specs?'M32 86Q51 73 43 58Q97 54 121 62L140 88L143 41L57 40L30 53Z':'M27 95Q50 73 53 58Q54 74 46 80Q71 68 71 54Q80 65 61 79Q93 74 103 58Q112 74 120 79L119 67Q124 78 141 95L142 49L90 41L33 48Z',specs?'#27222a':'#523735')+
   ell(59,86,5,6,'#362732')+ell(108,86,5,6,'#362732')+
   pen('M43 75Q57 68 71 74M96 74Q110 69 124 75','#42232c',3)+
   pen('M81 89Q74 105 84 102',edge,2.3)+
   path('M63 112Q89 122 109 110Q83 146 63 112Z','#7e3538')+
   path('M64 112Q86 118 109 110Q98 123 73 120Z',white)+
   ell(49,105,9,5,'#ffaca8')+ell(119,105,9,5,'#ffaca8')+specsArt
  const hat=path('M21 66Q12 13 78 8Q150 4 153 56L141 67Q88 46 23 74Z','#fffef8','#ddddee',2)+
   path('M19 53Q61 23 149 47L157 66Q87 45 16 73Z','#f6f6ff','#d7dde7',1.3)+pen('M22 66Q64 41 154 61',specs?'#efc5c6':navy,2)
  return documentSVG(suit+group('rotate('+(specs?-5:6)+' 84 127)',head+hat),'0 0 172 210',412,504)
 }
 const mcPics=[data(director(true)),data(director(false))]
 mcPics.forEach((url,i)=>loadImg('director'+i,url))

 const kit=['#248858','#30458b','#b62246','#2b905b','#273b79','#358b5e','#298255','#2a4186','#272d47','#b82e46','#ad253d']
 const pupils=['#342226','#352931','#34262b','#513739','#4c332f','#31262b','#3f2a29','#33232b','#674240','#3a292b','#4f3533']
 const haircuts=[2,0,1,3,5,2,4,1,3,5,4]
 function junior(i){
  const h=haircuts[i],col=pupils[i]
  const lengths=[85,55,102,118,72,86],length=lengths[h]
  const back=path('M11 44Q9 5 49 5Q84 5 89 35L92 '+length+'Q87 '+length+' 75 '+(length-4)+'L72 78Q50 70 28 78L24 '+(length-4)+'Q15 '+length+' 9 '+length+'Z',col)+
   ((h===1||h===5)?ell(77,24,16,21,col)+ell(88,55,10,34,col):h===4?ell(40,12,17,11,col):'')
  const F=ell(50,47,34,34,skin)+ell(27,59,8,4,'#ffaea1')+ell(73,59,8,4,'#ffaea1')+
   pen('M25 48Q33 42 41 48M59 48Q67 42 75 48',col,2.25)+
   (i%4===3?'':ell(33,49,4.2,4.5,'#382428')+ell(67,49,4.2,4.5,'#382428')+ell(32,47,1.3,1.4,white)+ell(66,47,1.3,1.4,white))+
   path('M39 63Q50 66 61 63Q51 78 39 63Z','#9b3d48')+pen('M43 64Q50 66 57 64',white,1.4)
  const top=path(h===0?'M11 70L11 33Q16 0 55 4Q95 9 88 53L84 82L78 39L67 42L65 33L63 42L48 42L45 32L44 42L31 42L29 36L28 42L21 42L18 76Z':
    h%2?'M13 64Q4 3 51 5Q93 7 88 61Q67 46 60 21Q40 48 21 42Z':
    'M13 69Q4 3 51 5Q94 7 86 66Q61 39 41 31Q36 40 21 41Z',col)+
    pen(h===0?'M24 34Q50 18 76 30':'M23 27Q42 8 65 19','#ffbda73b',4.5)
  return documentSVG(back+F+top,'0 0 100 120',196,235)
 }
 kit.forEach((_,i)=>loadImg('junior'+i,data(junior(i))))
 function oval(x,y,rx,ry,color,rot=0){
  c.beginPath();c.ellipse(x,y,rx,ry,rot,0,tau);c.fillStyle=color;c.fill()
 }
 function pupil(i,x,y,s,jump=0,work=false){
  const suit=kit[i],fold='#14234044'
  at(x,y,0,()=>{
    const knee=jump*8
    for(const side of [-1,1]){
     const foot=side*(10+knee*.36),ky=-25+knee,kx=side*(14+knee)
     line(8*side,-49,kx,ky,14,suit)
     line(kx,ky,foot,-6,12,suit)
     for(const k of [2,4]){
      line((8+k)*side,-51,kx+k*side,ky,1.15,white)
      line(kx+k*side,ky,foot+k*side,-6,1.15,white)
     }
     box(foot+(side<0?-12:-7),-9,19,9,4,white,'#a5b0c8',.8)
    }
    const bend=knee*.75
    at(0,bend,0,()=>{
     box(-16,-89,32,48,8,suit)
     box(-16,-50,32,6,2,fold)
     line(0,-77,0,-44,1.7,milky)
     line(-6,-83,0,-77,1.7,milky);line(6,-83,0,-77,1.7,milky)
     box(3,-75,9,17,1,milky)
     if(i===1)label('坂',7,-67,7,ink,8)
     else for(let k=0;k<3;k++)line(5,-72+k*5,9,-72+k*5,.7,ink)
     for(const side of [-1,1]){
      const ex=side*(22+jump*3),ey=-59-jump*7,wx=side*(25+jump*8),wy=work?-52:-49-jump*28
      line(side*12,-81,ex,ey,11,suit)
      line(ex,ey,wx,wy,10,suit)
      line(side*14,-81,ex+side*2,ey,1.75,milky)
      line(ex+side*2,ey,wx+side*2,wy,1.75,milky)
      oval(wx,wy+2,5,5.8,skin)
     }
     sprite('junior'+i,0,-99,65,78,(i%2?1:-1)*(.024+jump*.06))
    })
  },s)
 }
 function classmates(r,happy){
  const turn=happy?.125:.01
  for(const x of [93,503]){
   pupil(x===93?2:3,x,510,1.58,happy?.47:0,true)
   box(x-103,421,198,15,4,'#bb774e');box(x-99,435,192,70,2,'#e7cdaa')
   box(x-105,410,202,18,4,'#f1c18a','#aa6a44',2)
   box(x-48,412,96,12,1,milky)
  }
  actor(happy?'rookie-laugh':'rookie-calm',300,354,.91,turn)
  box(0,527,600,86,2,'#dfb381')
  box(-4,511,608,39,3,'#f4cb96','#b6774c',3)
  box(169,515,261,26,1,milky)
  line(216,521,205,532,4,'#eda013')
  for(let k=0;k<4;k++)line(239,520+k*5,369,520+k*5,1,'#d8d5d1')
 }

 // Common sense test. A hand-drawn circle leaves a pair of pencil streaks.
 const slideRates=[1,1.4,.8,1.6]
 const flightTime=r=>.55/slideRates[r.slide]
 const phrase=['Speak','nice','speak']
 const wordBank=[['Social','Super','Smile'],['network','new','night'],['service','school','show']]
 function nextWord(r){
  r.labels=mix([phrase[r.word],...mix(wordBank[r.word]).slice(0,2)])
  r.answer=r.labels.indexOf(phrase[r.word])
  r.unlock=r.t+.12
  updatePads()
 }
 function graphite(x,y,phase,s=1,col='#554438'){
  if(phase<=0)return
  at(x,y,-.14,()=>{
   c.beginPath()
   for(let k=0;k<=64*phase;k++){
    const a=k/64*tau-1.2,b=38+sin(a*3)*1.2+sin(a*7)*.7
    c.lineTo(cos(a)*b,sin(a)*b*.93)
   }
   c.strokeStyle=col;c.lineWidth=3.8;c.stroke()
  },s)
 }
 function sketch(r){
  const demo=r.preview?r.anim%3.9:0
  const age=r.preview?demo:r.t-(r.holdAt??r.t)
  const power=r.preview?clamp((age-.42)/1.35,0,.766):r.power
  const progress=r.preview?clamp((age-1.45)/.55):r.phase==='flight'?clamp((r.t-r.fired)/flightTime(r)):0
  const drawing=age>0||r.phase==='flight'
  const correct=r.preview?true:r.match
  const pos=90+power*424
  // Sketch and horizontal force diagram are on different baselines for clarity.
  box(51,95,498,79,14,'#fffdf8')
  box(356,96,116,76,18,'#ffe58c')
  graphite(414,134,1,.92,'#c47a37')
  if(!progress){
   graphite(90,135,r.preview?1:clamp(age/.42),1)
   if(!drawing)graphite(90,135,1,1,'#baa894')
  }else{
   graphite(90,135,1,1,'#b4a394')
   graphite(90+(pos-90)*(1-(1-progress)**3),135,1,1)
  }
  if(drawing||r.preview){
   const to=106+Math.max(25,power*424-53)
   for(const n of [-1,1]){
    const y=134+n*19
    line(134,y,to,y-4,2.1,'#80634c')
    if(to>165){line(to-9,y-11,to,y-4,2.1,'#80634c');line(to-9,y+3,to,y-4,2.1,'#80634c')}
   }
   if(power>.46)label('スイー',245,137,23,'#58402b',132)
  }
  box(85,193,430,18,9,ink)
  box(90,198,424,8,4,'#90c4cb')
  box(90+424*.65,191,424*.22,22,8,gold)
  if(!progress&&drawing)box(90,198,424*power,8,4,'#f85e3a')
  circle(pos,202,13,'#f84a39',white,3.5)
  if(correct&&progress>.85){
    at(503,121,-.12,()=>{
     circle(0,0,37,'#ffe2d9','#e94940',4);label('丸',0,1,40,'#e94940')
    })
  }
 }
 const testLevel={
  title:'一般常識テスト',short:'常識測驗',goal:'重現陽香的兩個答案',
  hint:'按住畫圓，在金色範圍放手。用不同速度滑過四次，再依次選出「Speak nice speak」。',
  pads:['畫圓 → 放手'],hold:true,
  init(r){Object.assign(r,{dur:28,phase:'circle',slide:0,power:0,holdAt:null,word:0,unlock:0,match:false})},
  tap(r,k){
   if(r.done||r.t<r.unlock)return
   if(r.phase==='circle'&&r.holdAt===null){
    r.holdAt=r.t;r.match=false;r.power=0
    SFX.play('charge');r.status='畫出一個圓'
   }else if(r.phase==='sns'){
    if(k!==r.answer){r.unlock=r.t+.31;r.points=Math.max(0,r.points-50);return miss(r,'再看一次！',300,457)}
    award(r,200,141+r.word*159,153,'clap')
    r.word++
    if(r.word===phrase.length){
     r.phase='won';SFX.play('crowd');end(r,true,'Speak nice speak！',1.8)
    }else nextWord(r)
   }
  },
  release(r,k){
   if(paused&&r.phase==='circle'){r.holdAt=null;r.power=0;return}
   if(k!==0||r.done||r.phase!=='circle'||r.holdAt===null)return
   r.phase='flight';r.fired=r.t;r.match=r.power>=.65&&r.power<=.87
   SFX.play('whoosh')
  },
  tick(r){
   if(r.phase==='circle'){
    if(r.holdAt===null)r.status='第 1 題　円すい'
    else{
     const was=r.power
     r.power=clamp((r.t-r.holdAt-.42)*slideRates[r.slide]/1.35)
     if(was<.65&&r.power>=.65)SFX.play('cue1')
     r.status=r.power<.65?'按住蓄力':r.power<=.87?'放手！':'過頭了！'
     if(r.power===1)this.release(r,0)
    }
   }else if(r.phase==='flight'){
    r.status='円 → スイー'
    const landed=r.t-r.fired-flightTime(r)
    if(landed>=0&&r.holdAt!==null){
     r.holdAt=null
     if(r.match){
      const final=r.slide===slideRates.length-1
      award(r,100,410,139,final?'levelup':'good',final)
      SFX.play('clap')
     }else{
      miss(r,r.power<.65?'還差一點！':'太遠了！',300,461)
     }
    }
    if(landed>(r.match?.63:.4)){
     if(r.match)r.slide++
     if(r.slide===slideRates.length){
      r.phase='sns';nextWord(r)
      info('第 2 題','SNS 是甚麼的縮寫？','重現陽香的答案，依次按「Speak nice speak」。')
     }else{r.phase='circle';r.power=0;r.match=false}
    }
   }else if(r.phase==='sns')r.status='SNS　'+r.word+' / 3'
   if(r.t>=r.dur&&!r.done)end(r,false,'下課鐘響了！')
  },
  draw(r){
   scene('classroom')
   const second=r.phase==='sns'||r.phase==='won',correct=r.phase==='won'||r.phase==='flight'&&r.match&&r.t-r.fired>=flightTime(r)
   classmates(r,correct||r.preview&&r.anim%3.9>1.85)
   box(24,18,552,220,18,'#875738',ink,4)
   box(33,26,534,201,13,'#fff4dd','#eeb578',3)
   tag(second?'問 2':'問 1',91,61,86,'#cf3439',white,22,42)
   label(second?'SNS は何の略？':'円すいを書きなさい',second?350:289,60,30,ink,second?378:288)
   if(!second)tag('×'+slideRates[r.slide].toFixed(1),496,61,99,ink,gold,25,42)
   if(!second)sketch(r)
   else{
    phrase.forEach((word,j)=>{
     const x=141+159*j,won=r.word>j,selected=r.word===j
     box(x-75,108,150,84,12,won?'#ddf6ef':selected?'#fff3a4':white,won?jade:selected?'#e0870b':'#e0c690',3)
     label(won?word:word[0].toUpperCase(),x,151,won?32:42,won?'#087567':selected?'#a04720':'#9e8c7a',134)
    })
   }
   if(correct||r.preview&&r.anim%3.9>1.88){
    pop(second?'Speak nice speak！':'円、スイー！',300,482,second?41:51,'#eb4239',534)
    glitter(r.anim,8)
    for(const [x,a] of [[72,-.15],[529,.11]])at(x,268,a,()=>pop('!!',0,0,30,gold,48))
   }else if(!second&&r.holdAt!==null&&r.phase!=='flight'){
    tag(r.power<.65?'蓄力中…':r.power<=.87?'放手！':'太遠了！',300,468,184,r.power<.65?ink:r.power<=.87?jade:pink,white,26)
   }
   if(!r.done){
    if(second)tag('Speak　nice　speak',300,555,441,ink,gold,25,51)
    else{
     box(38,529,524,51,25,ink)
     label((r.slide+1)+' / '+slideRates.length,107,556,26,white,97)
     line(169,541,169,569,2,'#fff6')
     label('えんすい　→　円＋スイー',363,556,25,gold,360)
    }
   }
  }
 }

 // 80 → 8. The two presenters physically cover the normal retry control.
 // Child-only styling means the engine's next buttonText() cleans up the overlay.
 const css=document.createElement('style')
 css.textContent=[
 '#go:has(.ropeMC),#go:has(.ropeGold){padding-inline:0!important;isolation:isolate}',
 '#go .ropeMC,#go .ropeGold{position:absolute;inset:-3px;display:flex;align-items:center;justify-content:center;border-radius:42px;border:3px solid #542a1b;box-shadow:0 4px #7e451d,0 7px #231d34;background:linear-gradient(#ffa52d 0%,#ffdf56 41%,#fff2a4 48%,#f5ac23 70%,#eb8314 95%);overflow:visible;gap:2px}',
 '#go .ropeMC img{height:128%;position:relative;top:-13%;filter:drop-shadow(-1px -1px 0 white) drop-shadow(1px 0 0 white)}',
 '#go .ropeMC strong,#go .ropeGold{color:#792607;text-shadow:0 1px #fff;white-space:nowrap;font-weight:900}',
 '#go .ropeMC{background:radial-gradient(#fff5a6,#eb9137);font-size:clamp(12px,2.6vw,18px)}',
 '#go .ropeMC:before,#go .ropeGold:before,#go .ropeMC:after,#go .ropeGold:after{content:"✦";font-size:1.45em;color:white;position:absolute;left:5%;top:-43%;text-shadow:0 0 3px #ffad05,0 0 7px #ffa511;animation:schoolStar .53s infinite alternate}',
 '#go .ropeMC:after,#go .ropeGold:after{left:auto;right:6%;top:29%;animation-delay:-.46s}',
 '#go .ropeGold{font-size:clamp(15px,4.2vw,26px)}',
 '@keyframes schoolStar{from{transform:scale(.65) rotate(-20deg)}to{transform:scale(1.3) rotate(23deg)}}'
 ].join('\n')
 document.head.append(css)
 let strikes=0,mercy=false,bowPending=false
 // A return to the map or home starts a new run. A retry stays in this run.
 window.resetRope=()=>{strikes=0;mercy=false;bowPending=false}
 function uncoverHosts(r){
  r.hiddenEvent=false;r.mcActive=true;r.status='主持登場！'
  info('第 '+strikes+' 次失敗','兩位主持出現了！','點一下閃閃發光的主持。')
  SFX.play('rare')
  const retry=$('#go')
  const veil=document.createElement('span')
  veil.className='ropeMC'
  for(let i=0;i<2;i++){
   const photo=new Image()
   photo.src=mcPics[i];photo.alt=''
   veil.append(photo)
   if(!i){const title=document.createElement('strong');title.textContent=typeof L==='function'?L('點主持！'):'點主持！';veil.append(title)}
  }
  retry.replaceChildren(veil)
  retry.onclick=()=>{
   if(r!==g||mode!=='judge'||paused)return
   SFX.unlock()
   if(!r.gold){
    r.gold=true;SFX.play('levelup');burst(134,243,32,'star',gold);burst(462,243,32,'star',gold)
    info('拜託了！','11 人，準備！','一起按下金色按鈕。')
    r.status='お願いします！'
    const goldButton=document.createElement('span')
    goldButton.className='ropeGold';goldButton.textContent='お願いします'
    retry.replaceChildren(goldButton)
   }else{
    mercy=true;bowPending=true;SFX.play('clap');brief(r.id);begin()
   }
  }
 }
 canvas.addEventListener('pointerdown',e=>{
  if(mode!=='judge'||!g?.mcActive||g.gold||paused||e.button!==0)return
  const rect=canvas.getBoundingClientRect()
  const x=(e.clientX-rect.left)*600/rect.width,y=(e.clientY-rect.top)*600/rect.height
  if((x<182||x>418)&&y>318&&y<520){
   e.preventDefault()
   $('#go').click()
  }
 })
 function spring(x){return 1-Math.pow(1-clamp(x),3)}
 // The rows are projected onto the gym floor. x,y anchors the knees, so
 // neither the shoes nor the knees lift as the chest rotates over the thighs.
 const kneelingRows=[
  [[224,386],[327,377],[425,370],[521,363]],
  [[206,472],[319,463],[431,454],[541,444]],
  [[222,567],[365,555],[509,545]]
 ]
 function kneelingFigure(i,x,y,scale,fall,host=false){
  const coat=host?'#cf213c':kit[i],pant=host?'#343448':coat
  const hair=host?'#3a2728':pupils[i],fold='#121a383e'
  const tilt=fall*1.31
  const sx=18-33*sin(tilt),sy=-23-34*cos(tilt)+10*fall
  const hx=sx-5-15*fall,hy=sy-19+23*fall
  const plan=host?1:-1
  at(x,y,plan*.068,()=>{
   // Broad floor contact, then compact contact shadows under the joints.
   oval(-3,1,51,9,'#6e391d42')
   oval(17,2,33,6,'#4c2c2448')
   if(fall>.64)oval(-28,5,27,5,'rgba(70,33,19,'+((fall-.64)*1.1)+')')
   function limb(far){
    const dx=far?3:0,dy=far?-8:1
    at(dx,dy,0,()=>{
     // Feet tucked under, shins flat and heels below the hips.
     line(31,-5,43,-9,9,milky)
     line(37,-2,46,-6,2,'#abb2c0')
     line(-2,-6,31,-6,13,pant)
     line(-2,-6,18,-22,16,pant)
     if(!far){
      line(2,-3,29,-4,1.7,host?'#9495a6':milky)
      line(-4,-7,17,-23,1.6,host?'#9495a6':milky)
      line(9,-10,23,-10,2,fold)
     }
     if(far)oval(17,-6,21,6,fold)
    })
   }
   function arm(far){
    // Both hands slide along the court towards the presenters. The elbows
    // come to rest on the court as the forehead reaches the fingers.
    const k=far?-8:4
    const elbowX=sx+3,elbowY=sy+22-7*fall+k
    const wristX=-7-28*fall,wristY=-5+k
    const a=far?fold:milky
    line(sx+2,sy-1+k,elbowX,elbowY,12,coat)
    line(elbowX,elbowY,wristX,wristY,11,coat)
    if(!host){
     line(sx+5,sy-1+k,elbowX+2,elbowY-1,1.65,a)
     line(elbowX+2,elbowY-1,wristX+2,wristY-2,1.65,a)
     line(elbowX+1,elbowY+2,wristX+1,wristY+1,1.15,a)
    }
    if(far)line(elbowX,elbowY,wristX,wristY,10,fold)
    oval(wristX-7,wristY+2,10,4,skin)
    line(wristX-14,wristY+2,wristX-9,wristY+1,.85,edge)
    line(wristX-12,wristY+4,wristX-7,wristY+3,.85,edge)
   }
   limb(true);arm(true);limb(false)
   // The bent torso curves from the tucked hips to the shoulder joint.
   c.beginPath()
   c.moveTo(24,-11)
   c.bezierCurveTo(42,-23,31-13*fall,sy-19,sx+6,sy-16)
   c.bezierCurveTo(sx-11,sy-15,sx-14,sy,sx-9,sy+8)
   c.quadraticCurveTo(0,-12,24,-11)
   c.fillStyle=coat;c.fill()
   line(sx+8,sy+3,21,-16,9,coat)
   line(24,-15,26,-24,2,fold)
   if(!host)line(20,-32,24,-30,2,'#fff7')
   arm(false)
   if(fall<.39){
    sprite((host?'director':'junior')+i,hx,hy+5,host?38:44,host?45:52,-.2-fall)
   }else{
    // Side view, head down. Hands are visible below and ahead of the fringe.
    oval(hx-7,hy+9,9,6,skin,-.13)
    oval(hx,hy,18,16,hair,-.44)
    if(host){
     oval(hx-6,hy-9,20,11,milky,-.48)
     line(hx-23,hy-1,hx+10,hy-17,2.7,i?navy:'#e1aea8')
    }else{
     if(haircuts[i]===1||haircuts[i]===5){
      oval(hx+10,hy-12,8,6,hair,-.3)
      oval(hx+16,hy-4,4,10,hair,-.4)
     }
     if(haircuts[i]===4)oval(hx-4,hy-14,8,6,hair)
     oval(hx-3,hy-6,10,3.2,'#ffdfc835',-.4)
     for(let n=0;n<3;n++)line(hx-12+n*4,hy+5,hx-17+n*4,hy+14,2.6,hair)
    }
   }
  },-plan*scale,scale)
 }
 function bowing(r){
  tag('新メンバー 11人',300,57,290,ink,white,27,50)
  const light=clamp((r.t-1)*2.3)
  at(300,158,-.042,()=>pop('お願いします！',0,0,56,'#f74b33',525),.92+.08*light)
  let i=0
  for(const row of kneelingRows)for(const [x,y] of row){
   const down=spring((r.t-.18-i*.018)/.56)
   kneelingFigure(i++,x,y,.91+(y-360)*.00164,down)
  }
  for(let j=0;j<2;j++)kneelingFigure(j,81-j*4,418+j*105,1.28+j*.13,spring((r.t-.36-j*.06)/.56),true)
  if(light>.01)glitter(r.anim,20)
 }
 function targetCard(r){
  const deal=r.phase==='deal'
  const u=deal?clamp((r.t-2.9)/.75):0
  const shift=deal?spring((r.t-3.16)/.48):r.help?1:0
  const active=r.help&&!r.preview&&!deal
  const d=active?1:shift
  box(79,34,442,188,31,'#142c4bed','#fff9ee',4)
  label('最終試験　大縄跳び',300,75,28,white,401)
  pop('8',233+33*d,151,99,d>.85?gold:'#ff5746')
  if(!active&&u<.99){
   at(316+321*u,151-151*sin(u*3.14)+80*u,5.25*u,()=>pop('0',0,0,99,'#ff5746'))
  }
  pop('回',396-42*d,163,52,'#ff6936')
  if(u>.05)glitter(r.anim,16)
 }
 function turnover(x,y,side,a){
  at(x,y,0,()=>{
   oval(0,0,23,5,'#51260633')
   line(-12,-3,-5,-45,10,'#242131');line(12,-4,3,-43,10,'#262334')
   line(-16,-3,-8,-3,4,milky);line(9,-3,18,-3,4,milky)
   box(-13,-77,26,39,10,'#282638')
   line(-11,-70,-17,-51,8,'#262333');line(-17,-51,1,-56,7,'#2c2834')
   circle(0,-89,16,skin)
   oval(-1,-98,17,10,'#252032')
   line(5,-90,6,-90,2.3,ink)
   line(9,-69,24,-62+sin(a)*11,10,'#303042')
   line(24,-62+sin(a)*11,31,-66+cos(a)*23,9,'#202331')
   circle(31,-66+cos(a)*23,5.5,skin)
  },side,1)
 }
 // One clock per turn. The marker crosses the centre at notes[i]; the two
 // edges are notes[i] ± half*travel, including the late half of a jump.
 function awayFrom(value,lo,hi,gap){
  // Uniform choice among the two allowed intervals, excluding tiny changes.
  const left=Math.max(0,value-gap-lo),right=Math.max(0,hi-value-gap)
  const p=Math.random()*(left+right)
  return p<left?lo+p:hi-(p-left)
 }
 function planJumps(start,target,tempo,help){
  const turns=[],notes=[]
  let open=start+1
  for(let i=0;i<target;i++){
   const n=i+1,prev=turns[i-1]
   const shift=!help&&n>=50,resize=!help&&((n>=40&&n<50)||n>=60)
   const centre=shift?awayFrom(prev.centre,.47,.8,.105):.655
   const regular=help?tempo:Math.max(.45,tempo-.045*Math.floor(i/8))
   const travel=shift?(n<60?.625:.586):((i?notes[i-1]+regular:start+2.05)-open)/centre
   const base=help?.267:Math.max(.081,.133-.006*Math.floor(i/8))
   const half=resize?awayFrom(prev.half,.105,.189,.03):shift?.135:base/travel
   const note=open+travel*centre
   turns.push({open,centre,half,travel,shift,resize})
   notes.push(note)
   open=note+travel*half
  }
  return {turns,notes}
 }
 function jumpGauge(r){
  const turn=r.turns[r.beat],prev=r.turns[r.beat-1]
  const x=clamp((r.t-turn.open)/turn.travel)
  // The nearest possible left edge is at .281. Let the band settle before
  // the marker can reach it, so a hit never turns into a miss mid-jump.
  const stop=Math.min(turn.shift?prev.centre:turn.centre,turn.centre)-Math.max(turn.resize?prev.half:turn.half,turn.half)-.02
  const t=reduced?1:clamp(x/stop),ease=t*t*(3-2*t)
  const centre=turn.shift?prev.centre+(turn.centre-prev.centre)*ease:turn.centre
  const half=turn.resize?prev.half+(turn.half-prev.half)*ease:turn.half
  return {x,centre,half}
 }
 function ropeScene(r,live){
  const next=r.notes[r.beat],span=r.beat===0?r.tempo:r.notes[r.beat]-r.notes[r.beat-1]
  const delta=next-r.t
  const preview=r.preview,showIntro=!live&&!preview
  const wave=preview?r.anim/.93:showIntro?-.48:-delta/span
  const angle=tau*wave
  const cy=cos(angle),sy=sin(angle)
  const contact=live&&Math.abs(delta)<=r.window
  const bounce=preview?clamp(1-Math.abs((wave+.5)%1-.5)*4):Math.sin(Math.PI*clamp((r.t-r.launched+.064)/.36))
  // The far and near arcs alternate occlusion over the shoulders and shoes.
  function string(){
   const drag=live?clamp(1-Math.abs(delta)*11):0
   const y=345+cy*23
   const knots=[]
   for(let j=0;j<=48;j++){
    const p=j/48,h=Math.pow(Math.max(0,sin(p*Math.PI)),.23)
    const x=51+498*p,edge=h*clamp((cy+.25)*1.2)
    const low=416-Math.max(0,Math.abs(24-j)-21)*8
    const waveY=y+h*cy*67-Math.max(0,-cy)*h*94+sy*23*h
    knots.push([x,waveY+(low-waveY)*edge*edge])
   }
   for(const [w,color] of [[7,'#9a5f33'],[4.6,contact?'#fff54f':'#fff0c8']]){
    c.beginPath();for(const [x,y1] of knots)c.lineTo(x,y1);c.strokeStyle=color;c.lineWidth=w;c.stroke()
   }
   for(let i=2;i<knots.length;i+=4)line(...knots[i],...knots[i-1],3.7,'#ed8a30')
   if(drag&&!reduced)for(let j=0;j<14;j++){
    const x=82+j*34,y=418
    line(x,y,x+6,y+drag*6,1.7,'#fff9bf')
   }
  }
  turnover(20,411,1,angle);turnover(580,411,-1,angle)
  if(sy>=0)string()
  const jmp=bounce*(r.help?51:43)
  for(let j=0;j<11;j++){
   const x=83+j*43.4,y=410+sin(j*.9)*2
   oval(x,y,17-bounce*3,4,'#70331645')
   const s=.89+(j%3)*.022
   const dy=y-jmp
   pupil(j,x,dy,s,bounce)
   if(j===1){
    const mark=dy-137
    oval(x,mark,9,9,'#fa4c21')
    star(x,mark,7,white,0,5)
   }
  }
  if(sy<0)string()
  if(!live){
   targetCard(r)
   tag(preview?'11 人一起跳！':'預備…',300,511,329,ink,white,31,59)
   return
  }
  const timer=clamp(delta/span,-.45,1),align=contact
  const nextStep=Math.min(r.target,r.beat+1)
  tag((r.help?'救濟':'挑戰')+'  '+r.target+' 回',113,57,203,ink,gold,25,49)
  tag(r.hits+' / '+r.target,493,57,190,r.help?jade:'#cd381e',white,30,49)
  circle(300,147,54,'#142c4bef',white,5)
  if(!reduced&&align)circle(300,147,63+7*sin(r.anim*28),'#ff981414','#ffeb5d',4)
  circle(300,147,54+timer*78,'transparent',align?gold:'#ff972d',7)
  label(align?'跳！':nextStep,300,148,align?37:49,align?gold:white,95)
  if(r.t-r.launched<.31){
   const pos=r.hits%2?448:138
   at(pos,157,r.hits%2?.07:-.07,()=>pop(r.lastJump,0,0,32,r.clean?gold:'#ff7d51',198))
  }
  const gauge=jumpGauge(r)
  const cursor=76+445*gauge.x,centre=76+445*gauge.centre,radius=445*gauge.half
  box(38,464,524,98,22,'#132c49eb')
  label('橙圈與白圈重合時按一下',300,492,23,milky,480)
  box(76,519,445,15,8,'#435775')
  box(76,519,cursor-76,15,8,'#f08a32')
  box(centre-radius,515,radius*2,23,7,'#ffd142')
  line(centre,508,centre,544,5,white)
  circle(cursor,526,11,align?gold:'#ff6544',white,2.5)
 }

 function fall(r,why){
  strikes++
  r.phase='cry';r.hiddenEvent=!r.help&&strikes>=3
  r.bad++;SFX.play('crash')
  end(r,false,why+'　'+r.hits+' / '+r.target+' 下',1.08)
 }
 function finishShot(r){
  const sad=r.phase==='cry',t=r.anim
  if(sad){
   box(0,0,600,600,0,'#24324c26')
   for(let i=0;i<35;i++){
    const y=(i*297+(reduced?0:t*280))%650-55
    line((i*89)%600,y,(i*89)%600-7,y+37,2,'#fff8')
   }
  }else glitter(t,35)
  actor(sad?'rookie-cry':'rookie-won',300,284+(sad?sin(t*11)*1.6:0),1.36)
  if(sad)for(let i=0;i<2;i++){
   const tt=reduced?.4:(t*1.34+i*.47)%1
   oval(225+i*122+(i?1:-1)*tt*22,338+tt*tt*117,4,7,'#a8f6ff',i?.2:-.1)
  }
  tag(r.hits+' / '+r.target+' 回',300,64,287,ink,gold,35,58)
  if(!sad)pop('大成功！',300,442,59,'#ff5d2e')
  else if(!r.hiddenEvent&&r.gold)pop('せーの…！',300,443,44,gold)
  else if(!r.help&&strikes>=3){
   sprite('director0',89,418,144,176,-.12)
   sprite('director1',511,418,144,176,.12)
   glitter(t,31)
  }else if(sad)tag('もう一度…',300,447,267,'#1e355d',white,29,52)
 }
 const ropeLevel={
  title:'11人の大縄跳び',short:'跳大繩',goal:'11 人一起跳 80 下',
  hint:'兩圈重合時按一下。第 40 跳起黃區會伸縮，第 50 跳起改為左右移動，第 60 跳起兩種變化同時出現。',pads:['跳！'],
  init(r){
   const help=mercy,show=help&&bowPending
   const target=help?8:80,tempo=help?1.05:.81,start=show?4.32:0
   const {turns,notes}=planJumps(start,target,tempo,help)
   Object.assign(r,{help,show,notes,turns,target,tempo,beat:0,window:turns[0].half*turns[0].travel,phase:show?'bow':'intro',
    start,dur:notes.at(-1)+turns.at(-1).half*turns.at(-1).travel+.35,launched:-4,landed:true,cuing:-1,nextCue:-1,clean:false,hiddenEvent:false})
  },
  tap(r,k){
   if(r.done||r.phase!=='rope'||r.hits>r.beat)return
   const diff=r.t-r.notes[r.beat]
   if(Math.abs(diff)>r.window)return fall(r,diff<0?'早了一點！':'慢了一點！')
   r.clean=Math.abs(diff)<r.window*.51
   r.lastJump=r.clean?'PERFECT':'GOOD'
   r.launched=r.t;r.landed=false
   const n=r.hits+1
   r.pointsExact=(r.pointsExact??0)+(r.clean?1000:810)/r.target
   r.points=Math.round(r.pointsExact)
   r.hits=n;r.flash=r.anim;r.last=r.t
   SFX.play('jump')
   const combo=n%(r.help?4:8)===0
   if(combo){
    SFX.play('levelup');SFX.play('clap')
    burst(80,302,18,'star',gold);burst(522,302,18,'paper')
   }else burst(298,405,7,'star',r.clean?gold:white)
  },
  tick(r){
   const t=r.t
   if(r.phase==='bow'){
    r.status='お願いします！'
    if(!r.covered){
     r.covered=true;info('11 人一起','お願いします！','向兩位主持拜託一下…')
     if(pads.firstChild){pads.firstChild.disabled=true;pads.firstChild.textContent='お願いします！'}
    }
    if(t>.7&&!r.kneel){r.kneel=true;SFX.play('land')}
    if(t>2){r.phase='deal';SFX.play('rise')}
   }
   if(r.phase==='deal'){
    if(t>2.9&&!r.takeZero){r.takeZero=true;SFX.play('whoosh')}
    if(t>3.52&&!r.dealDone){
     r.dealDone=true;SFX.play('crowd');r.status='80 → 8！';punch(394,115,true)
     info('再挑戰','11 人一起跳 8 下','橙圈縮至與白圈重合時按一下。')
    }
    if(t>=r.start){r.phase='intro';bowPending=false;updatePads();readyStart();return}
   }
   if(r.phase==='intro'){
    r.status='預備…'
    if(r.help&&!r.dealDone){
     r.dealDone=true;info('再挑戰','11 人一起跳 8 下','橙圈縮至與白圈重合時按一下。')
    }
    if(t>=r.start+1)r.phase='rope'
   }
   if(r.phase!=='rope')return
   const target=r.notes[r.beat],when=target-t
   if(r.beat!==r.cuing&&when<.27){r.cuing=r.beat;SFX.play('whoosh')}
   if(r.nextCue!==r.beat&&when<=0){r.nextCue=r.beat;SFX.play('tick')}
   if(r.hits===r.beat&&when< -r.window)return fall(r,'慢了一點！')
   if(t-r.launched>=.234&&!r.landed){
    r.landed=true;SFX.play('land')
   }
   r.status=r.hits+' / '+r.target+' 下'
   if(r.hits>r.beat&&when< -r.window){
    if(r.hits===r.target){
     if(t-r.launched<.34)return
     r.phase='won';window.resetRope();SFX.play('crowd')
     end(r,true,'11 人成功跳過 '+r.target+' 下！',1.5)
    }else{
     const turn=r.turns[++r.beat]
     r.window=turn.half*turn.travel
    }
   }
  },
  draw(r){
   scene('gym')
   if(r.preview){ropeScene(r,false);return}
   if(r.phase==='cry'||r.phase==='won'){
    finishShot(r)
    if(mode==='judge'&&r.hiddenEvent)uncoverHosts(r)
   }else if(r.phase==='bow')bowing(r)
   else ropeScene(r,r.phase==='rope')
  }
 }
 levels.splice(1,0,testLevel,ropeLevel)
})()
