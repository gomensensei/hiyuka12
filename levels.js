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
const towerRounds=[{goal:10,time:14,bonus:60},{goal:20,time:20,bonus:90},{goal:30,time:24,bonus:130}]
function newTower(g){
 const {goal,time}=towerRounds[g.round]
 g.stack=Array.from({length:7},(_,i)=>!g.round&&i<3?i:rand(3))
 g.goal=goal;g.dur=time;g.roundHits=0;g.t=0;g.alertAt=0;g.pauseUntil=0
 g.checkpoint={round:g.round,hits:g.hits,points:g.points}
 g.status='0 / '+goal+' 層'
}
levels.push({
 title:'かに、恐竜、ひゆか',short:'福井三寶',pads:['かに','恐竜','ひゆか'],goal:'三輪挑戰 10 → 20 → 30 層',hint:'看最底層，按相同顏色。三輪各打飛 10、20、30 層。按錯整座塔就會倒下，重試時由本輪開始。',
 init(g){g.round=0;g.flying=[];newTower(g)},
 resumeRound:newTower,
 tap(g,k){
  if(g.pauseUntil)return
  if(k!==g.stack[0]){miss(g,'倒下了！',300,330);SFX.play('crash');return end(g,false,'看清最底層再出手',1.18)}
  g.flying.push({k,t:g.anim,side:g.hits%2?1:-1})
  g.stack.shift();g.stack.push(rand(3))
  g.roundHits++;award(g,12,425,468,'thump')
  SFX.voice(['kani','kyoryu','hiyuka'][k])
  SFX.play('knock')
  g.status=g.roundHits+' / '+g.goal+' 層'
  if(g.roundHits===g.goal){
   g.points+=Math.round(towerRounds[g.round].bonus*clamp((g.dur-g.t)/(g.dur-.31*g.goal)))
   if(g.round===2)return end(g,true,'三輪完成！共 60 層')
   SFX.play('levelup');g.pauseUntil=g.anim+1.12;g.clock=g.dur-g.t
   burst(96,119,12,'star',gold)
  }else if(g.roundHits%5===0){feedback(g,g.roundHits+' HIT！',103,156,gold);SFX.play('good')}
 },
 tick(g){
  if(g.pauseUntil){
   if(g.anim>=g.pauseUntil){g.round++;newTower(g);delete g.clock;SFX.play('focus')}
   return
  }
  if(g.t>=g.dur)end(g,false,'時間到了')
 },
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
  tag('R '+(g.round+1)+' / 3',90,64,136,ink,white,26,47)
  tag(g.roundHits+' / '+g.goal,508,64,150,ink,gold,29,53)
  if(g.pauseUntil){
   tag('ROUND '+(g.round+1)+'  CLEAR!',300,260,418,ink,gold,36,72)
   tag('NEXT  × '+towerRounds[g.round+1].goal,300,340,258,pink,white,34,58)
  }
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
 for(let i=0;i<10;i++){
  // Include the three signature ingredients every round and rotate the garnish.
  snacks.push('salad',...mix(dishes.filter((_,k)=>k!==7-i%5)))
 }
 return snacks
}
levels.push({
 title:'サラダ坂川',short:'サラダ坂川',pads:['大口吃！'],goal:'吃完 80 口沙律',hint:'連按「大口吃」或空白鍵，吃掉整座沙律山。雞胸、番茄、生菜，愈快吃完分數愈高！',
 init(g){g.dur=24;g.items=saladStack();g.bites=[]},
 tap(g){
  const x=g.hits;g.bites.push({food:g.items[x],t:g.anim})
  award(g,8,239,383,['lettuce','radish','cucumber','salad'].includes(g.items[x])?'crunch':'bite')
  if((x+1)%8===0){burst(238,332,13,'star','#d9f376');SFX.play('combo')}
  if(g.hits===g.items.length){g.points+=Math.round(360*clamp((g.dur-g.t)/(g.dur-12)));end(g,true,'完食！')}
 },
 tick(g){g.status='剩下 '+(g.items.length-g.hits)+' 份';if(g.t>=g.dur)end(g,false,'還有 '+(g.items.length-g.hits)+' 份！')},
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
  tag((Math.min(10,1+Math.floor(g.hits/8)))+' / 10',103,46,144,ink,white,25,48)
  const shift=clamp(1-a*9)*56
  for(let j=Math.min(7,g.items.length-1-g.hits);j>=0;j--)sprite(g.items[j+g.hits],145+sin(j+g.anim*5)*4,430-j*54-shift,190,131,sin(j*4)*.06)
  for(const b of g.bites){
   const q=(g.anim-b.t)/.16;if(q>=1)continue
   sprite(b.food,145+216*q,423-111*q-68*sin(q*Math.PI),154-109*q,106-75*q,q*.9)
  }
  for(let j=0;j<Math.floor(g.hits/8);j++)box(380,509-j*6,165,13,6,'#fffbed','#b1cdca',3)
  tag((g.items.length-g.hits)+' 份',147,549,172,ink,gold,29,55)
  if(g.hits>0)meter(318,550,242,g.hits/g.items.length,'#8dec65')
  if(g.hits>0&&g.hits%8===0&&a<.47){speedLines(a);pop('サラダ！',422,76,37,jade,300)}
 }
})
const cams=['photo','locker','egg'],locations=['相片牆','儲物櫃','座椅試蛋']
const shotIntervals=[.73,.61,.49,.39]
function rollCues(g){
 const count=g.round+3
 g.cues=[]
 for(let i=0;i<count;i++){
  const last=g.cues[i-1]
  // Keep repeat cues, but avoid an entire run on the same camera.
  g.cues.push(i>=2&&last===g.cues[i-2]?(last+1+rand(2))%3:rand(3))
 }
 g.interval=shotIntervals[g.round];g.next=g.t+(g.round ? .75 : 0)
 g.index=0;g.show=g.next+count*g.interval+.32;g.beat=-1
}
levels.push({
 title:'新劇場介紹',short:'新劇場直播',pads:locations,goal:'記住四輪鏡頭次序',hint:'記住導播提示，斷訊後依序切換。四輪分別有 3、4、5、6 個鏡頭，提示愈來愈快。按錯會扣分。',
 init(g){g.round=0;g.dur=34;rollCues(g)},
 tap(g,k){
  if(g.t<g.show)return
  if(k!==g.cues[g.index])return miss(g,'切錯鏡頭！',300,440)
  g.index++;award(g,44,160,270,'shutter')
  if(g.index===g.cues.length){
   if(g.round===3){g.points+=Math.max(0,208-52*g.bad);return end(g,true,'直播大成功！')}
   g.round++;SFX.play('levelup')
   rollCues(g)
  }
 },
 tick(g){
  g.status='已切換 '+g.hits+' / 18'
  if(g.t>=g.dur)return end(g,false,'直播時間到了')
  if(g.t<g.next)return
  const b=g.t>=g.show?g.cues.length:Math.min(g.cues.length-1,Math.floor((g.t-g.next)/g.interval))
  if(b!==g.beat){g.beat=b;if(b<g.cues.length)SFX.play('cue'+g.cues[b]);else if(b===g.cues.length)SFX.play('static')}
 },
 draw(g){
  let j=g.preview?Math.floor(g.anim/g.interval)%3:Math.floor((g.t-g.next)/g.interval)
  const showing=g.t<g.show
  if(showing)j=Math.min(j,g.cues.length-1)
  const sel=showing?g.cues[j]:g.cues[g.index-1],k=sel??-1
  scene('bg-'+(['wall','lockers','seats'][k]||'auditorium'))
  tag('● LIVE',93,49,132,pink,white,24,46)
  tag('R '+(g.round+1)+'/4',213,49,94,ink,white,21,43)
  tag(j<0?'預備…':showing?'導播提示  '+Math.min(j+1,g.cues.length)+' / '+g.cues.length:'斷訊！輪到你',421,49,286,ink,gold)
  actor('guide'+Number(showing||g.anim-g.flash<.42),438,256+sin(g.anim*4)*4,1.15,.06)
  if(j<0){tag('ROUND '+(g.round+1),162,319,246,ink,gold,35,64);pop('SPEED UP!',162,388,34,pink,253)}
  else if(k>=0){
   at(145,352,-.06,()=>{
    box(-92,-78,184,150,22,milk,colors[k],7);sprite(cams[k],0,-27,91,91,.06)
    tag(locations[k],0,38,170,colors[k],white,24,46)
   },reduced?1:1+.1*sin(Math.PI*clamp((g.t-g.next-j*g.interval)/.24)))
  }else pop('？',152,273,108,gold)
  if(!reduced&&!showing&&g.t-g.show<.26)for(let i=0;i<32;i++)box(0,rand(600),600,rand(10),0,'#ffffff78')
  box(20,488,560,90,23,'#14334ded')
  const gap=Math.min(111,541/g.cues.length)
  g.cues.forEach((v,i)=>{
   const x=300+(i-(g.cues.length-1)/2)*gap
   let lit=showing?j===i:i<g.index
   circle(x,533,32,lit?colors[v]:'#335978',!showing&&g.index===i?gold:white,4)
   if(lit)sprite(cams[v],x,533,51);else label(i+1,x,534,26,white)
  })
 }
})

