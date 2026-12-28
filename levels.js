'use strict'
const levels=[]
function award(g,points,x,y,sfx='good',loud=false){
 g.hits++;g.points=Math.min(1000,g.points+points);g.last=g.t;g.flash=g.anim
 if(g.id!==11)punch(x,y,loud)
 SFX.play(sfx)
 if(points>0&&![2,9].includes(g.id))scoreEffect(g,x,y,points)
 if(![1,2,9,11].includes(g.id)&&g.hits%4===0)SFX.play('levelup')
}
function scoreEffect(g,x,y,points){
 const a=g.bonuses??=[]
 const lane=g.id===0||g.id===4?((g.hits-1)%3-1):0
 a.push({t:g.anim,x:clamp(x+lane*66,71,529),y:clamp(y,109,474),points})
 if(a.length>4)a.shift()
}
function drawScores(g){
 for(const q of g.bonuses||[]){
  const t=(g.anim-q.t)/.51
  if(t>=1)continue
  c.save();c.globalAlpha=clamp((1-t)*3)
  at(q.x,q.y-(reduced?0:97*t),-.09,()=>label('+'+q.points,0,0,30,gold,126,ink,'Zen',6),reduced?1:1+.24*sin(t*9))
  c.restore()
 }
}
function miss(g,s='再試一次！',x=300,y=80){
 g.bad++;g.fault=g.anim;g.error={s,x,y};trauma=6;SFX.play('miss')
}
function feedback(g,s,x,y,col=jade){
 g.note={s,x,y,col,at:g.anim}
}
function chip(k,x,y,h=74,scale=1){
 at(x,y,0,()=>{
 box(-108,-h/2,216,h,20,colors[k],ink,4)
 box(-103,-h/2+4,206,9,6,'#ffffff65')
 box(-102,h/2-11,204,8,5,'#0002')
 if(k===2){c.save();c.beginPath();c.arc(-62,0,32,0,tau);c.clip();circle(-62,0,32,milk);actor('tower0',-62,5,.28);c.restore()}
 else sprite(k?'dino':'crab',-62,0,69,62)
 label(['かに','恐竜','ひゆか'][k],34,0,31,white,118,'','Pop')
 },scale)
}
levels.push({
 title:'かに、恐竜、ひゆか',short:'福井三寶',pads:['かに','恐竜','ひゆか'],goal:'連續打飛 10 層',hint:'看最底一層，按相同顏色的按鈕。按錯一次，整座塔就會倒下！',
 init(g){g.dur=14;g.stack=Array.from({length:7},(_,i)=>i===0?0:i===1?1:i===2?2:rand(3));g.flying=[]},
 tap(g,k){
  if(k!==g.stack[0]){miss(g,'倒下了！',300,330);SFX.play('crash');return end(g,false,'看清最底層再出手',1.18)}
  g.flying.push({k,t:g.anim,side:g.hits%2?1:-1})
  g.stack.shift();g.stack.push(rand(3))
  award(g,70,425,468,'thump')
  SFX.voice(['kani','kyoryu','hiyuka'][k])
  SFX.play('knock')
  if(g.hits===5||g.hits===8){feedback(g,g.hits+' HIT！',105,140,gold);SFX.play('good')}
  if(g.hits===10){g.points+=Math.round(300*clamp((g.dur-g.t)/10));end(g,true,'十連擊！')}
 },
 tick(g){g.status=g.hits+' / 10 層';if(g.t>=g.dur)end(g,false,'時間到了')},
 draw(g){
  scene('bg-tower');const t=g.anim,d=g.done&&!g.ok?g.after:0
  const spring=clamp(1-(t-g.flash)*4)
  actor(spring>.22?'tower1':'tower0',103,344,.72,-.022*spring)
  box(-8,504,616,100,7,'#945338',ink,4)
  for(let k=0;k<4;k++)line(3,535+k*20,599,535+k*20,2,'#b97447')
  box(-6,500,612,28,5,'#e3a668',ink,4)
  line(0,506,600,506,4,'#ffda95')
  box(144,534,316,51,15,'#99514b',ink)
  box(127,521,350,31,12,'#ffc74e',ink)
  let off=clamp(1-(t-g.flash)*10)**2*74
  for(let j=6;j>=0;j--){
   let xx=300+(j%2?1:-1)*(j+1)*44*d,yy=484-75*j-off+jd(j,d)
   at(xx,yy,d*(j%2?3:-4),()=>chip(g.stack[j],0,0),1+.055*spring,1-.04*spring)
  }
  function jd(j,d){return (590+j*90)*d*d-145*d}
  if(!d){
   const u=sin(t*8)*4
   for(let side of [-1,1])at(300+side*(140+u),482,0,()=>{line(0,-15,-side*16,0,10,white);line(-side*16,0,0,15,10,white)})
   box(184,440,232,87,22,'','#ffe54a',6)
  }
  for(const f of g.flying){const m=t-f.t;if(m<.46)at(300+f.side*1420*m,480-880*m+490*m*m,m*8*f.side,()=>chip(f.k,0,0))}
  if(spring>.55&&!reduced)for(let i=0;i<6;i++)at(407,460,-1.45+i*.52,()=>line(45,0,65+20*spring,0,5,gold))
  const hit=clamp(1-(t-g.flash)*3.7)
  at(493-hit*68,462,hit*.62-.27,()=>{
   line(0,-9,0,103,20,ink);line(0,-9,0,103,13,'#d88b4a')
   box(-44,-42,88,75,18,'#ae2c50',ink,4)
   for(let j=-40;j<42;j+=16)box(j,-44,12,78,5,'#ff6259',ink,2)
   box(-43,-15,99,15,6,gold,ink,3)
  })
  tag('× '+g.hits,518,69,110,ink,gold,32,60)
  if(!g.hits&&g.preview)tag('從這裏開始',300,567,190)
 }
})
const routes=[['福井','越前たけふ',132,12.6,24],['越前たけふ','敦賀',163,13.8,26],['芦原温泉','福井',112,11.5,22]]
function trainSide(x,y,s){
 at(x,y,0,()=>{
 box(-610,-44,677,76,21,'#fff9ef',ink,4)
 c.beginPath();c.moveTo(46,-42);c.bezierCurveTo(112,-43,114,1,184,6);c.quadraticCurveTo(232,10,196,32);c.lineTo(43,32);c.closePath();c.fillStyle='#fff9ef';c.fill();c.strokeStyle=ink;c.lineWidth=3;c.stroke()
 line(-603,-42,63,-42,10,'#1866b0');line(-602,7,126,7,6,'#d99663')
 line(-602,26,194,26,11,'#1a74c0')
 for(let j=0;j<12;j++)box(5-j*51,-26,29,22,6,'#1c3e63')
 box(51,-37,42,26,9,'#213e5b')
 line(82,-30,121,-8,14,'#244160');line(163,14,184,14,7,'#ffe06f')
 },s)
}
levels.push({
 title:'かがやき GO！',short:'かがやき GO！',pads:['加速','滑行','煞車'],hold:true,goal:'準時停在月台',hint:'按住紅鍵加速，放開滑行，按住藍鍵煞車。讓預計停車點落在綠區，誤差須在 9 m 及 3.5 秒內。',
 init(g){[g.from,g.to,g.dist,g.target,g.max]=choose(routes);g.dist+=rand(9)-4;g.target+=rand(5)*.1-.2;g.dur=g.target+3.55;g.pos=g.v=0;g.control=-1;g.stop=0},
 tap(g,k){g.control=k;SFX.play(g.bike?(k===2?'cycleBrake':k===0?'pedal':'chain'):k===2?'brake':'swipe')},
 release(g,k){if(g.control===k)g.control=-1},
 tick(g,dt){
  const a=g.control===0?6:g.control===2?-8:-.5
  const v=clamp(g.v+a*dt,0,g.max);g.pos+=(v+g.v)*.5*dt;g.v=v;g.stop=g.pos+v*v/16
  const diff=g.pos-g.dist,err=g.t-g.target
  g.status=(err>0?'逾時 ':'到站前 ')+Math.abs(err).toFixed(1)+' s'
  if(v>0&&g.t>g.wheel+.43-v*.011){g.wheel=g.t;SFX.play(g.bike?(g.control===0?'pedal':'chain'):'wheel')}
  if(diff>9||g.t>=g.dur){SFX.play(g.bike?'cycleBrake':'brake');return end(g,false,diff>9?'駛過月台了':'未能準時停車')}
  if(v<.01&&diff>=-9){
   const ok=Math.abs(err)<=3.5
   g.points=ok?Math.round(1000-240*Math.abs(diff)/9-240*Math.abs(err)/3.5):0
   if(ok){punch(300,320,true);SFX.play(g.bike?'cycleBell':'station')}
   end(g,ok,(err<0?'早到 ':'遲到 ')+Math.abs(err).toFixed(1)+' s ・ 相差 '+Math.abs(diff).toFixed(1)+' m',1.7)
  }
 },
 draw(g){
  scene('bg-rail',sin(g.pos*.02)*56,0,1.15)
  tag(g.from+'   →   '+g.to,300,48,440,ink,white,25,54)
  const left=g.dist-g.pos
  if(left<76){let x=492+Math.max(0,left)*5;box(x,124,12,196,4,ink);box(x-78,126,168,65,8,white,ink);label(g.to,x+6,156,26)}
  if(g.bike){
   box(0,312,600,63,0,'#b47758')
   box(0,318,600,44,0,'#d6a37b')
   for(let j=0;j<12;j++)box(j*64-g.pos*24%64,349,33,5,1,milk)
   drawBike(g)
  }else{
  box(0,327,600,60,0,'#6a6890')
  for(let i=0;i<16;i++){let x=i*45-(g.pos*12)%45;box(x,334,25,42,0,'#525179')}
  line(0,341,600,341,7,'#b9c7d7')
  const travel=118+g.pos/g.dist*185
  c.save();c.beginPath();c.rect(0,0,600,311);c.clip()
  actor('conductor'+Number(g.done&&g.ok),travel-15,200+sin(g.anim*8)*g.v*.08,.72,-.04)
  c.restore()
  trainSide(travel,309,1)
  }
  for(let j=0;j<8;j++)if(g.v>6){let x=(j*201+99960-g.pos*21)%733;line(x,91+30*j,x+g.v*1.4,91+30*j,3,'#ffffff90')}
  box(0,372,600,229,0,ink)
  label(g.v.toFixed(1)+' m/s',121,413,29,white,190)
  label('尚餘 '+left.toFixed(1)+' m',418,413,29,gold,300)
  const px=x=>50+478*x/g.dist
  box(38,468,524,20,10,'#62839a')
  box(px(g.dist-9),458,px(18)-50,40,10,'#38d8a0')
  box(43,468,px(g.pos)-42,20,10,'#7bd4ff')
  circle(px(g.pos),478,13,white,ink)
  star(Math.min(px(g.stop),576),477,24,gold,0,5)
  label('★ 立即煞車將'+(g.stop>g.dist?'超出 ':'相差 ')+Math.abs(g.dist-g.stop).toFixed(1)+' m',300,530,23,gold)
  const eta=g.target-g.t
  const rolling=Math.min(Math.max(0,eta-g.v/8)*8/7.5,g.v*2)
  const predicted=g.v*rolling-.25*rolling**2+(g.v-.5*rolling)**2/16
  let tip=!g.pos?'按住紅鍵出發':predicted<left-5?'按紅鍵加速':predicted>left+10?'輕按煞車減速':'放開按鈕滑行'
  if(g.stop>=g.dist-6)tip=g.control===2?'按住煞車直到停車':'立即煞車！'
  if(g.control===2&&left<9)tip='按住煞車直到停車'
  label(g.done?(g.ok?'準時到站！':'下次再試！'):tip,300,569,24,g.stop>=g.dist-6?'#78ffd6':white)
 }
})
const dishes=['chicken','tomato','lettuce','cucumber','eggHalf','corn','avocado','radish']
function saladStack(){
 const snacks=[]
 for(let i=0;i<4;i++){
  // Include the three signature ingredients every round and rotate the garnish.
  snacks.push('salad',...mix(dishes.filter((_,k)=>k!==7-i)))
 }
 return snacks
}
levels.push({
 title:'サラダ坂川',short:'サラダ坂川',pads:['大口吃！'],goal:'吃完 32 口沙律',hint:'連按「大口吃」或空白鍵，吃掉整座沙律山。雞胸、番茄、生菜，愈快吃完分數愈高！',
 init(g){g.dur=12;g.items=saladStack();g.bites=[]},
 tap(g){
  const x=g.hits;g.bites.push({food:g.items[x],t:g.anim})
  award(g,20,239,383,['lettuce','radish','cucumber','salad'].includes(g.items[x])?'crunch':'bite')
  if((x+1)%8===0){burst(238,332,13,'star','#d9f376');SFX.play('combo')}
  if(g.hits===32){g.points+=Math.round(360*clamp((12-g.t)/7));end(g,true,'完食！')}
 },
 tick(g){g.status='剩下 '+(32-g.hits)+' 份';if(g.t>=g.dur)end(g,false,'還有 '+(32-g.hits)+' 份！')},
 draw(g){
  scene('bg-training');let a=g.anim-g.flash,busy=a<.15
  at(531,332,-.02,()=>{
   box(-21,-69,42,69,5,'',ink,5);line(-20,-67,20,-67,8,ink)
   box(-50,-6,105,130,13,'#94a2ae',ink,3);box(-51,-6,91,130,13,'#d4dfe4','#6a788f',3)
   for(let i=-35;i<38;i+=14){line(i,6,i,112,5,'#9eacb6');line(i+3,6,i+3,112,3,white)}
   box(-28,-12,48,9,4,ink);for(const i of [-39,33])circle(i,128,7,ink)
   star(16,31,12,gold,0,5)
  })
  actor('eat'+Number(busy),361,233-Math.max(0,1-a*7)*9,1.18,busy?.042:-.024)
  box(0,470,600,130,0,'#d18d56');box(0,474,600,15,4,'#ffe0a3')
  for(let j=0;j<6;j++)line(0,500+j*20,600,500+j*20,2,'#ae673f')
  at(145,471,0,()=>{
   c.beginPath();c.ellipse(0,20,118,13,0,0,tau);c.fillStyle='#b9764a';c.fill()
   c.beginPath();c.moveTo(-110,0);c.quadraticCurveTo(-94,32,0,27);c.quadraticCurveTo(94,32,110,0);c.fillStyle='#c1deda';c.fill()
   c.beginPath();c.ellipse(0,0,110,17,0,0,tau);c.fillStyle='#fffbed';c.fill()
  })
  const shift=clamp(1-a*9)*56
  for(let j=Math.min(7,31-g.hits);j>=0;j--)sprite(g.items[j+g.hits],145+sin(j+g.anim*5)*4,430-j*54-shift,190,131,sin(j*4)*.06)
  for(const b of g.bites){
   const q=(g.anim-b.t)/.16;if(q>=1)continue
   sprite(b.food,145+216*q,423-111*q-68*sin(q*Math.PI),154-109*q,106-75*q,q*.9)
  }
  for(let j=0;j<Math.floor(g.hits/8);j++)box(380,499-j*10,165,13,6,'#fffbed','#b1cdca',3)
  tag((32-g.hits)+' 份',147,549,172,ink,gold,29,55)
  if(g.hits>0)meter(318,550,242,g.hits/32,'#8dec65')
  if(g.hits>0&&g.hits%8===0&&a<.47){speedLines(a);pop('サラダ！',422,76,37,jade,300)}
 }
})
const cams=['photo','locker','egg'],locations=['相片牆','儲物櫃','座椅試蛋']
function rollCues(g){
 g.cues=Array.from({length:g.hits?4:3},()=>rand(3));g.index=0;g.show=g.t+g.cues.length*.73+.35;g.next=g.t;g.beat=-1
}
levels.push({
 title:'新劇場介紹',short:'新劇場直播',pads:locations,goal:'記住兩組鏡頭次序',hint:'先記住導播的 3 個提示。斷訊後按原次序切換鏡頭。第二輪有 4 個提示，按錯會扣分。',
 init(g){g.dur=21;rollCues(g)},
 tap(g,k){
  if(g.t<g.show)return
  if(k!==g.cues[g.index])return miss(g,'切錯鏡頭！',300,440)
  g.index++;award(g,110,160,270,'shutter')
  if(g.index===g.cues.length){
   if(g.hits===7){g.points+=Math.max(0,230-60*g.bad);return end(g,true,'直播大成功！')}
   rollCues(g)
  }
 },
 tick(g){
  g.status='已切換 '+g.hits+' / 7'
  if(g.t>=g.dur)return end(g,false,'直播時間到了')
  const b=Math.floor((g.t-g.next)/.73)
  if(b!==g.beat){g.beat=b;if(b<g.cues.length)SFX.play('cue'+g.cues[b]);else if(b===g.cues.length)SFX.play('static')}
 },
 draw(g){
  let j=g.preview?Math.floor(g.anim/.73)%3:Math.floor((g.t-g.next)/.73)
  const showing=g.t<g.show,sel=showing?g.cues[j]:g.cues[g.index-1],k=sel??-1
  scene('bg-'+(['wall','lockers','seats'][k]||'auditorium'))
  tag('● LIVE',93,49,132,pink,white,24,46)
  tag(showing?'導播提示  '+Math.min(j+1,g.cues.length)+' / '+g.cues.length:'斷訊！輪到你',421,49,286,ink,gold)
  actor('guide'+Number(showing||g.anim-g.flash<.42),438,256+sin(g.anim*4)*4,1.15,.06)
  if(k>=0){
   at(145,352,-.06,()=>{
    box(-92,-78,184,150,22,milk,colors[k],7);sprite(cams[k],0,-27,91,91,.06)
    tag(locations[k],0,38,170,colors[k],white,24,46)
   },reduced?1:1+.085*Math.sin((g.anim% .73)*15)*Math.exp(-6*(g.anim%.73)))
  }else pop('？',152,273,108,gold)
  if(!reduced&&!showing&&g.t-g.show<.26)for(let i=0;i<32;i++)box(0,rand(600),600,rand(10),0,'#ffffff78')
  box(20,488,560,90,23,'#14334ded')
  const gap=111
  g.cues.forEach((v,i)=>{
   const x=300+(i-(g.cues.length-1)/2)*gap
   let lit=showing?j===i:i<g.index
   circle(x,533,32,lit?colors[v]:'#335978',!showing&&g.index===i?gold:white,4)
   if(lit)sprite(cams[v],x,533,51);else label(i+1,x,534,26,white)
  })
 }
})

