'use strict'
// Render on a new, isolated canvas using only the self-contained portrait.
// file:// scenery in the live game must never taint the souvenir image.
;(()=>{
 const url='https://tool48.com/hiyuka12/'
 const words={
  'zh-HK':{
   save:'儲存成績圖',share:'分享成績',copy:'複製文字',copied:'已複製分享文字',select:'請選取下方文字複製。',
   close:'關閉',post:'分享到 X',alt:'十二關成績圖',
   help:'分享到 X 時會複製成績圖，發文前請貼上。',ready:'成績圖已複製，請在 X 貼上。',manual:'無法複製圖片，請儲存成績圖後在 X 加入。',blocked:'請按下方「分享到 X」開啟發文頁。',
   total:'總分',rank:'等級',clear:'十二關全數通關！',summary:'各關成績',
   error:'未能產生成績圖，仍可分享文字。',line:(n,r)=>'我完成了坂川陽香的十二關挑戰！總分 '+n+' pt，等級 '+r+'。'
  },
  ja:{
   save:'画像を保存',share:'結果をシェア',copy:'文をコピー',copied:'コピーしました',select:'下の文を選択してコピーしてください。',
   close:'閉じる',post:'Xでシェア',alt:'十二番勝負の成績表',
   help:'X用に画像をコピーします。投稿前に貼り付けてね。',ready:'画像をコピーしました。Xに貼り付けてね。',manual:'コピーできませんでした。画像を保存してXに添付してね。',blocked:'下の「Xでシェア」から投稿画面を開いてね。',
   total:'合計スコア',rank:'ランク',clear:'全12ステージクリア！',summary:'ステージ別スコア',
   error:'画像を作成できませんでした。テキストはシェアできます。',line:(n,r)=>'全12ステージクリア！ '+n+' pt、ランク '+r+'！'
  },
  en:{
   save:'Save image',share:'Share score',copy:'Copy text',copied:'Copied to clipboard',select:'Select the text below to copy it.',
   close:'Close',post:'Share on X',alt:'All twelve stage scores',
   help:'Share on X copies the image. Paste it in your post.',ready:'Image copied. Paste it into your post on X.',manual:'Couldn’t copy. Save the image and attach it on X.',blocked:'Use “Share on X” below to open your draft.',
   total:'TOTAL SCORE',rank:'RANK',clear:'All 12 stages cleared!',summary:'STAGE SCORES',
   error:'Image unavailable. You can still share your score as text.',line:(n,r)=>'I cleared Hiyuka’s 12 stages! '+n+' pt · Rank '+r
  }
 }
 const style=document.createElement('style')
 style.textContent=`
 #scoreActions,.scoreLinks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%;min-width:0}
 #scoreActions{grid-template-columns:repeat(3,minmax(0,1fr));gap:9px 7px;container-type:inline-size}
 #scoreActions button,#scoreDialog button,#scoreDialog a{font:900 clamp(14px,1.2vw,17px)/1.2 var(--font);min-width:0;min-height:44px;padding:6px 4px;gap:6px;border:2px solid var(--ink);box-shadow:0 3px var(--ink);background:#fffef9;color:var(--ink);white-space:nowrap}
 #scoreActions button:active,#scoreDialog button:active{box-shadow:none;transform:translateY(3px)}
 #scoreActions #scoreShare,#scoreDialog a{background:#153753;color:white;box-shadow:0 3px #071f33}
 #scoreActions #scoreX,#scoreDialog .scoreLinks a{background:#101114;color:#fff;border-color:#101114;box-shadow:0 3px #050506}
 #scoreActions #scoreX:active{box-shadow:none}
 #scoreActions #scoreSave svg{color:#be3a19}
 #scoreDialog{width:min(92vw,426px);padding:18px;max-height:94svh;overflow:auto;text-align:center}
 #scoreDialog::backdrop{background:#092639ab}
 #scoreDialog h2{font-size:21px;margin:0 28px 10px;line-height:1.3}
 #scoreDialog .scoreClose{position:absolute;right:12px;top:12px;z-index:1;width:32px;min-height:32px;height:32px;padding:0;box-shadow:none;font-size:21px}
 #scoreDialog .scorePreview{display:block;width:auto;max-height:40svh;max-width:100%;margin:0 auto 12px;border-radius:10px;user-select:auto;-webkit-user-select:auto}
 #scoreDialog textarea{display:block;resize:none;width:100%;padding:7px 8px;min-height:102px;font:16px/1.3 sans-serif;border-radius:10px;border:1px solid #d1b085;color:var(--ink);background:#fffefa;user-select:text;-webkit-user-select:text}
 #scoreDialog p{margin:9px auto;font-size:14px;line-height:1.36}
 #scoreDialog a{display:flex;justify-content:center;align-items:center;border-radius:32px;text-decoration:none}
 #scoreDialog .shareDownload{width:100%;margin:0 0 13px}
 #scoreActions small{grid-column:1/-1;font:700 12px/1.35 var(--font);color:#34536b;text-wrap:balance}
 #scoreActions small[data-result="ok"]{color:#006959}
 #scoreActions small[data-result="error"]{color:#a92912}
 .finalLive #panel{min-width:0}
 .finalLive #play{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:10px}
 .finalLive #play #go{grid-column:2;grid-row:1}
 .finalLive #play #alt{grid-column:1;grid-row:1}
 .finalLive #play button{font-size:clamp(14px,1.22vw,18px);padding:7px 4px;min-height:44px;gap:5px}
 .finalLive #game #panel{gap:14px}
 @media(max-width:800px),(max-aspect-ratio:1/1){
  .finalLive #game #panel{gap:10px}
  .finalLive #game #cabinet{width:min(95%,calc(100svh - 530px),560px)}
  .finalLive #play button,#scoreActions button{font-size:clamp(13px,3.7vw,16px);min-height:42px}
 }
 @media(max-height:685px) and (orientation:portrait){
  .finalLive #game:has(#play:not([hidden])) #cabinet{min-width:min(170px,95%)}
  .finalLive #game #panel{gap:7px}
  .finalLive #game{padding-top:54px;padding-bottom:11px}
  .finalLive #play button,#scoreActions button{min-height:35px;padding:4px 3px}
 }
 @media(max-height:710px){
  #scoreDialog .scorePreview{max-height:28svh}
  #scoreDialog textarea{min-height:112px;font-size:14px}
  #scoreDialog{padding:12px}
  #scoreDialog .shareOptions :is(button,a){min-height:36px}
  #scoreDialog .scoreClose{right:9px;top:9px}
 }
 @media(orientation:landscape) and (max-width:800px){
  .finalLive #game{flex-direction:row;gap:18px}
  .finalLive #game #panel{width:min(47vw,360px)}
  .finalLive #game #cabinet{width:min(43vw,calc(100svh - 150px));min-width:168px}
 }
 @media(orientation:landscape) and (max-height:580px){
  .finalLive #game #cabinet{width:min(46vw,calc(100svh - 132px));min-width:168px}
  .finalLive #game #panel{gap:8px}
  .finalLive #play button,#scoreActions button{font-size:13px;padding:3px;min-height:34px}
  .finalLive #game{padding-top:47px;padding-bottom:11px}
  .finalLive #goal{font-size:16px}
  .finalLive #info p{margin-top:1px}
  #scoreDialog{width:min(92vw,600px);padding:12px 16px}
  #scoreDialog .scorePreview{max-height:67svh;max-width:36%;float:left;margin:0 12px 3px 0}
  #scoreDialog .shareOptions{overflow:hidden;padding:0 1px 6px}
  #scoreDialog h2{font-size:18px;margin:0 32px 14px}
  #scoreDialog textarea{min-height:88px;font-size:14px;padding:5px}
  #scoreDialog p{font-size:13px;margin:6px auto}
  #scoreDialog .shareOptions :is(button,a){min-height:33px;font-size:13px}
  #scoreDialog .scoreClose{right:8px;top:6px}
 }
 @media(max-width:370px){#scoreActions button,#scoreDialog button,#scoreDialog a{font-size:13px}}
 #scoreActions button{font-size:clamp(12px,3.9cqw,16px);padding-inline:3px;gap:4px}
 @container (max-width: 374px){#scoreActions button svg{display:none}}
 @media(max-height:635px){#scoreActions{row-gap:6px}#scoreActions small{font-size:11px}}
 @media(orientation:portrait) and (max-height:625px){
  .finalLive #game #panel{gap:5px}
  .finalLive #game .bottom{font-size:11px;gap:2px;padding-inline:2px}
  .finalLive #game .bottom #timer{display:none}
  .finalLive #game #number{padding-inline:4px}
  .finalLive #game #cabinet .marquee{font-size:10px;gap:2px;padding-inline:2px}
 }
 @media(orientation:landscape) and (max-height:350px){
  .finalLive #game #panel{gap:4px}
  .finalLive #game .breakdown{margin-block:2px;row-gap:1px}
  #scoreActions small{font-size:10px;line-height:1.13}
 }
 `
 document.head.append(style)
 const navy='#163550',ivory='#fff7df',gold='#ffce4a'
 function poster(s){
  const cv=document.createElement('canvas')
  cv.width=1080;cv.height=1350
  const ctx=cv.getContext('2d',{alpha:false})
  function text(str,x,y,size,color,max,align='center',font='Zen'){
   ctx.font=(font==='Pop'?'400 ':'900 ')+size+'px '+font+',Zen,"Microsoft JhengHei","Hiragino Sans",sans-serif'
   ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillStyle=color;ctx.fillText(str,x,y,max)
  }
  function panel(x,y,w,h,r,fill){
   ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=fill;ctx.fill()
  }
  function artPath(shape,color){ctx.fillStyle=color;ctx.fill(new Path2D(shape))}
  function star(x,y,r,fill,k=4){
   ctx.beginPath()
   for(let i=0;i<k*2;i++){
    const a=i*Math.PI/k,radius=r*(i%2?k===4?.28:.53:1)
    ctx.lineTo(x+Math.sin(a)*radius,y-Math.cos(a)*radius)
   }
   ctx.closePath();ctx.fillStyle=fill;ctx.fill()
  }
  function disc(x,y,r,color){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()}
  // A miniature theatre with side curtains and a marquee.
  panel(0,0,1080,1350,0,navy)
  panel(0,0,1080,715,0,'#142d4e')
  artPath('M128 0H297L540 714H-110Z','#203d61')
  artPath('M857 0H943L1056 714H455Z','#1a3557')
  for(let i=0;i<2;i++){
   ctx.save();if(i){ctx.translate(1080,0);ctx.scale(-1,1)}
   artPath('M0 0H243Q210 184 36 310L79 714H0Z','#ae1f34')
   artPath('M0 0H191Q163 161 29 294L58 714H0Z','#e63b3c')
   artPath('M0 0H121Q109 133 0 281Z','#ff693e')
   artPath('M0 278L48 296L46 322L0 309Z',gold)
   ctx.restore()
  }
  for(const [x,y,r] of [[131,209,17],[90,386,21],[132,558,13],[425,245,16],[450,486,23],[954,302,18],[967,544,13],[543,342,12],[603,272,8],[914,657,17],[480,631,11]]){
   star(x,y,r,gold);disc(x+15,y-19,3,ivory)
  }
  panel(76,47,928,98,49,'#9a2733')
  panel(76,38,928,98,49,ivory)
  for(const x of [128,952])star(x,87,24,'#ff7133',5)
  text(s.title,540,87,46,'#d72b32',747,'center','Pop')
  const host=art.host0
  if(!host?.naturalWidth||!host.src.startsWith('data:'))throw Error('Missing embedded portrait')
  ctx.drawImage(host,10,100,557,557*620/384)
  text('20歳 × お披露目7周年',752,197,35,gold,455)
  for(let i=0;i<20;i++){
   const a=i*Math.PI/10
   disc(755+92*Math.sin(a),337+92*Math.cos(a),11,'#fab13e')
  }
  disc(755,337,97,gold);disc(755,337,85,'#da7134');disc(755,337,80,'#ffe190')
  text(s.ui.rank,755,295,23,'#984211',128)
  text(s.grade,755,356,99,'#bd302b',110,'center','Pop')
  text(s.ui.total,755,488,34,ivory,410)
  text(s.value,729,561,99,ivory,378,'center','Pop')
  text('pt',945,582,39,gold,50)
  panel(518,628,474,63,32,'#d73735')
  text(s.ui.clear,755,657,33,'#fff9e1',430)
  panel(77,630,406,61,31,ivory)
  text('坂柳陽香',280,658,39,navy,366,'center','Pop')
  // The lower ticket lists all twelve stage scores. Duet numbers are blue.
  panel(0,714,1080,512,0,ivory)
  panel(0,714,1080,8,0,gold)
  text(s.ui.summary,540,777,35,navy,510)
  for(const x of [65,810])panel(x,773,205,4,2,'#e7c489')
  s.rows.forEach(([name,value],j)=>{
   const x=j<6?59:564,y=854+(j%6)*60
   const color=j<9?'#c23227':'#176299'
   panel(x,y-22,54,40,13,color)
   text(String(j+1).padStart(2,'0'),x+27,y-3,24,'white',41)
   text(name,x+69,y-3,29,navy,256,'left')
   text(value,x+452,y-3,31,color,101,'right')
   if(j%6!==5)for(let n=0;n<43;n++)disc(x+4+n*10.6,y+28,1.8,'#dfca9f')
  })
  panel(0,1226,1080,7,0,'#ffa832')
  text('tool48.com/hiyuka12/',540,1286,39,ivory,735,'center','Pop')
  for(const x of [125,955])star(x,1286,24,gold,5)
  return new Promise((ok,no)=>cv.toBlob(blob=>blob?ok(blob):no(Error('PNG unavailable')),'image/png'))
 }
 let current
 const iconPaths={
  save:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  share:'<circle cx="5" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8 10 7-4M8 14l7 4"/>'
 }
 function action(parent,label,icon){
  const b=document.createElement('button')
  b.type='button'
  if(icon)b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24">'+iconPaths[icon]+'</svg>'
  b.append(label);parent.append(b);return b
 }
 function download(s){
  if(!s.href)return
  const a=document.createElement('a')
  a.download=s.filename;a.href=s.href
  document.body.append(a);a.click();a.remove()
 }
 function xIntent(s){
  const target=new URL('https://x.com/intent/tweet')
  target.searchParams.set('text',s.text)
  target.searchParams.set('url',url)
  return target.href
 }
 async function copyCard(s){
  if(!s.blob)return s.ui.error
  try{
   await navigator.clipboard.write([new ClipboardItem({'image/png':s.blob})])
   return s.ui.ready
  }catch{return s.ui.manual}
 }
 function shareX(s){
  if(s!==current||s.busy||s.dialog?.open)return
  // Start the clipboard write while the game still has focus. Open the tab
  // in the same user gesture, before awaiting browser permission.
  const copying=copyCard(s)
  let opened=false
  try{
   const tab=window.open('about:blank','_blank')
   if(tab){tab.opener=null;tab.location.replace(xIntent(s));opened=true}
  }catch{}
  if(!opened)fallback(s,true)
  copying.then(message=>{
   if(s!==current)return
   s.notice.textContent=message
   s.notice.dataset.result=message===s.ui.ready?'ok':'error'
   if(!opened&&s.dialog?.open)s.dialog.querySelector('[role=status]').textContent=message+' '+s.ui.blocked
  })
 }
 function fallback(s,blocked=false){
  const d=document.createElement('dialog')
  s.dialog=d;d.id='scoreDialog';d.setAttribute('aria-labelledby','scoreTitle')
  const h=document.createElement('h2');h.id='scoreTitle';h.textContent=s.ui.share;d.append(h)
  const close=action(d,'×')
  close.className='scoreClose';close.setAttribute('aria-label',s.ui.close);close.onclick=()=>d.close()
  d.addEventListener('keydown',e=>e.stopPropagation())
  d.onclose=()=>{d.remove();s.dialog=null}
  if(s.href){
   const image=new Image()
   image.className='scorePreview';image.alt=s.ui.alt;image.src=s.href;d.append(image)
  }
  const box=document.createElement('div')
  box.className='shareOptions';d.append(box)
  if(s.href){
   const save=action(box,s.ui.save,'save')
   save.className='shareDownload';save.onclick=()=>download(s)
  }
  const field=document.createElement('textarea')
  field.readOnly=true;field.value=s.message;field.setAttribute('aria-label',s.ui.share)
  const status=document.createElement('p')
  status.setAttribute('role','status');status.textContent=blocked?s.ui.blocked:s.href?s.ui.help:s.ui.error
  const links=document.createElement('div')
  links.className='scoreLinks';box.append(field,status,links)
  const copy=action(links,s.ui.copy)
  copy.onclick=async()=>{
   let ok=false
   try{await navigator.clipboard.writeText(s.message);ok=true}
   catch{
    field.focus();field.select();field.setSelectionRange(0,s.message.length)
    try{ok=document.execCommand('copy')}catch{}
   }
   status.textContent=ok?s.ui.copied:s.ui.select
  }
  const link=document.createElement('a')
  link.href=xIntent(s)
  link.target='_blank';link.rel='noopener noreferrer';link.textContent=s.ui.post
  link.onclick=()=>{copyCard(s).then(message=>{status.textContent=message})}
  links.append(link);document.body.append(d);d.showModal()
 }
 async function share(s){
  if(s!==current||s.dialog?.open||s.busy)return
  // The PNG was prepared before the click, preserving transient user activation.
  if(s.blob&&navigator.share&&navigator.canShare&&typeof File==='function'){
   try{
    const files=[new File([s.blob],s.filename,{type:'image/png'})]
    if(navigator.canShare({files})){
     s.busy=true
     await navigator.share({title:s.title,text:s.message,files})
     return
    }
   }catch(err){if(err.name==='AbortError')return}
   finally{s.busy=false}
  }
  if(current===s)fallback(s)
 }
 window.hideScoreShare=()=>{
  const s=current
  if(!s)return
  current=null;s.wrap.remove()
  if(s.dialog?.open)s.dialog.close()
  if(s.href)URL.revokeObjectURL(s.href)
 }
 window.showScoreShare=async()=>{
  window.hideScoreShare()
  const ui=words[window.lang]||words['zh-HK']
  const value=total().toLocaleString(window.lang)
  const wrap=document.createElement('div')
  wrap.id='scoreActions'
  const text=ui.line(value,g.grade)+'\n#坂川陽香 #ハタチの十二番勝負'
  const s=current={ui,value,wrap,title:titleWords[0]+' '+titleWords.slice(1).join(''),grade:g.grade,
   rows:levels.map((l,i)=>[L(l.short),String(results[i])]),filename:'Hiyuka12-'+g.grade+'-'+total()+'.png',
   text,message:text+'\n'+url}
  const save=action(wrap,ui.save,'save'),send=action(wrap,ui.share,'share'),post=action(wrap,ui.post)
  save.id='scoreSave';send.id='scoreShare';post.id='scoreX'
  const notice=s.notice=document.createElement('small')
  notice.setAttribute('role','status');notice.id='scoreNotice';notice.textContent=ui.help
  post.setAttribute('aria-describedby',notice.id);wrap.append(notice)
  post.disabled=send.disabled=save.disabled=true
  save.onclick=()=>download(s);send.onclick=()=>share(s);post.onclick=()=>shareX(s)
  document.getElementById('play').before(wrap)
  try{
   if(document.fonts)await document.fonts.ready
   if(s!==current)return
   const blob=await poster(s)
   if(s!==current)return
   s.blob=blob;s.href=URL.createObjectURL(blob);save.disabled=false
  }catch{
   notice.textContent=ui.error;notice.dataset.result='error'
  }
  post.disabled=send.disabled=false
 }
})()
