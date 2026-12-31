;(()=>{
 const el=id=>document.getElementById(id)
 const surface=document.querySelector('main')
 const sheet=el('sheet'),selector=el('chapter'),input=el('page'),status=el('status')
 const source='books/fountainhead.pdf', progress='fountainheadPDFPage'
 const lastPage=1197
 const pageInRange=n=>Number.isInteger(n)&&n>0&&n<=lastPage
 const fromHash=()=>Number(new URLSearchParams(location.hash.slice(1)).get('page'))
 let last=1
 try{last=Number(localStorage.getItem(progress))}catch{}
 let number=pageInRange(fromHash())?fromHash():pageInRange(last)?last:1
 let mode=innerWidth<=640?'width':'page', zoom=1, book, drawing, revision=0
 const sections=[
  {page:1,label:'封面'},{page:2,label:'扉页'},{page:3,label:'原书目录'},
  ...readings.map(([page,title],i)=>{
   const v=volumes.findLastIndex(([start])=>page>=readings[start][0])
   const label=i?'第'+'一二三四'[v]+'部 · 第 '+(i-volumes[v][0]+1)+' 章　'+title:title
   return {page,label,i}
  })
 ]
 sections.forEach(({label,page})=>selector.add(new Option(label,String(page))))
 function sync(){
  const section=sections.findLast(s=>s.page<=number)
  selector.value=String(section.page)
  input.value=number
  el('prev').disabled=number===1
  el('next').disabled=number===lastPage
  el('in').disabled=zoom>=3
  el('out').disabled=zoom<=.6
  el('fit').textContent=mode==='page'?(innerWidth<=640?'正文宽度':'适应页宽'):'显示整页'
  el('native').href=el('fallback').href=source+'#page='+number
  el('return').href='fountainhead.html'+(section.i===undefined?'':'#1-'+section.i)
  document.title='源泉 · 第 '+number+' 页 · 体验此生'
 }
 function errorNotice(){
  status.querySelector('span').textContent='此页暂时无法显示，请检查网络或使用原件阅读。'
  status.hidden=false
 }
 async function display(reset=true){
  sync()
  if(!book)return
  const token=++revision
  const pageNumber=number
  if(drawing)drawing.cancel()
  const notice=setTimeout(()=>{
   if(token!==revision)return
   status.hidden=false
   status.querySelector('span').textContent='正在载入第 '+pageNumber+' 页…'
  },280)
  try{
   const page=await book.getPage(pageNumber)
   if(token!==revision)return
   const size=page.getViewport({scale:1})
   const margin=parseFloat(getComputedStyle(sheet).padding)*2
   const width=(surface.clientWidth-margin)/size.width
   const height=(surface.clientHeight-margin)/size.height
   // On phones center this edition's text block. The untrimmed page stays scrollable.
   const textWidth=innerWidth<=640&&pageNumber>1?width*1.24:width
   const scale=zoom*(mode==='page'?Math.min(width,height):textWidth)
   const viewport=page.getViewport({scale})
   const density=Math.min(Math.max(1.8,devicePixelRatio),3,Math.sqrt(10000000/(viewport.width*viewport.height)))
   const canvas=document.createElement('canvas')
   canvas.width=Math.ceil(viewport.width*density)
   canvas.height=Math.ceil(viewport.height*density)
   canvas.style.width=Math.floor(viewport.width)+'px'
   canvas.style.height=Math.floor(viewport.height)+'px'
   canvas.setAttribute('aria-label','《源泉》原书第 '+pageNumber+' 页')
   canvas.dataset.page=pageNumber
   drawing=page.render({canvasContext:canvas.getContext('2d'),viewport,transform:[density,0,0,density,0,0]})
   await drawing.promise
   if(token!==revision)return
   drawing=null
   sheet.replaceChildren(canvas)
   surface.scrollLeft=(surface.scrollWidth-surface.clientWidth)/2
   if(reset)surface.scrollTop=0
   status.hidden=true
   try{localStorage.setItem(progress,String(number))}catch{}
   page.cleanup()
  }catch(error){
   if(token===revision){console.warn('PDF',error);errorNotice()}
  }finally{clearTimeout(notice)}
 }
 function jump(n){
  if(!pageInRange(n)){sync();return}
  number=n
  if(location.hash!=='#page='+number)history.replaceState(null,'','#page='+number)
  display()
 }
 selector.onchange=()=>jump(Number(selector.value))
 el('jump').onsubmit=e=>{e.preventDefault();input.blur();jump(Number(input.value))}
 input.onfocus=()=>input.select()
 el('prev').onclick=()=>jump(number-1)
 el('next').onclick=()=>jump(number+1)
 el('fit').onclick=()=>{mode=mode==='width'?'page':'width';zoom=1;display()}
 function resizeBy(factor){zoom=Math.max(.6,Math.min(3,zoom*factor));display(false)}
 el('in').onclick=()=>resizeBy(1.2)
 el('out').onclick=()=>resizeBy(1/1.2)
 document.addEventListener('keydown',e=>{
  if(e.target.matches('input,select')||e.altKey||e.ctrlKey||e.metaKey)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();jump(number+(e.key==='ArrowLeft'?-1:1))}
 })
 window.onhashchange=()=>jump(fromHash())
 let timer
 window.addEventListener('resize',()=>{
  clearTimeout(timer)
  timer=setTimeout(()=>{if(document.activeElement!==input)display(false)},160)
 })
 sync()
 async function start(){
  if('serviceWorker' in navigator&&location.protocol!=='file:'){
   try{
    await navigator.serviceWorker.register('./sw.js')
    if(!navigator.serviceWorker.controller)await Promise.race([navigator.serviceWorker.ready,new Promise(r=>setTimeout(r,1500))])
   }catch{/* The online reader also works without a service worker. */}
  }
  const [pdfjs,response]=await Promise.all([import('./vendor/pdfjs/pdf.min.mjs'),fetch(source)])
  if(!response.ok)throw Error('PDF '+response.status)
  pdfjs.GlobalWorkerOptions.workerSrc='./vendor/pdfjs/pdf.worker.min.mjs'
  book=await pdfjs.getDocument({data:await response.arrayBuffer(),useWasm:false,isEvalSupported:false}).promise
  if(book.numPages!==lastPage)throw Error('PDF edition mismatch')
  await display()
 }
 start().catch(error=>{console.warn('PDF',error);errorNotice()})
})()