// The supplied recording has 42 playable members in this order. No lyric transcription.
const quizDeck=window.clueRows.map((row,i)=>[row[0],row[{'zh-HK':1,ja:2,en:3}[window.lang]||1],i+1,row[2]])
function pickQuestion(g){
 g.options=mix([g.qs[g.index],...mix(quizDeck.filter(row=>row!==g.qs[g.index])).slice(0,2)])
 g.selection=-1;g.chosen=false;g.start=g.t;g.labels=g.options.map(v=>v[1]);g.replayEnded=0
 memberImage(g.qs[g.index][2])
}
function studioMic(x,y,scale){
 at(x,y,.06,()=>{
  line(-168,-124,2,-116,10,ink);line(-170,-124,0,-116,4,'#768597')
  line(0,-116,0,-84,11,'#53616b')
  box(-30,-86,60,156,20,'#8d9ca6',ink,4)
  box(-26,-83,52,69,18,'#c8d3d5')
  for(let i=-70;i<-14;i+=6)line(-21,i,21,i,2,'#788997')
  line(-20,-5,19,-5,5,'#efeeec')
  for(const side of [-1,1]){
   line(-39,-15,side*39,40,4,'#dee3e4')
   line(39,-15,side*39,40,4,'#dee3e4')
  }
  line(-74,155,60,87,8,ink);line(60,87,68,25,6,ink)
  c.beginPath();c.ellipse(71,4,23,56,-.19,0,tau);c.fillStyle='#1e2029';c.fill();c.lineWidth=5;c.strokeStyle='#646977';c.stroke()
 },scale)
}
levels.push({
 title:'AKB あるある',short:'AKB あるある',pads:['A','B','C'],goal:'暱稱配對大會',hint:'依照陽香的武道館 MC，選出暱稱對應的笑點。每題 8 秒，答對過半即可過關。',
 init(g){g.qs=mix(quizDeck).slice(0,3+rand(3));g.dur=8;g.index=0;pickQuestion(g)},
 tap(g,k){
  if(g.chosen)return
  g.chosen=true;g.selection=k;g.answer=g.options.indexOf(g.qs[g.index]);g.reveal=g.t
  pads.children[g.answer]?.classList.add('answer')
  if(k===g.answer){
   award(g,0,65,119,'applause',true)
   g.points=Math.round(1000*g.hits/g.qs.length)
   const [nick,_,id]=g.qs[g.index]
   const name=Clips.has(nick)?nick:Clips.has('quiz')?'quiz':nick
   Clips.play(name,$('#replay'),muted,'replays/m'+pad(id)+'.mp3')
  }else miss(g,k<0?'時間到了！':'差一點！',300,62)
 },
 tick(g){
  if(!g.chosen)g.clock=g.dur-(g.t-g.start)
  g.status='第 '+(g.index+1)+' / '+g.qs.length+' 題'
  if(!g.chosen&&g.clock<=0)this.tap(g,-1)
  if(g.chosen&&!Clips.active()){
   if(!g.replayEnded)g.replayEnded=g.t
   if(g.t-g.reveal<1.85||g.t-g.replayEnded<.75)return
   if(++g.index>=g.qs.length){g.index--;return end(g,g.hits>g.qs.length/2,'答中 '+g.hits+' / '+g.qs.length+' 題')}
   pickQuestion(g);g.clock=8;updatePads()
  }
 },
 draw(g){
  scene('bg-booth')
  const ok=g.chosen&&g.answer===g.selection
  const [name,punchline,id,ja]=g.qs[g.index]
  if(!g.chosen){
   tag('●  REC  /  あるある',300,48,293,ink,gold,24)
   actor('mc'+Number(g.anim%3.8>3.28),348,238+sin(g.anim*4)*2,1.21,-.03)
   studioMic(114,268,1.08)
   tag(name,300,465,450,pink,white,42,76)
   tag('陽香が言ったのは…？',300,548,403,ink,white,24,52)
  }else{
   const t=g.t-g.reveal,h=218,side=298
   const bounce=reduced?1:1-.24*Math.exp(-9*t)*cos(t*21)
   at(300,h,-.047,()=>{
    const im=memberImage(id)
    box(-side/2-8,-side/2-8,side+16,side+16,18,white,ok?gold:ink,7)
    if(im.naturalWidth){
     c.save();c.beginPath();c.roundRect(-side/2,-side/2,side,side,12);c.clip()
     c.drawImage(im,-side/2,-side/2,side,side);c.restore()
    }
   },bounce)
   if(ok&&Clips.active()){
    const player=$('#replay')
    const progress=player.duration?clamp(player.currentTime/player.duration):0
    for(const side of [-1,1]){
     at(300+side*219,213,0,()=>{
      for(let i=0;i<5;i++){
       const amplitude=reduced?10:(8+Math.abs(sin(t*7+2*i))*26)*(progress>.03&&progress<.96?1:.28)
       box((i-2)*14-4,-amplitude,8,2*amplitude,4,white)
      }
     })
    }
    if(progress>0)box(70,586,460*progress,6,3,gold)
   }
   {
    if(ok)pop('あるある！',300,49,45,gold)
    tag(name,300,410,454,pink,white,32,55)
    tag(punchline,300,478,528,ok?jade:ink,white,26,54)
    if(window.lang!=='ja'&&!g.done)tag(ja,300,544,510,white,ink,23,51)
   }
  }
 }
})