// Keep each answer in the language of the supplied performance, including on translated menus.
const quizDeck=window.clueRows.map(([nick,,line],i)=>[nick,line,i+1])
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
 title:'AKB あるある',short:'AKB あるある',pads:['A','B','C'],goal:'暱稱配對大會',hint:'看暱稱，選出陽香寫的下一句。選項保留影片的日文原句，每題 8 秒，答對過半即可過關。',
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
  const [name,punchline,id]=g.qs[g.index]
  if(!g.chosen){
   tag('●  REC  /  あるある',300,48,293,ink,gold,24)
   actor('mc'+Number(g.anim%3.8>3.28),348,238+sin(g.anim*4)*2,1.21,-.03)
   studioMic(114,268,1.08)
   tag(name,300,465,450,pink,white,42,76)
   tag('♪  ＿＿＿＿＿＿  ？',300,548,403,ink,white,26,52)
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
    tag(name,300,391,376,pink,white,30,49)
    const parts=punchline.split('　')
    box(21,424,558,parts.length>1?97:75,21,ok?'#00696d':ink,white,3)
    parts.forEach((text,i)=>label(text,300,parts.length>1?452+i*42:462,30,white,534))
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
 // The curtain, cue intervals, travelling heart and judgement use one scaled beat.
 g.rate=g.rates[g.index]
 g.dur=.32+1.375/g.rate;g.clock=g.dur;g.center=g.t+g.dur-.215/g.rate
 g.chosen=false;g.called=0;g.freeze=0;g.curtain=false
}
function heartGauge(g){return g.preview?(g.anim%1.9-1.46):(g.t-g.center)*g.rate}
levels.push({
 title:'だ〜いちゅき',short:'だ〜いちゅき',pads:['蓋印！'],goal:'蓋中 3 個心形印章',hint:'每次揭幕快慢不同。跟着兩下提示音，在第三拍心形到達白線時蓋印。五次中蓋中三次過關。',
 init(g){g.rates=[1,...mix([.67,1.32,.86,1.52])];g.index=0;setupStamp(g)},
 tap(g,k){
  if(g.chosen)return
  g.chosen=true;g.freeAt=g.t;g.freeze=heartGauge(g)
  g.match=k>=0&&Math.abs(g.freeze)<=.215
  if(g.match){
   award(g,Math.abs(g.freeze)<.085?200:140,120,328,'stamp',true)
   burst(466,355,17,'heart');burst(136,320,9,'heart');if(!clip('stamp'))SFX.play('smooch')
  }else miss(g,g.freeze<0?'太早了！':'太遲了！',300,482)
 },
 tick(g){
  g.status='蓋中 '+g.hits+' / 3'
  if(!g.chosen)g.clock=Math.max(0,g.center-g.t+.215/g.rate)
  if(!g.chosen){
   let q=heartGauge(g)
   if(q>-.82&&!g.curtain){g.curtain=true;SFX.play('curtain')}
   while(g.called<2&&q>=-.88+g.called*.44){SFX.play('cue'+g.called);g.called++}
   if(q>.215)this.tap(g,-1)
  }else if(g.t-g.freeAt>(g.match?1.55:1.06)&&!Clips.active()){
   if(g.index===4)return end(g,g.hits>=3,'蓋中 '+g.hits+' / 5 次')
   g.index++;setupStamp(g)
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
  tag((g.index+1)+'/5',40,51,72,ink,white,22,40)
  tag('×'+g.rate.toFixed(2),544,51,107,ink,gold,21,40)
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
// Phrases start on the downbeat. Pick one of two patterns in each bar after the count-in.
function raceScore(){
 const bars=[[0,1,2,3],choose([[0,.625,2,2.625],[0,1.5,2.125,3.375]]),
             choose([[0,1.375,2,2.625],[0,.625,1.25,3]]),
             choose([[0,1,2.25,2.875],[0,1.5,2.125,2.75]])]
 return bars.flatMap((bar,j)=>bar.map((beat,k)=>({t:1.65+(beat+j*4)*.64,k:k%2})))
}
// Rehearse the opening four beats on a loop without judging any of the live notes.
function raceDemoTime(g){return g.notes[0].t-.32+g.anim%2.56}
function finishTape(g){
 // Keep the tape intact right through the last input, even with 12 perfect early steps.
 const crossed=g.done&&g.ok
 const split=crossed?(reduced?1:clamp(g.after/.31)):0
 const dip=11+26*split
 for(const side of [-1,1]){
  at(300+side*300,390,side*split*.19,()=>{
   const len=302-split*160
   for(const [offset,col,w] of [[0,'#ad2843',21],[0,'#ff4059',16],[-6,'#ffb0ab',3]]){
    c.beginPath();c.moveTo(0,offset);c.quadraticCurveTo(-side*len*.48,dip*.26+offset,-side*len,dip+offset)
    c.strokeStyle=col;c.lineWidth=w;c.lineCap='butt';c.stroke()
   }
   for(let i=20;i<len-6;i+=27)line(-side*i-2,dip*(i/len)**1.5-4,-side*i+2,dip*(i/len)**1.5+5,4,'#fff7de')
  })
 }
 if(crossed)pop('GOAL！',300,345,54,gold)
}
levels.push({
 title:'れみひゅー 二人三足',short:'二人三足',pads:['外腳','綁腳'],goal:'合拍跑出 12 步',hint:'標記進入白圈時，按相同顏色的鍵。留意休拍和連拍，16 拍中踏中 12 拍即可衝線。',
 tryHint:'對準白圈，試按亮起的鍵。16 拍中踏中 12 拍即可過關。',
 init(g){g.notes=raceScore();g.dur=g.notes.at(-1).t+.54;g.pre=0;g.stride=0},
 tryPad(g,k){
  g.demo={k,at:g.anim,hit:g.notes.slice(0,4).some(n=>n.k===k&&Math.abs(n.t-raceDemoTime(g))<=.19)}
  SFX.play(k?'cue2':'cue0')
 },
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
  if(g.pre<2&&g.t>=.37+g.pre*.64){g.pre++;SFX.play('tick')}
  for(const n of g.notes)if(!n.played&&g.t>=n.t){n.played=true;SFX.play(n.k?'cue2':'cue0')}
  if(g.notes.some(n=>!n.judged&&g.t>n.t+.19))this.tap(g,-1)
  g.status=g.hits+' / 16 步'
  if(g.t>=g.dur)end(g,g.hits>=12,g.hits>=12?'一起衝線！':'還差 '+(12-g.hits)+' 步')
 },
 draw(g){
  scene('field')
  const t=g.preview?raceDemoTime(g):g.t
  const demo=g.preview&&g.demo&&g.anim-g.demo.at<.32?g.demo:null
  const p=demo?1-demo.k:g.preview?Math.floor((g.anim+.32)/.64)%2:g.stride,scale=.73+.21*clamp(g.hits/12)
  const y=153+g.hits*1.5-clamp(1-(g.anim-(demo?demo.at:g.flash))*6)*13
  let x=99*scale
  for(let i=0;i<2;i++)actor((i?'runR':'runH')+p,300+(2*i-1)*x,y,scale)
  const tie=y+(348-p*45)*scale
  line(300-x+58*scale,tie,300+x-58*scale,tie,12,pink);star(300,tie,12,'#ff91a3',0,5)
  finishTape(g)
  if(!g.preview&&g.t>=1.4)meter(159,559,282,g.notes.filter(n=>n.judged).length/16,gold)
  box(24,20,552,58,28,'#102e47d9')
  circle(87,49,30,ink,white,5)
  for(const [i,n] of g.notes.entries()){
    const beat=g.preview?g.notes[0].t+i*.64:n.t
    const nx=87+(beat-t)*224
    if(n.judged||nx<34||nx>559)continue
    circle(nx,49,24,n.k?'#1773de':'#ed6113',white)
    label(n.k?'綁':'外',nx,50,22,white)
  }
  if(g.preview){
   const next=Math.floor((g.anim%2.56)/.64)
   const cue=g.notes[next]
   for(let i=0;i<2;i++)pads.children[i].classList.toggle('cue',i===cue.k&&Math.abs(t-cue.t)<=.19)
   if(demo)pop(demo.hit?'GOOD':this.pads[demo.k],300,110,34,demo.hit?gold:demo.k?'#2286ff':'#ff8423')
  }
  if(g.preview||g.t<1.4){tag('坂川陽香',147,538,183,'#e75b10',white);tag('徳永羚海',453,538,183,'#156bcc',white)}
 }
})
const jokes=[
 ['蟹鉗要多少隻腳？','當然是 48 隻！'],['福井的恐龍…','也有握手券！'],['兩人三足的下一步…','是三人兩足！'],['我的沙律…','只有漢堡包！'],['今天的電台嘉賓…','是收音機！']
]
function airNext(g){
 g.cycle=g.t;g.index++;g.chosen=false;g.warn=0;g.bounces=0
 const [speed,...fake]=g.takes[g.index]
 g.speed=speed;g.fake=fake
 g.target=.28+fake.reduce((sum,t)=>sum+t,0)+speed
 g.dur=g.target+.12*speed/(fake.length ? .76 : 1);g.clock=g.dur
}
// Spring back before the gold zone. Only the last pass can score.
// The graph is shared by the slider, anticipation pose, sound and hit test.
function airMotion(g){
 let elapsed=(g.preview?g.anim%(g.target+.16):g.t-g.cycle)-.28
 for(const [i,length] of g.fake.entries()){
  if(elapsed<length){
   const u=clamp(elapsed/length),start=i ? .24 : 0
   if(u<.66)return {q:start+(.785-start)*sin(u/.66*Math.PI/2),backs:i}
   return {q:.24+.545*cos((u-.66)/.34*Math.PI/2)**2,backs:i+1,pull:true}
  }
  elapsed-=length
 }
 const u=Math.max(0,elapsed/g.speed),start=g.fake.length ? .24 : 0
 return {q:start+(1-start)*u,backs:g.fake.length}
}
function airTime(g){return g.chosen?g.freeze:airMotion(g).q}
levels.push({
 title:'AKB48れみひゅーレディオ!!',short:'電台吐槽',pads:['吐槽！'],goal:'把握 3 次吐槽時機',hint:'羚海說話忽快忽慢，指針有時還會彈回。等指針進入黃區才吐槽。五次中命中三次過關。對白為遊戲原創。',
 init(g){g.index=-1;g.lines=mix(jokes)
  g.takes=[[1.56],...mix([[1.09],[1.23,.92],[.89,1.08]]),[.79,.8,.64]]
  airNext(g)},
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
   const {q,backs}=airMotion(g)
   g.clock=Math.max(0,g.cycle+g.dur-g.t)
   if(backs>g.bounces){g.bounces=backs;g.warn=2;SFX.play('recoil')}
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
  const pulling=!g.chosen&&airMotion(g).pull
  if(!hit){tag(g.lines[g.index][Number(q>.63&&g.t>=g.cycle+g.target-g.speed)],348,130,438,white,ink,26,51);line(448,149,461,168,10,white)}
  actor('airR'+(hit?1:blink*2),447,293+sin(g.anim*5)*3,1.04,-.09)
  const ready=!g.chosen&&q>.52
  const kick=hit&&!reduced?sin((g.t-g.freeAt)*37)*Math.exp(-8*(g.t-g.freeAt)):0
  actor('airH'+(hit?1:ready?2:0),152+(reduced?0:hit?28*kick:ready?-16*q:0),296-up,1.04,hit?.13+.12*kick:ready?-.075:.07)
  if(pulling)pop('!?',149,128,47,gold,80)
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
  if(pulling)for(let i=0;i<2;i++){
   const tip=78+496*q/1.27+18*i
   line(tip+8,533,tip,517,4,white);line(tip+8,533,tip,549,4,white)
  }
  box(47+496*clamp(q/1.27),499,12,68,6,white,ink,2)
 }
})

// Shared foliage and gardening tools for the final stage.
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
levels.push({title:'意思の大木',short:'意思の大木',pads:['橙藍連打']})
