'use strict'
// The view follows the leading shoot, while roots and lateral branches stay in world space.
;(()=>{
 const DURATION=60,GOAL=150,SOLAR=480
 // Keep the original route up to Mars, then extend the climb at the same pace.
 const STEP=5560/250,HEIGHT=SOLAR*STEP,FINAL_Z=HEIGHT-330
 const chimes=[320,1590,2490,3980,4990,6070,7140,8200,9230,10000]
 const ease=x=>{x=clamp(x);return x*x*(3-2*x)}
 const span=(x,a,b)=>ease((x-a)/(b-a))
 const pathCache=new Map()
 function fill(d,color,border,w=2){
  let path=pathCache.get(d)
  if(!path){path=new Path2D(d);pathCache.set(d,path)}
  c.fillStyle=color;c.fill(path)
  if(border){c.strokeStyle=border;c.lineWidth=w;c.stroke(path)}
 }
 function fade(a,fn){if(a<=0)return;c.save();c.globalAlpha*=clamp(a);fn();c.restore()}
 function oval(x,y,rx,ry,color,angle=0){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,angle,0,tau);c.fill()
 }
 function clip(x,y,r,fn){
  c.save();c.beginPath();c.arc(x,y,r,0,tau);c.clip();fn();c.restore()
 }
 function sunGlyph(x,y,r){
  circle(x,y,r*.63,gold)
  for(let i=0;i<8;i++)at(x,y,i*tau/8,()=>line(0,-.84*r,0,-r,r*.16,gold))
 }
 function cloud(x,y,s,flip=1){
  at(x,y,0,()=>{
   fill('M-140 18Q-117 4 -86 2Q-83 -18 -54 -15Q-9 -88 40 -23Q77 -28 82 0Q116 -3 140 18L80 21L99 24L-91 24L-44 20Z','#dae8fa')
   fill('M-118 11Q-100 3 -86 2Q-84 -17 -56 -15Q-9 -88 40 -23Q75 -28 83 0Q103 -2 125 12L64 7Q43 9 35 -3Q13 14 -4 8L-71 12Z','#fffaf7')
   oval(-74,32,28,2,'#eff5ff');oval(68,28,42,1.4,'#eff5ff')
  },s*flip,s)
 }
 function balloon(x,y,s,t){
  at(x,y,.085*sin(t*1.8),()=>{
   for(let i of [-1,1])line(i*17,40,i*11,62,2,'#694549')
   box(-11,58,22,16,3,'#b6602e','#79432f',2);box(-13,57,26,5,2,'#ffc154')
   fill('M-11 48C-111 -28 -35 -88 13 -75C74 -62 79 -8 12 48Z','#ff5952','#aa4141',3)
   fill('M-9 47C-63 -21 -39 -75 -4 -76Q-26 -37 -3 47ZM9 47C62 -16 39 -75 4 -76Q26 -37 3 47Z','#ffdb70')
   oval(-24,-56,12,4,'#fff9e7',-.65)
   box(-13,44,26,6,2,'#923c34')
  },s)
 }
 function plane(x,y){
  at(x,y,-.2,()=>{
   for(let j of [-1,1])line(-330,12*j,-50,3*j,3,'#f7feff9c')
   fill('M-46 3L-64 -21L-52 -21L-27 -5L56 -5Q80 -2 74 4L-27 9Z','#fff6e3','#2d68a1')
   fill('M-25 4L-64 -21L-53 -21L-25 -4M-3 -5L-32 -42L-18 -42L29 -5M-3 3L-32 39L-18 39L29 3Z','#ff524b')
   line(54,-2,62,-2,4,ink);for(let j=0;j<3;j++)circle(31+7*j,1,2,ink)
  },.85)
 }
 function satellite(x,y,t){
  at(x,y,-.48+.11*sin(t),()=>{
   line(-79,0,73,0,7,'#d2ecff')
   for(let d of [-1,1])at(d*54,0,0,()=>{
    box(-28,-17,56,34,2,'#1c61bc','#c7edff',2)
    for(let j=-18;j<27;j+=9)line(j,-16,j,16,1,'#71c8ff')
    line(-28,0,28,0,1,'#71c8ff')
   })
   box(-19,-25,38,55,6,'#db8b29',white);box(-16,-21,32,32,4,'#ffcc50')
   line(0,25,0,42,4,'#deebff');line(0,-24,0,-55,2,white)
   fill('M-26 -42Q0 -8 26 -42Z','#99b7d7',white);circle(0,-56,4,pink)
   circle(0,43,6,white);circle(0,43,3,pink)
  })
 }
 const worlds=[
  // camera distance when centred, x, radius, type, palette, axial tilt
  [1770,88,104,'earth',['#1f70c3','#47c1ee','#5acf8b','#bcdf7c'],-.23],
  [2090,489,58,'moon',['#9ea0be','#d9dffc','#9694aa','#ffefed'],.36],
  [2530,125,76,'rings',['#ffa759','#ffdb9e','#e97441','#fff2c9'],-.34],
  [3110,540,132,'giant',['#ce7856','#ffc086','#ae5145','#fff1d5'],.24],
  [3810,75,70,'red',['#be453c','#ff8554','#ab3b34','#ffc479'],-.26],
  [4240,473,84,'rings',['#56bfe0','#86eddb','#3164cd','#e0fcfd'],.45],
  [4665,93,48,'ice',['#6855da','#a992f2','#633cc0','#d5d1ff'],-.16],
  [5190,505,91,'glacier',['#398bda','#8be5fa','#2964af','#edfeff'],.12],
  [5720,97,82,'crab',['#dc3546','#ff7554','#942242','#ffeed2'],-.19],
  [6270,481,77,'rings',['#9b58bd','#e9abfc','#743694','#fff0b2'],-.93],
  [6800,92,98,'lava',['#522451','#944167','#380f49','#ffba5f'],.32],
  [7330,503,78,'tracks',['#248f83','#8bd77c','#116660','#e4fab0'],.12],
  [7860,90,111,'vortex',['#2853b4','#55b7f5','#263793','#ccfaff'],-.38],
  [8390,508,87,'sakura',['#e1569b','#ff9fc8','#a93377','#fff1df'],.18],
  [8910,90,70,'prism',['#7553c9','#bc97fb','#473294','#f1dcff'],-.26],
  [9500,117,70,'rings',['#f3642c','#ffaf48','#c53d3b','#fff3c0'],.43],
  [9700,482,70,'rings',['#3977df','#69cfff','#2b459e','#e0fffc'],-.43]
 ]
 function planet(x,y,r,type,p,angle){
  const [a,b,d,f]=p
  at(x,y,angle,()=>{
   // A tilted orbital ring is drawn behind and in front of the sphere.
   const ring=front=>{
    for(const [radius,w,color] of [[1.72,12,f],[1.61,5,b],[1.86,2,f]]){
     c.beginPath();c.ellipse(0,0,100*radius,35*radius/1.75,0,front?0:Math.PI,front?Math.PI:tau)
     c.lineWidth=w;c.strokeStyle=color;c.stroke()
    }
   }
   if(type==='rings')ring(false)
   circle(0,0,103,d)
   clip(0,0,100,()=>{
    circle(0,0,101,a)
    circle(-11,-23,105,b)
    if(type==='earth'){
     fill('M-102 -53L-37 -104L9 -95L-5 -82L5 -71L-14 -69L-28 -46L-43 -44L-54 -29L-41 -8L-22 -8L-3 11L10 14L-1 38L-13 40L-23 62L-37 80L-43 51L-56 31L-55 10L-85 -12L-97 -37ZM108 -39L68 -85L40 -69L33 -56L24 -52L28 -45L45 -52L62 -43L34 -39L20 -11L37 6L55 10L65 48L78 51L85 34L94 -8L107 -15Z',d)
     fill('M-99 -64L-37 -104L-13 -90L-35 -76L-38 -63L-69 -49L-78 -29L-93 -44ZM-50 9L-18 1L-2 15L-17 20L-26 35L-42 35ZM23 -8L33 -39L52 -43L64 -27L87 -28L80 -5L45 4Z',f)
     fill('M-95 -17Q-50 1 0 -26Q-2 -12 -46 -11L-28 -8Q-73 -1 -95 -17ZM-40 -66Q13 -60 49 -76L35 -66L58 -68Q11 -52 -40 -66ZM10 29Q32 24 78 39L50 38L56 43Q19 28 10 29ZM-63 77L54 89L0 106Z','#fffdf6ed')
    }else if(type==='moon'||type==='red'){
     if(type==='red')fill('M-109 -40Q-74 -7 5 -26T115 -8Q48 -19 2 -6T-113 -17ZM-75 -70L0 -92L62 -82L11 -118Z',f)
     for(const [xx,yy,rr] of [[-38,-40,24],[28,21,26],[50,-36,9],[-40,50,16],[-65,20,6],[6,-17,6],[56,65,9]]){
      oval(xx,yy+4,rr,rr*.83,f);oval(xx,yy,rr,rr*.83,d);oval(xx+1,yy+5,rr*.76,rr*.55,a)
     }
    }else if(type==='glacier'){
     fill('M-104 22L-64 -46L-35 -13L4 -78L47 -12L71 -34L109 21V108H-104Z',f)
     fill('M-104 24L-65 -44L-50 7L-29 -5L5 -76L-6 -2L22 -20L49 -9L70 -32L64 22L110 27V110H-104Z',a)
     fill('M-105 25L-57 32L1 15L60 37L108 20V105H-105Z',b)
     fill('M-101 40L-27 45L-44 61L58 75L-16 76L-63 63L-43 51Z',f)
     star(49,-48,13,f)
    }else if(type==='crab'){
     for(const side of [-1,1])at(0,0,0,()=>{
      for(let i=0;i<3;i++){
       line(22,i*13,55,7+i*18,7,f)
       line(55,7+i*18,60,16+i*18,7,f)
      }
      line(28,2,55,-20,9,f)
      fill('M49 -15Q24 -20 33 -51L52 -35L67 -56Q88 -21 58 -14Z',f)
      circle(16,-18,11,f);circle(16,-19,5,d)
     },side,1)
     oval(0,12,43,31,f)
     fill('M-12 11Q0 20 12 11Q2 33 -12 11Z',d)
     for(const [x,y,r] of [[-66,7,5],[-21,71,8],[13,-66,6],[42,61,4]])circle(x,y,r,a)
    }else if(type==='lava'){
     fill('M-102 -64L-61 -40L-31 -45L6 -7L28 -28L66 -18L101 -51L63 4L25 -10L15 12L29 32L-4 69L8 102L-23 68L4 33L-11 5L-40 3L-112 30L-54 -11L-18 -15L-38 -32L-57 -25Z',d)
     fill('M-102 -64L-58 -37L-33 -40L0 -10L-4 -3L-35 -32L-59 -33ZM-104 27L-48 -9L-3 -11L27 -21L64 -7L104 -57L67 -1L28 -14L7 0L18 32L-15 68L7 104L-22 67L9 30L-8 -5L-44 -3Z','#ff6c39')
     fill('M-74 7L-46 -6L-4 -9L26 -17L2 -4L14 31L-13 60L9 32L-6 -7L-46 -3Z',f)
     for(const [x,y,r] of [[52,31,13],[-50,42,17],[23,-64,10]]){circle(x,y,r,a);circle(x-2,y-1,r*.5,'#f46939')}
    }else if(type==='tracks'){
     fill('M-98 62Q-7 67 -42 -5T-17 -108H69Q-34 -27 35 15T14 108H-85Z',f)
     for(const [x,y,angle] of [[-27,63,-.42],[10,26,-.62],[-22,-14,.02],[1,-57,.45]]){
      at(x,y,angle,()=>fill('M-7 11L-22 -14L-9 -8L-5 -5L0 -25L6 -5L21 -15L11 9Q3 21 -7 11Z',d),.91)
     }
     for(const [x,y] of [[-60,-23],[63,13],[-72,14],[44,-50]])oval(x,y,7,15,a,.65)
    }else if(type==='vortex'){
     for(let i=0;i<4;i++)at(0,0,i*Math.PI/2,()=>{
      fill('M-4 -7C76 -22 53 -105 -16 -105C81 -120 118 -11 20 3Z',a)
      fill('M16 -15C69 -39 51 -89 18 -101C85 -91 74 -24 16 -15Z',f)
     })
     circle(0,0,16,d,f,6)
    }else if(type==='sakura'){
     for(const [x,y,r,tilt] of [[-24,-21,38,-.21],[44,34,32,.35],[-43,58,19,.45],[50,-47,17,.1]]){
      at(x,y,tilt,()=>{
       for(let i=0;i<5;i++)at(0,0,i*tau/5,()=>fill('M0 3C-8 0 -33 -32 -6 -40L0 -33L6 -40C33 -32 8 0 0 3Z',f))
       circle(0,0,10,gold)
      },r/38)
     }
    }else if(type==='prism'){
     fill('M-105 -19L-57 -82L12 -31L48 -98L101 -36L52 14L62 97L-60 90Z',a)
     fill('M-105 -19L12 -31L-15 28L-60 90ZM12 -31L48 -98L52 14Z',f)
     fill('M-15 28L52 14L62 97L-60 90ZM52 14L101 -36L102 36Z',d)
     fill('M-15 28L12 -31L52 14ZM-15 28L62 97L-60 90Z',b)
     star(51,11,17,white)
    }else{
     fill('M-108 -63Q0 -44 108 -64L108 -39Q0 -21 -108 -41ZM-107 18Q0 40 107 23L107 36Q0 56 -107 35Z',a)
     fill('M-107 -22Q-20 -9 107 -28L107 0Q0 15 -107 0ZM-94 44Q-8 67 91 51L86 79Q-5 86 -88 69Z',f)
     fill('M-107 -72Q0 -53 108 -74Q0 -44 -107 -63ZM-111 12Q-20 31 101 12Q-25 40 -111 22Z',d)
     if(type==='giant'){
      oval(-43,26,37,15,f,.14);oval(-43,26,30,11,d,.13);oval(-46,26,22,4,a,.16)
     }
    }
    fill('M-105 13C-45 125 89 55 79 -79L151 5L71 126L-51 120Z','#16236446')
    fill('M-83 -23Q-73 -59 -33 -78Q-56 -58 -83 -23Z','#fff9e6a9')
   })
   if(type==='rings')ring(true)
  },r/100)
 }


 function sun(y,t,bloom){
  const r=(92+35*bloom)*(1+.015*sin(t*3))
  at(300,y,0,()=>{
   const glow=c.createRadialGradient(0,0,.75*r,0,0,3*r)
   glow.addColorStop(0,'#ffb044ec');glow.addColorStop(.5,'#f6574460');glow.addColorStop(1,'#fc406500')
   circle(0,0,3*r,glow)
   for(let j=0;j<24;j++)at(0,0,tau*j/24+t*.08,()=>{
    const v=1.39+.10*sin(t*3+j*7)+.22*(j%2)
    c.beginPath();c.moveTo(-r*.16,-r*.86);c.lineTo(0,-r*v);c.lineTo(.16*r,-r*.86);c.fillStyle=j%2?'#ffcb47':'#ff8334';c.fill()
   })
   circle(0,0,r*1.08,'#ff6d37');circle(0,0,r,'#fff4a6')
   const disk=c.createRadialGradient(-r*.25,-r*.26,0,0,0,r)
   disk.addColorStop(0,'#fffbd5');disk.addColorStop(.6,'#ffe447');disk.addColorStop(1,'#ffad28')
   circle(0,0,.94*r,disk)
   c.beginPath();c.arc(0,0,.79*r,3.55,4.42);c.lineWidth=6;c.strokeStyle='#fffde1';c.stroke()
  })
 }
 function backdrop(z,t,finish,solar){
  const twilight=span(z,620,1710)
  const gradient=c.createLinearGradient(0,0,0,610)
  gradient.addColorStop(0,'#5faefa');gradient.addColorStop(1,'#aceeff');box(-16,-16,632,632,0,gradient)
  if(z<612)at(0,z,0,()=>{
   scene('bg-meadow')
   const skyAt=n=>'rgb('+[95+77*n/610,174+64*n/610,250+5*n/610].map(Math.round).join(',')+')'
   const blend=c.createLinearGradient(0,0,0,139)
   blend.addColorStop(0,skyAt(z));blend.addColorStop(.28,skyAt(z+39));blend.addColorStop(1,'#81c9ff00')
   box(-2,-1,604,141,0,blend)
  })
  fade(twilight,()=>{
   const sky=c.createLinearGradient(0,0,0,620)
   sky.addColorStop(0,'#181639');sky.addColorStop(.55,'#263075');sky.addColorStop(1,'#9150a1')
   box(-16,-16,632,632,0,sky)
   fade(span(z,4540,5580),()=>{
    const deep=c.createLinearGradient(70,0,455,620)
    deep.addColorStop(0,'#150e3e');deep.addColorStop(.59,'#233875');deep.addColorStop(1,'#098e9f')
    box(-16,-16,632,632,0,deep)
   })
   fade(span(z,7420,8320),()=>{
    const dusk=c.createLinearGradient(500,0,125,650)
    dusk.addColorStop(0,'#161c55');dusk.addColorStop(.62,'#612c89');dusk.addColorStop(1,'#e4628a')
    box(-16,-16,632,632,0,dusk)
   })
   fade(1-span(z,1450,2110),()=>{
    const horizon=c.createLinearGradient(0,250,0,600)
    horizon.addColorStop(0,'#ff9a5100');horizon.addColorStop(.7,'#ffa785b0');horizon.addColorStop(1,'#fff0b4')
    box(-16,246,632,386,0,horizon)
   })
   fade(.42,()=>{
    for(let j=0;j<4;j++){
     const x=80+j*181,y=((z*.31+540*j)%1240)-340
     const haze=c.createRadialGradient(x,y,0,x,y,330),d=j%2?'#c745a2':'#297afb'
     haze.addColorStop(0,d);haze.addColorStop(1,d+'00');circle(x,y,330,haze)
    }
   })
   for(let j=1;j<105;j++){
    const y=(j*313+z*(j%5+1)*.09)%640-20
    const x=(j*179.7+sin(j*14)*20+600)%600,r=.8+j%4*.36
    if(j%7===0)star(x,y,3.75+1.8*sin(t*3+j),j%3?white:'#ffd769',.08)
    else circle(x,y,r,j%3?'#fff8ddc9':'#c0e1ffab')
   }
   if(!reduced)for(let j=0;j<2;j++){
    const f=(t+j*3.5)%6.3/1.4
    if(f<1)at(660-780*f,380*f,2.7,()=>{
     const tail=c.createLinearGradient(-110,0,0,0);tail.addColorStop(0,'#fff0');tail.addColorStop(1,'#fff')
     line(-110,0,0,0,3,tail);star(0,0,6,white)
    })
   }
  })
  if(z<1860)for(let j=0;j<13;j++){
   const s=.44+(j*5)%7*.093,y=(z-100-j*105)*(.74+s*.26)
   if(y>-80&&y<665)fade((1-span(z,1360,1820))*.87,()=>cloud((j*341+40+14*sin(j+.53*t))%600,y,s,j%2?1:-1))
  }
  if(z>80&&z<1030)balloon(105+18*sin(t*.46),z-260,.9,t)
  if(z>520&&z<1500)plane(-150+1.13*(z-562),z*.45-290)
  for(const [distance,x,r,type,palette,angle] of worlds){
   const y=282+(z-distance)*.91
   if(y>-r*2&&y<600+r*2)planet(x,y,r,type,palette,angle)
  }
  if(z>2940&&z<3910)satellite(113+40*sin(.75*t),z-3070,t)
  if(solar)sun(137+26*finish,t,finish)
 }
 function crown(g,z,head,d,finish,t){
  const base=478+z,h=base-head
  const sway=reduced?0:4*sin(t*2.3)
  const trunk=(y)=>300+sin((base-y)/62)*12*clamp((y-head)/120)+sway*clamp(1-(y-head)/170)
  const width=(y)=>3+clamp((y-head)/163)*d*22
  if(z<138)oval(300,487+z,50+99*d,12+6*d,'#4f60283f')
  // Tape down a curved bark strip at fractions of the trunk width.
  const bark=(left,right,color)=>{
   let limit=Math.min(base,630)
   c.beginPath()
   for(let y=head;y<limit;y+=9)c.lineTo(trunk(y)+left*width(y),y)
   c.lineTo(trunk(limit)+left*width(limit),limit)
   for(let y=limit;y>head;y-=9)c.lineTo(trunk(y)+right*width(y),y)
   c.lineTo(trunk(head)+right*width(head),head);c.fillStyle=color;c.fill()
  }
  bark(-1,1,'#6e412a');bark(-.85,.81,'#b56d3d');bark(-.76,-.50,'#e09a52');bark(.26,.6,'#8a4931')
  if(z<146)at(300,base,0,()=>{
   fill('M-100 9Q-39 -2 -25 -57L23 -48Q17 -10 96 10L37 7L52 19L-6 7L-73 16L-50 5Z','#70432c')
   fill('M-71 6Q-30 0 -18 -45L13 -34Q25 -4 60 5L21 2L28 10L-10 2L-47 10L-36 2Z','#bb713d')
   fill('M-70 6Q-21 -6 -14 -36Q-16 -8 -28 -2L-20 -2Z','#f4b257')
  },.13+.87*d)
  // Pass each branch behind the crown on the way up. Its point of attachment
  // depends on the distance from the roots, not on the position of the camera.
  for(let j=Math.max(0,Math.floor((base-740)/140));j<Math.ceil(HEIGHT/140);j++){
   const y=base-102-140*j,side=j%2?1:-1,k=span(y-head,85,190)
   if(y<head+84)break
   const long=.88+.14*sin(j*2.47)
   at(trunk(y),y,0,()=>{
    fill('M3 16Q-27 -10 -74 -22Q-111 -36 -127 -74Q-94 -40 -68 -39Q-20 -29 0 -47Z','#70402b')
    fill('M1 9Q-22 -14 -65 -23Q-93 -34 -113 -58Q-94 -40 -66 -35Q-21 -28 0 -38Z','#b66a40')
    fill('M-10 -26Q-34 -20 -79 -35Q-33 -24 -10 -35Z','#eaa856')
    leafMass(-112,-65,.52,.25);leafMass(-74,-53,.36,.03,-1)
    sprite('flower',-104,-62,25,25,.1*sin(j+t))
   },-side*k*long,k*long)
  }
  if(d<.29)for(let side of [-1,1])at(trunk(head),head+6,0,()=>{
   fill('M0 0Q16 -35 51 -21Q37 6 0 0Z','#63b74c','#266545',2)
   line(0,0,32,-15,2,'#b8df5e')
  },side,1)
  const size=clamp((d-.10)*1.52)*(.86-.14*span(z,0,350)+finish*.31)
  if(size<.004)return
  at(trunk(head),head,0,()=>{
   for(let j of [-1,1])at(0,0,0,()=>{
    fill('M-8 144Q-21 95 -141 66Q-37 73 1 107L20 72L17 128Z','#7c4c2d')
    fill('M-7 131Q-30 101 -106 77Q-32 80 5 117Z','#bf713f')
   },j,1)
   oval(0,27,179,81,'#276a47')
   leafMass(-127,41,.86,.27);leafMass(126,41,.86,-.27,-1)
   leafMass(0,52,1.07,.02)
   leafMass(-75,-4,1,-.12);leafMass(74,-4,.95,.12,-1)
   leafMass(0,-32,1.06,.01)
   const count=Math.floor(19*clamp(g.hits/GOAL)+10*clamp((g.hits-GOAL)/(SOLAR-GOAL)))
   for(let j=0;j<34;j++){
    const b=j<count?1:clamp(finish*1.8-j/36)
    const a=j*2.4,r=Math.sqrt((j+.5)/34),x=179*r*cos(a),y=4+76*r*sin(a)+Math.abs(x)*.13
    if(b>0)sprite('flower',x,y,b*(17+8*finish+(j%4)*3),b*(17+8*finish+(j%4)*3),j*.3+.1*sin(t))
   }
  },size)
 }


 function astronaut(key,x,y,side,t,d){
  const trim=side<0?'#ff702c':'#138ef4',shade=side<0?'#cc3345':'#2851a7'
  at(x,y,-side*.19+.05*sin(t*3+side),()=>{
   // Narrow twin thrusters are aligned to the life support pack.
   for(let j of [-1,1])at(j*66,210,0,()=>{
    box(-25,-125,50,136,15,'#7093ba',ink,5)
    box(-19,-15,38,30,8,shade,ink,4)
    if(d<1||sin(t*4)>.4)at(0,17,0,()=>{
     fill('M-15 0Q-26 36 0 87Q22 37 15 0Z','#ff9454');fill('M-11 0Q-11 39 0 58Q13 29 11 0Z','#fff5a5')
    },1,.56+.38*(1-d)+.14*sin(t*19))
   })
   for(let j of [-1,1])at(j*32,219,(j===side?-.36:-.09)*j,()=>{
    box(-30,-15,60,99,29,'#e9f4ff',ink,5)
    box(-30,28,60,17,7,trim)
    box(-34,61,68,45,15,'#adc9e4',ink,5)
    box(-31,90,62,14,5,shade)
    box(-29,64,58,17,8,white)
   })
   box(-71,71,142,169,48,'#cddef3',ink,6)
   box(-61,100,122,110,30,'#f5fbff')
   box(-68,197,136,20,9,trim,ink,4)
   box(-37,142,74,61,12,ink)
   box(-30,147,60,36,5,trim)
   label(key,0,165,26,white,36)
   for(let j=0;j<3;j++)circle(-16+16*j,192,4,[pink,gold,'#58efa0'][j])
   for(let j of [-1,1])at(61*j,134,0,()=>{
    const wave=j===side
    const arm=wave?[[0,0],[54,-22],[92,-92+10*sin(t*6)]]:[[0,0],[51,33],[68,81]]
    for(const [w,col] of [[55,ink],[45,'#dae9fa'],[30,white]]){
     for(let k=0;k<2;k++)line(...arm[k],...arm[k+1],w,col)
    }
    const [hx,hy]=arm[2]
    at(hx,hy,wave?.43+.15*sin(t*5):2.9,()=>{
     box(-24,-27,48,57,20,'#f6fbff',ink,5)
     oval(-20,-1,10,14,'#ecf4ff',-.65)
     box(-23,16,46,14,5,trim,ink,3)
     if(wave)for(let k=-1;k<=1;k++)line(k*9,-23,k*9,-13,2,'#b4c8e6')
    })
   },j,1)
   circle(0,-7,134,'#d2e4f3',ink,7)
   for(let j of [-1,1])box(130*j-15,-33,30,62,13,trim,ink,5)
   circle(0,-7,125,'#f9fbff')
   circle(0,-7,116,'#244269',trim,7)
   clip(0,-7,110,()=>{
    actor('bloom'+key+2,0,3,.95)
    fill('M-121 20Q-49 146 119 46L90 124L-126 121Z','#78c2ff34')
    oval(-65,-67,26,8,'#fcffff9c',-.71)
    circle(-90,-38,6,'#ffffffcc')
   })
   star(92,-98,16,'#fff3ad')
  },.60)
 }
 function reveal(g,t){
  const a=g.after,enter=clamp((a-1.85)/.88)
  const v=reduced?1:1-(1-enter)**3+sin(enter*Math.PI)*.055
  const lift=reduced?0:6*sin(3*t)
  glitter(t,23)
  if(enter>0)for(let i of [-1,1]){
   astronaut(i<0?'H':'R',300+i*(183-65*(1-v)),728-v*443+i*lift,i,t,v)
  }
  if(!reduced)speedLines(a-.84)
  if(a>.81)for(let j=0;j<5;j++){
   const p=clamp((a-.81-j*.145)/.35)
   const scale=reduced?1:1-(1-p)**3+.18*sin(p*Math.PI)
   // Use Mochiy's native weight. Synthetic bold closes both gaps inside 意.
   if(p>0)at(300,490-j*97+(reduced?0:142*(1-p)),0,()=>pop('意思の大木'[4-j],0,0,91,j%2?'#ffae13':'#f33150',116,400),scale)
  }
 }
 function currents(g,head,z){
  const age=(g.anim-g.lastTap)/.42
  if(reduced||g.preview||g.done||age<0||age>=1)return
  // One press powers both sides of the duet.
  for(const side of [-1,1]){
   const color=side<0?'#ff8724':'#2798ff'
   const x=300+side*(z<100?65:156),y=Math.min(478+z,611)
   const end=300+side*56*g.size,top=head+21
   const cx=300+side*89,cy=(top+y)*.5
   const point=f=>[(1-f)**2*x+2*f*(1-f)*cx+f*f*end,(1-f)**2*y+2*f*(1-f)*cy+f*f*top]
   fade(.76*(1-age**4),()=>{
    const p=point(age),q=point(Math.max(0,age-.19))
    line(...q,...p,7,color);line(...q,...p,2,white)
    star(...p,17,color,age);star(...p,10,white,age)
   })
  }
 }
 function hud(g){
  const taps=g.preview?11:g.hits,charged=taps>=GOAL,solar=taps>=SOLAR
  const bounce=reduced?0:clamp(1-(g.anim-g.lastTap)*7)
  box(69,18,462,57,29,ink)
  at(160,48,0,()=>label(solar?taps+' HIT':taps+' / '+SOLAR,0,0,27,solar?gold:charged?'#79ffcb':white,151),1+.065*bounce)
  box(251,38,213,17,9,'#416281')
  if(taps){
   const bar=c.createLinearGradient(251,0,464,0)
   bar.addColorStop(0,'#ff8d25');bar.addColorStop(.45,'#ffd665');bar.addColorStop(1,'#44bcff')
   box(251,38,213*clamp(taps/SOLAR),17,9,solar?gold:charged?'#79ffcb':bar)
  }
  const mark=251+213*GOAL/SOLAR
  line(mark,35,mark,58,4,white)
  if(solar)sunGlyph(495,46,18+2*bounce)
  else star(495,46,16+2*bounce,charged?'#79ffcb':white)
 }
 Object.assign(levels[levels.length-1],{
  goal:'連打讓大樹長高！',
  hint:'60 秒內連按橙藍按鈕、空白鍵或遊戲畫面。停手就停止生長。150 下過關，平均每秒 8 下，按滿 480 下就能抵達太陽！',
  init(g){
   g.dur=DURATION;g.lastTap=-5
   g.growth=g.size=g.travel=g.threshold=0
  },
  tap(g){
   if(g.done||g.t>=g.dur)return
   g.lastTap=g.anim
   award(g,0,300,452,g.hits%2?'seed':'water')
   g.growth=g.hits
   // Keep 600 points at the basic clear. Award the last 400 across the extended route.
   g.points=g.hits<=GOAL?g.hits*4:600+Math.round(400*clamp((g.hits-GOAL)/(SOLAR-GOAL)))
   // Only a press advances the camera. Waiting and clearing never add height.
   g.travel=STEP*Math.min(g.hits,SOLAR)
   g.size=clamp(g.travel/315)
   const next=chimes[g.threshold]
   if(g.travel>=next){SFX.play(g.threshold%2?'rare':'rise');g.threshold++}
   g.status=g.hits<GOAL?'還差 '+(GOAL-g.hits)+' 下':g.hits<SOLAR?'已達標！':'滿分！'
   if(g.hits===SOLAR){
    SFX.play('transform')
    feedback(g,'480 HIT！',300,112,gold)
   }else if(g.hits%25===0){
    SFX.play('levelup')
    feedback(g,g.hits+' HIT！',300,116,gold)
   }else if(g.hits%5===0)SFX.play('good')
  },
  tick(g){
   if(g.t>=g.dur&&!g.done){
    const charged=g.hits>=GOAL
    if(charged){SFX.play('transform');burst(125,186,20,'flower');burst(475,186,20,'flower')}
    end(g,charged,'連打 '+g.hits+' 下',charged?5.5:1.75)
    if(charged)g.status=g.hits>=SOLAR?'太陽滿開！':'星空盛放！'
   }
  },
  draw(g){
   const t=reduced?0:g.anim
   const trip=g.preview?246:g.travel,d=g.preview?.77:g.size
   const z=Math.max(0,trip-330),finish=g.done&&g.ok?span(g.after,0,1.35):0
   const head=478-55-224*d+52*span(z,0,440)+78*span(z,FINAL_Z-630,FINAL_Z)
   backdrop(z,t,finish,!g.preview&&g.hits>=SOLAR)
   crown(g,z,head,d,finish,t)
   currents(g,head,z)
   if(z<460)at(0,z,0,()=>{
    for(const [key,side,k] of [['H',-1,2],['R',1,1]]){
     const age=g.anim-g.lastTap,pose=Number(!g.done&&(age<.42||g.preview&&sin(t*3+side)>-.2))
     const x=300+side*180,y=277
     actor('bloom'+key+pose,x,y,.68)
     if(pose===1)nourish(g,x,y,k,.68,g.preview?1:clamp((.42-age)*10))
    }
   })
   if(!g.done)hud(g)
   else if(g.ok){
    if(g.after>.81&&!g.bloomSound){g.bloomSound=true;SFX.play('rare')}
    if(g.after>1.85&&!g.launchSound){g.launchSound=true;SFX.play('whoosh');SFX.play('applause')}
    reveal(g,t)
   }else{
    hud(g);pop('もう少し！',300,165,58,pink)
   }
  }
 })
})()