function cueShot(g){
 g.dino=g.index===3
 g.openAt=g.t+.62+Math.random()*.7;g.window=[.85,.7,.55,.65][g.index];g.chosen=false;g.focus=false;g.freeze=null
 if(g.dino)SFX.play('roar')
}
function poseAt(g){
 const q=g.preview?(g.anim%2)-.88:g.t-g.openAt
 return clamp(Math.min(1+q/.095,1+(g.window-q)/.095))
}
levels.push({
 title:'坂川陽香的蟹鉗大挑戰',short:'蟹鉗大挑戰',pads:['快門'],goal:'拍中兩次雙 V',hint:'等雙手手指完全張開才按快門，每次只可拍一張。三張中有兩張成功，即可挑戰恐龍張嘴加賽。',
 init(g){g.dur=12;g.index=0;cueShot(g)},
 tap(g,k){
  if(g.chosen)return
  const lag=g.t-g.openAt,ok=k>=0&&lag>=0&&lag<=g.window,perfect=ok&&Math.abs(lag-g.window/2)<=.1
  g.chosen=true;g.reveal=g.t;g.freeze=poseAt(g);g.quality=perfect?'PERFECT':ok?'GOOD':lag<0?'太早了！':'太遲了！'
  SFX.play('shutter')
  if(ok){
   award(g,(perfect?200:100)*(g.dino?2:1),109,356,perfect?'perfect':'good',perfect)
   burst(491,356,21,'star')
  }
  else {g.bad++;SFX.play('miss')}
 },
 tick(g){
  g.status=g.dino?'恐龍加賽':'第 '+(g.index+1)+' / 3 張'
  if(!g.chosen){
   if(g.t>=g.openAt&&!g.focus){g.focus=true;SFX.play('focus')}
   if(g.t>g.openAt+g.window+.1)this.tap(g,-1)
  }else if(g.t-g.reveal>.86){
   if(g.dino||g.index===2&&g.hits<2)return end(g,g.hits>=2,g.hits>=2?'拍到了！':'下次等手指張開')
   g.index++;cueShot(g)
  }
 },
 draw(g){
  scene('bg-crab',0,0,g.dino?1.12:1)
  if(g.dino){box(0,0,600,600,0,'#42dbb63a');glitter(g.anim,22)}
  const o=g.freeze??poseAt(g),op=o===1,perfect=op&&Math.abs(g.t-g.openAt-g.window/2)<=.1
  const p=o===1?100:Math.min(75,Math.floor(o*4)*25)
  actor((g.dino?'rex':'peace')+p,300,299+(g.chosen?0:sin(g.anim*4)*4),1.68)
  let col=op?perfect?gold:'#4bffb3':white
  for(let i=0;i<4;i++)at(300,300,i*Math.PI/2,()=>{line(-258,-248,-258,-187,9,col);line(-258,-248,-197,-248,9,col)})
  tag(g.dino?'恐竜タイム！':g.chosen?'PHOTO':op?'NOW！':'READY',300,55,216,op?jade:ink,white)
  if(op)glitter(g.anim)
  if(g.chosen){if(!reduced&&g.t-g.reveal<.085)box(0,0,600,600,0,'#fff9');pop(g.quality,300,484,57,g.quality==='PERFECT'?gold:pink)}
  else for(let j=0;j<3;j++)sprite(j<g.hits?'crab':'photo',239+j*61,548,56,49)
 }
})
function setupStamp(g){
 g.center=g.t+choose([1.55,1.88,2.18]);g.chosen=false;g.called=0;g.freeze=0;g.curtain=false
}
function heartGauge(g){return g.preview?(g.anim%1.9-1.46):g.t-g.center}
levels.push({
 title:'だ〜いちゅき',short:'だ〜いちゅき',pads:['蓋印！'],goal:'蓋中 3 個心形印章',hint:'聽兩下提示音，等紅色心形落在白線上時按一次。五次機會，愈接近中心愈高分。',
 init(g){g.dur=18;g.index=0;setupStamp(g)},
 tap(g,k){
  if(g.chosen)return
  g.chosen=true;g.freeAt=g.t;g.freeze=heartGauge(g)
  g.match=k>=0&&Math.abs(g.freeze)<=.215
  if(g.match){
   award(g,Math.abs(g.freeze)<.085?200:140,120,328,'stamp',true)
   burst(466,355,17,'heart');burst(136,320,9,'heart');clip('stamp');SFX.play('smooch')
  }else miss(g,g.freeze<0?'太早了！':'太遲了！',300,482)
 },
 tick(g){
  g.status='蓋中 '+g.hits+' / 3'
  if(!g.chosen){
   let q=heartGauge(g)
   if(q>-.82&&!g.curtain){g.curtain=true;SFX.play('curtain')}
   while(g.called<2&&q>=-.88+g.called*.44){SFX.play('cue'+g.called);g.called++}
   if(q>.24)this.tap(g,-1)
  }else if(g.t-g.freeAt>1.06&&!Clips.active()){
   g.index++
   if(g.index===5)return end(g,g.hits>=3,'蓋中 '+g.hits+' / 5 次')
   setupStamp(g)
  }
 },
 draw(g){
  const q=g.chosen?g.freeze:heartGauge(g),ok=g.chosen&&g.match,align=Math.abs(q)<=.215
  scene('stamp')
  c.save();c.beginPath();c.rect(71,0,458,511);c.clip()
  actor('stamp'+Number(ok),305,264+sin(g.anim*3)*3+(ok?15:0),1.55,.025*(ok?-3:1))
  c.restore()
  const progress=clamp((q+.87)/.72)
  const edge=38+476*(1-progress)**2
  c.save();c.beginPath();c.rect(71,0,458,514);c.clip()
  const curtain=c.createLinearGradient(71,0,529,0)
  for(let j=0;j<=20;j++)curtain.addColorStop(j/20,j%2?'#c82945':'#f84e5c')
  c.beginPath();c.moveTo(71,-10);c.lineTo(529,-10);c.lineTo(529,edge);c.lineTo(300,edge+68);c.lineTo(71,edge);c.closePath();c.fillStyle=curtain;c.fill()
  line(71,edge,300,edge+68,5,'#aa2337');line(300,edge+68,529,edge,5,'#aa2337')
  if(progress<.46)sprite('heart',300,edge-117,94)
  c.restore()
  const y=305+q*308
  box(531,237,67,136,10,'#6acedc')
  box(530,300,70,10,3,white)
  sprite('heart',564,clamp(y,28,500),59)
  for(let i=0;i<5;i++)sprite(i<g.hits?'heart':'photo',152+i*73,557,61)
  if(ok){speedLines(g.anim-g.flash);pop('だ〜いちゅき！',300,466,52,'#f25352')}
  else if(!g.chosen&&align)pop('今！',300,458,52,pink)
  else if(!g.chosen&&progress>.54)tag(q<-.36?'だ〜':q<-.215?'い…':'ちゅき！',300,455,152,ink,milk,31,54)
 }
})
const beatTime=[0,1,2,3,5,6,6.75,7.5,9,10,10.75,11.5,13,13.75,14.5,15.25]
levels.push({
 title:'れみひゅー 二人三足',short:'二人三足',pads:['外腳','綁腳'],goal:'合拍跑出 12 步',hint:'橙、藍標記移到左方白圈時，按相同顏色。留意中途的休拍與加速。16 拍中踏中 12 拍即可抵達終點。',
 init(g){g.notes=beatTime.map((v,i)=>({t:1.65+v*.61,k:i%2}));g.dur=g.notes.at(-1).t+.54;g.pre=0;g.stride=0},
 tap(g,k){
  let n=g.notes.find(n=>!n.judged)
  if(!n||g.done)return
  const d=g.t-n.t
  if(d<-.19){if(g.t-(g.premature??-1)>.23){miss(g,'稍等！',300,158);g.premature=g.t;g.points=Math.max(0,g.points-25)}return}
  n.judged=true;n.hit=n.k===k&&Math.abs(d)<=.19
  if(!n.hit)return miss(g,k<0?'慢了！':'另一隻腳！',300,158)
  g.stride=1-n.k
  const perfect=Math.abs(d)<.088
  award(g,perfect?63:48,300,514,'step')
  feedback(g,perfect?'PERFECT':'GOOD',300,105,perfect?gold:jade)
 },
 tick(g){
  if(g.pre<2&&g.t>=.43+g.pre*.61){g.pre++;SFX.play('tick')}
  for(const n of g.notes)if(!n.played&&g.t>=n.t){n.played=true;SFX.play(n.k?'cue2':'cue0')}
  if(g.notes.some(n=>!n.judged&&g.t>n.t+.19))this.tap(g,-1)
  g.status=Math.min(12,g.hits)+' / 12 步'
  if(g.t>=g.dur)end(g,g.hits>=12,g.hits>=12?'一起衝線！':'還差 '+(12-g.hits)+' 步')
 },
 draw(g){
  scene('field')
  let t=g.preview?(g.anim%2.44)+1.1:g.t
  let p=g.preview?Math.floor(t/.61)%2:g.stride,scale=.73+.21*clamp(g.hits/12)
  let y=153+g.hits*1.5-clamp(1-(g.anim-g.flash)*6)*13
  let x=99*scale
  for(let i=0;i<2;i++)actor((i?'runR':'runH')+p,300+(2*i-1)*x,y,scale)
  const tie=y+(348-p*45)*scale
  line(300-x+58*scale,tie,300+x-58*scale,tie,12,pink);star(300,tie,12,'#ff91a3',0,5)
  if(g.hits>=12){line(0,390,226,406,18,pink);line(372,412,600,385,18,pink);pop('GOAL！',300,353,48,gold)}
  box(24,20,552,58,28,'#102e47d9')
  circle(87,49,30,ink,white,5)
  for(let n of g.notes){
    const nx=87+(n.t-t)*224
    if(n.judged||nx<34||nx>559)continue
    circle(nx,49,24,n.k?'#1773de':'#ed6113',white)
    label(n.k?'綁':'外',nx,50,22,white)
  }
  if(g.preview||g.t<1.4){tag('坂川陽香',147,538,183,'#e75b10',white);tag('徳永羚海',453,538,183,'#156bcc',white)}
 }
})
const jokes=[
 ['蟹鉗要多少隻腳？','當然是 48 隻！'],['福井的恐龍…','也有握手券！'],['兩人三足的下一步…','是三人兩足！'],['我的沙律…','只有漢堡包！'],['今天的電台嘉賓…','是收音機！']
]
function airNext(g){g.cycle=g.t;g.target=1.16+Math.random()*.9;g.index++;g.chosen=false;g.warn=0}
function airTime(g){return g.preview?((g.anim%(g.target+.3))/g.target):(g.chosen?g.freeze:Math.max(0,(g.t-g.cycle-.28)/(g.target-.28)))}
levels.push({
 title:'AKB48れみひゅーレディオ!!',short:'電台吐槽',pads:['吐槽！'],goal:'把握 3 次吐槽時機',hint:'等羚海說完笑話，指針進入黃色範圍才出手。五次機會，每次只能按一下。對白為遊戲原創。',
 init(g){g.index=-1;g.dur=18;g.lines=mix(jokes);airNext(g)},
 tap(g,k){
  if(g.chosen)return
  let q=airTime(g);g.freeze=q;g.chosen=true;g.freeAt=g.t;g.match=k>=0&&q>=.86&&q<=1.12
  if(g.match){
   award(g,Math.abs(q-.99)<.055?200:140,323,302,'slap',true)
   clip('air')
  }else miss(g,q<.86?'還未說完！':'太遲了！',300,400)
 },
 tick(g){
  if(g.chosen&&Clips.active())g.lastSound=g.t
  g.status=g.hits+' / 3 次吐槽'
  if(!g.chosen){
   const q=airTime(g)
   if(q>g.warn*.16&&g.warn<6){SFX.play('talk');g.warn++}
   if(q>1.12)this.tap(g,-1)
  }else if(g.t-g.freeAt>1.63&&!Clips.active()&&g.t-(g.lastSound??-1)>.48){
   if(g.index===4)return end(g,g.hits>=3,'成功吐槽 '+g.hits+' 次')
   airNext(g)
  }
 },
 draw(g){
  scene('onair')
  tag('● ON AIR',300,54,194,'#c3263f',white,29,58)
  const q=airTime(g),hit=g.chosen&&g.match,up=hit?44+26*sin(clamp((g.t-g.freeAt)*2)*Math.PI):0
  let blink=Number(sin(g.anim*22)>0)
  if(!hit){tag(g.lines[g.index][Number(q>.69)],348,130,438,white,ink,26,51);line(448,149,461,168,10,white)}
  actor('airR'+(hit?1:blink*2),447,293+sin(g.anim*5)*3,1.04,-.09)
  actor('airH'+(hit?1:0),152,296-up,1.04,hit?.13:.07)
  box(0,450,600,175,0,'#a35a43');box(0,450,600,20,2,'#e5a268')
  for(const x of [215,385]){
   line(x,469,x,395,10,ink);box(x-36,461,72,13,5,ink);sprite('mic',x,391,82,82,x<300?-1.52:.23)
  }
  if(hit){
   speedLines(g.anim-g.flash,260,267)
   const turn=clamp((g.t-g.freeAt)*6)
   c.save();c.globalAlpha=reduced?1:clamp(turn*2)*clamp((Math.max(1.63,(g.lastSound??-1)-g.freeAt+.48)-(g.t-g.freeAt))/.29)
   at(300,70,-.035,()=>{box(-281,-49,562,98,18,white,pink,8);pop('おかしいだろー！',0,0,54,'#fb493a',532)},.85+.15*turn)
   c.restore()
   for(let j=-2;j<3;j++)at(313,289,.53*j,()=>line(31,0,55,0,7,gold))
  }
  box(35,505,530,58,28,ink,white,4)
  box(52,522,496*clamp(q/1.27),24,12,'#1cc6b0')
  box(52+496*.86/1.27,514,496*.26/1.27,40,9,gold)
  box(47+496*clamp(q/1.27),499,12,68,6,white,ink,2)
 }
})

// Draw the trunk and each growing bough from their junctions, with the root flare on the meadow.
const woodProfiles=[
 ['#6c4228','M-108 5Q-48 -1 -40 -32Q-23 -117 -65 -170Q-22 -157 -11 -130Q-2 -193 -38 -260Q11 -217 14 -175Q38 -200 47 -244Q65 -196 35 -147Q10 -82 38 -32Q52 -5 114 7Q58 7 21 0L30 16L-5 3L-75 12L-55 3Z'],
 ['#b56e3d','M-89 4Q-44 -3 -36 -30Q-23 -105 -41 -146Q-25 -142 -8 -114Q4 -170 -24 -237Q5 -210 12 -160Q38 -188 49 -222Q49 -193 30 -154Q4 -92 33 -28Q42 -10 78 1L20 -7L22 7L-7 -3L-57 8L-36 -4Z'],
 ['#d8944e','M-61 -1Q-20 -10 -31 -92Q-7 -47 -20 -19L-7 -31Q-14 -8 -61 -1ZM-19 -140Q8 -135 -9 -199Q20 -177 1 -95Z'],
 ['#864628','M0 -6Q19 -30 10 -99Q32 -25 17 -24L29 -22L14 -14L18 3ZM-29 -76Q-22 -23 -37 -18Q-31 -34 -29 -76ZM73 4L22 -4L3 -18L10 -28Q26 -8 73 4Z']
].map(([col,path])=>[col,new Path2D(path)])
const leaves=[
 ['#195d46','M-94 -2C-105 -21 -93 -37 -75 -39Q-73 -65 -36 -61Q-7 -82 17 -60C44 -69 84 -49 77 -27Q110 -15 92 11Q98 29 66 33Q50 55 23 47Q3 65 -29 46Q-56 58 -71 37Q-103 33 -94 -2Z'],
 ['#328147','M-93 3Q-104 -30 -74 -38Q-69 -66 -36 -59Q-10 -80 15 -59C45 -68 79 -50 75 -24Q102 -17 91 3Q61 -3 60 11Q51 31 18 22Q-5 43 -24 28C-54 39 -57 5 -68 12Q-88 21 -93 3Z'],
 ['#6fba49','M-94 -8Q-98 -32 -73 -37Q-68 -61 -38 -58Q-12 -78 17 -57Q58 -66 65 -34Q79 -8 42 -9Q20 11 -6 2Q-37 18 -59 -3Q-83 8 -94 -8Z'],
 ['#a6d855','M-82 -27Q-54 -66 -34 -54Q-12 -72 18 -56Q47 -51 35 -38Q3 -43 -3 -26Q-35 -36 -50 -20Q-65 -12 -82 -27Z'],
 ['#c7e975','M-67 -32Q-44 -60 -20 -53Q-42 -46 -42 -37ZM-14 -52Q3 -64 17 -52Q-5 -53 -9 -44Z'],
 ['#87cb52','M13 6Q27 -5 40 2Q27 8 13 6ZM-63 -3Q-41 -14 -48 4ZM-21 9Q-19 0 -9 -1Q-9 6 -21 9Z']
].map(([col,path])=>[col,new Path2D(path)])
function leafMass(x,y,size,angle=0,reverse=1){
 if(size<.035)return
 at(x,y,angle,()=>{for(const [colour,path] of leaves){c.fillStyle=colour;c.fill(path)}},size*reverse,size)
}
function drawTree(g){
 const t=g.anim,p=g.preview?.69:g.size,f=g.done&&g.ok?clamp(g.after*1.5):0
 const h=58+297*p,w=4+32*p
 const beat=reduced?0:Math.sin(Math.PI*clamp((t-(g.pulse??-1))*4))
 c.beginPath();c.ellipse(300,488,44+p*96,11+5*p,0,0,tau);c.fillStyle='#44532552';c.fill()
 at(300,478,0,()=>{
  const a=clamp((p-.04)*2),arm=(x,y,side,size)=>{
    if(size<.01)return
    const v=y+95*size
    for(const [col,d] of [['#744129',16],['#b9703c',12],['#d69251',4]]){
     c.beginPath()
     c.moveTo(side*5,v+d*size)
     c.quadraticCurveTo(x*.48,y+18*size+d*size,x,y)
     c.quadraticCurveTo(x*.44,y+39*size+2*d*size,side*4,v+2*d*size)
     c.fillStyle=col;c.fill()
    }
  }
  const sway=reduced?0:.014*sin(t*2.2)*p
  at(0,0,sway,()=>{
   // Fill the gaps behind the branches with darker, more distant foliage.
   if(a>.01){
    c.beginPath();c.ellipse(0,-h*.86,233*a,108*a,0,0,tau)
    c.fillStyle='#226b40';c.fill()
   }
   const clusters=[]
   for(let j=0;j<6;j++){
    const k=clamp((p-.08-.075*j)*2.15),side=j%2?-1:1
    const x=side*(j>3?85:j>1?146:201)*k
    const y=-h*(.52+.06*j)-40*k
    arm(x,y,side,k)
    clusters.push([x,y-10*k,k*(.85+j*.035),side*(.18-j*.045),side])
   }
   at(0,0,0,()=>{for(const [col,part] of woodProfiles){c.fillStyle=col;c.fill(part)}},w/35,h/254)
   if(p<.23)for(const d of [-1,1])at(2,-h*.76,-.36*d,()=>{
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(17*d,-28,45*d,-10);c.quadraticCurveTo(23*d,15,0,0);c.fillStyle='#489640';c.fill()
    line(0,0,32*d,-10,2,'#addd62')
   })
   for(let [x,y,z,angle,side] of clusters)leafMass(x,y,z,angle+(reduced?0:.023*sin(t*3+side)),side)
   leafMass(-59*a,-h*.81,1.1*a,-.08)
   leafMass(65*a,-h*.83,.99*a,.12,-1)
   leafMass(2,-h+3,1.26*clamp((p-.09)*2)+beat*.055,.025)
   if(f)for(let j=0;j<48;j++){
    const theta=j*2.4,r=Math.sqrt(j/48),X=237*r*cos(theta),Y=-h*.83-19+112*r*sin(theta)+Math.abs(X)*.155
    const sz=clamp(2*f-j%7/7)*(22+13*(.5+.5*sin(j*1.7)))
    if(sz>.01)sprite('flower',X,Y,sz,sz,j*.3+.1*sin(t))
   }
  })
 })
}
function nourish(g,x,y,k,scale,alpha){
 c.save();c.globalAlpha=alpha
 if(k===2){
  const start=x+162*scale,top=y+224*scale
  for(const [width,color] of [[10,'#167fa3'],[7,'#53d8f5'],[2,'#efffff']]){
   c.beginPath();c.moveTo(start,top)
   c.quadraticCurveTo(start+30,top+7,280,482)
   c.lineWidth=width;c.strokeStyle=color;c.stroke()
  }
  c.beginPath();c.ellipse(280,482,22+6*sin(g.anim*23),5,0,0,tau);c.strokeStyle='#bfffff';c.lineWidth=3;c.stroke()
 }else{
  const sx=x-147*scale,sy=y+203*scale
  c.beginPath();c.moveTo(sx-3,sy);c.quadraticCurveTo(sx-34,sy+20,321,477)
  c.lineTo(335,477);c.quadraticCurveTo(sx-28,sy+16,sx+4,sy+2)
  c.closePath();c.fillStyle='#ab713f';c.fill()
  c.beginPath();c.moveTo(305,485);c.quadraticCurveTo(333,461-3*sin(g.anim*12),371,485);c.fillStyle='#905433';c.fill()
 }
 c.restore()
}
levels.push({
 title:'意思の大木',short:'意思の大木',pads:['紅色','綠色','藍色'],goal:'令大樹開花！',hint:'12 秒內連按紅、綠、藍三鍵（A、S、D）。每集齊三色一次便額外生長，集齊 6 組並長至 60 m 即可過關。',
 init(g){g.dur=12;g.count=[0,0,0];g.times=[-5,-5,-5];g.growth=g.sets=g.size=0},
 tap(g,k){
  g.times[k]=g.anim;g.count[k]++
  const sets=Math.min(...g.count),bonus=sets>g.sets
  g.sets=sets;g.growth=g.hits+1+g.sets*3
  award(g,0,300,452,['sun','seed','water'][k])
  g.points=Math.min(1000,g.growth*8+sets*8)
  if(bonus){g.pulse=g.anim;SFX.play(sets%3===0?'levelup':'good')}
  if(bonus&&sets%3===0)feedback(g,'× '+sets+' SET！',300,105,gold)
 },
 tick(g,dt){
  g.size+=(clamp(g.growth/83)-g.size)*clamp(12*(dt||.016))
  g.status=g.growth+' m  ・  '+g.sets+' 組'+(g.sets>=6?' ✓':'')
  if(g.t>=g.dur){
   const ok=g.growth>=60&&g.sets>=6
   if(ok){SFX.play('transform');burst(80,78,18,'flower');burst(520,78,18,'flower');g.size=Math.max(.93,g.size)}
   end(g,ok,g.growth+' m ・ '+g.sets+' 組三色',3.3)
  }
 },
 draw(g){
  const t=g.anim;scene('bg-meadow')
  const finale=g.ok&&g.done&&g.after>.68
  if(!reduced&&g.anim-g.times[0]<.28)box(0,0,600,600,0,'#ffef772f')
  drawTree(g)
  for(const [key,s,k] of [['H',-1,2],['R',1,1]]){
   const age=t-g.times[k],pour=age<.42
   const pose=finale?2:Number(!g.done&&(pour||g.preview&&sin(t*3+s)>-.2))
   const x=300+s*(finale?175:180),y=finale?264:277,scale=finale?.72:.68
   actor('bloom'+key+pose,x,y,scale)
   if(pose===1)nourish(g,x,y,k,scale,g.preview?1:clamp((.42-age)*10))
  }
  if(!g.done){
   tag((g.preview?57:g.growth)+' m',89,51,144,ink,gold,28,53)
   for(let j=0;j<3;j++){
    const beat=1+(reduced?0:.14*clamp(1-(t-g.times[j])*6))
    at(325+102*j,51,0,()=>tag(g.count[j],0,0,84,colors[j],white,26,48),beat)
   }
   meter(124,549,352,g.preview?.8:g.growth/60,'#74e196')
  }else{
   glitter(t,32)
   if(g.after<1.2||!g.ok)pop(g.ok?'満開！':'もう少し！',300,148,67,pink)
   else {
    speedLines(g.after-1.23)
    for(let j=0;j<5;j++){
     const v=clamp((g.after-1.2-j*.15)*6)
     if(v>0)at(300,471-j*98+76*(1-v),0,()=>pop('意思之大木'[4-j],0,0,88,j%2?gold:pink),v)
    }
   }
  }
 }
})
