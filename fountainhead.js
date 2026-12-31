const $ = s => document.querySelector(s)
const article = $('article'), side = $('aside'), dialog = $('#find'), field = $('#find input')
const tabs = ['全书导读','逐章精读','人物关系','建筑线索','读书笔记']
const paths = {
 book:'M3 4Q8 3 12 6Q16 3 21 4V20Q16 19 12 21Q8 19 3 20ZM12 6V21',
 list:'M8 5H21M8 12H21M8 19H21M3 5H4M3 12H4M3 19H4',
 people:'M15 21v-2a6 6 0 0 0-12 0v2M13 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0M17 4a3 3 0 0 1 0 6m0 4q5 1 5 7',
 house:'M3 21h18M5 21V5l10-2v18M15 9h5v12M9 8h2m-2 4h2m-2 4h2',
 note:'M5 3H20V21H5ZM3 7H7M3 12H7M3 17H7M11 8H16M11 12H15',
 search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21',
 mark:'M5 3H19V21L12 16L5 21Z'
}
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[key]}"/></svg>`
const tabIcons = ['book','list','people','house','note']
const saved = new Set(JSON.parse(localStorage.fountainheadSaved || '[]'))
const partLabel = v => '第'+'一二三四'[v]+'部'
const num = i => String(i).padStart(2,'0')
const chapters = readings.map(([page,title,story,analysis],i)=>{
 const v=volumes.findLastIndex(([start])=>start<=i)
 const n=i ? i-volumes[v][0]+1 : 0
 const part=i ? partLabel(v) : '序言'
 const id=i ? `${part} · 第 ${n} 章` : '再版序言'
 const end=(readings[i+1]?.[0]||1198)-1
 return {i,v,n,id,part,title,story,analysis,page,end,range:`PDF ${page}–${end} 页`}
})
const labels=[...tabs]
chapters.forEach(({i,id,title})=>labels[10+i]=id+' · '+title)
const valid=i=>Number.isInteger(i)&&i>=0&&i<chapters.length
function current(){
 const n=Number(localStorage.fountainheadLast)
 return valid(n)?n:0
}
const chapterRef=i=>`<button onclick="go(1,${i})">${chapters[i].id}</button>`
const refs=list=>`<div class="refs">${list.map(chapterRef).join('')}</div>`
function toc(){
 return chapters.map(({i,n,title,v})=>
   (n===1?`<div class="part">${partLabel(v)}　${volumes[v][1]}</div>`:'')+
   `<button class="${i===current()?'on':''}" onclick="go(1,${i})"><em>${i?num(n):'序'}</em>${title}</button>`
 ).join('')
}
function jump(j){
 $('#item'+j).scrollIntoView({block:'start'})
}
function overview(){
 side.innerHTML=`<b>四部导读</b>${volumes.map(([start,name],v)=>
  `<button onclick="jump(${v})"><em>${['一','二','三','四'][v]}</em>${name}</button>`).join('')}
  <hr><button class="green" onclick="finder('catalog')">${icon('list')}完整章节目录</button>
  <p class="muted">${edition}</p>
  <a class="pdf-save" download="源泉.pdf" href="books/fountainhead.pdf">下载原书 PDF（3.74 MB）</a>`
 article.innerHTML=`<div class="opener"><h2>全书导读</h2><div class="meta">二十五周年再版序言　·　四部 59 章</div>
  <p class="lead">${lead}</p></div>`+
  volumes.map(([start,name,question,description],v)=>{
   const end=(volumes[v+1]?.[0]||chapters.length)-1
   return `<section class="essay" id="item${v}"><div class="label">${partLabel(v)} · ${name}</div>
    <h3>${question}</h3><p>${description}</p><button class="green" onclick="go(1,${start})">${icon('book')}阅读${partLabel(v)} · 共 ${end-start+1} 章</button></section>`
  }).join('')+`<button class="start" onclick="go(1,0)">阅读再版序言</button>`
}
function readChapter(i){
 const {id,v,n,title,range,story,analysis}=chapters[i]
 side.innerHTML='<b>章节目录</b>'+toc()
 article.innerHTML=`<div class="row"><div class="label">${i?partLabel(v)+' · '+volumes[v][1]:'序言'}</div>
 <button class="mark" onclick="mark(${i})"></button></div>
 <h2 class="chapter-title">${title}</h2>
 <div class="meta"><span>${i?'第 '+n+' 章':'再版序言'}</span><a class="pdf-page" href="fountainhead-pdf.html#page=${chapters[i].page}" aria-label="阅读原书，${range}">${range}</a><span>${i+1} / ${chapters.length} 篇</span></div>
 <div class="range" aria-hidden="true"><div style="width:${100*(i+1)/chapters.length}%"></div></div>
 <div class="chapter-text"><p>${story}</p><h3>精读解析</h3><p>${analysis}</p></div>
 <div class="pager">
 ${i?`<button onclick="go(1,${i-1})">${i===1?'再版序言':'上一章'}</button>`:'<button onclick="go(0)">全书导读</button>'}
 <button onclick="finder('catalog')">章节目录</button>
 ${i===chapters.length-1?'<button class="next" onclick="go(4)">整理笔记</button>':
 `<button class="next" onclick="go(1,${i+1})">${chapters[i+1].n===1?chapters[i+1].part:'下一章'}</button>`}
 </div>`
 paintMark(i)
}
function paintMark(i){
 $('.mark').setAttribute('aria-pressed',String(saved.has(i)))
 $('.mark').innerHTML=icon('mark')+(saved.has(i)?'已收藏':'收藏')
}
function mark(i){
 if(saved.has(i))saved.delete(i)
 else saved.add(i)
 localStorage.fountainheadSaved=JSON.stringify([...saved])
 paintMark(i)
}
function guide(t){
 const entries=t===2?people:buildings
 const intro=t===2?'同一张图纸，在老师、同行、雇主和评论家手里，会得到怎样不同的评价？':'从一间书房读到一座摩天大厦。沿着七处建筑，看看洛克怎样安排光线、空间和人与人之间的距离。'
 side.innerHTML='<b>'+tabs[t]+'</b>'+entries.map(([name],j)=>`<button onclick="jump(${j})">${name}</button>`).join('')
 article.innerHTML=`<div class="opener"><h2>${tabs[t]}</h2><p class="lead">${intro}</p><p class="muted">涉及后续情节，可点选章号回看对应解读。</p></div>`+
 entries.map(([name,topic,description,list],j)=>`<section id="item${j}" class="essay">
 <div class="label">${topic}</div><h3>${name}</h3><p>${description}</p>${refs(list)}</section>`).join('')
}
function notebook(){
 side.innerHTML=`<b>我的收藏（${saved.size}）</b>`+(chapters.filter(c=>saved.has(c.i)).map(c=>
 `<button onclick="go(1,${c.i})">${c.title}</button>`).join('')||'<p class="muted">在逐章精读里点击「收藏」，即可在这里重读。</p>')+
 '<hr><button class="green" onclick="go(1,current())">继续阅读《源泉》</button>'
 article.innerHTML=`<h2>读书笔记</h2><label for="journal"><b>我的摘记</b></label>
 <textarea id="journal" placeholder="哪一刻你认同洛克？哪一刻你想反驳他？"></textarea>
 <button class="start" onclick="download()">导出 Markdown</button>
 <p class="muted">本书笔记仅保存在当前浏览器或应用中。导出文件含全部解读、收藏标记、划线和摘记。</p>
 <div id="clips"></div>`
 $('#journal').value=localStorage.fountainheadJournal||''
 $('#journal').oninput=e=>localStorage.fountainheadJournal=e.target.value
}
function download(){
 const essay=([name,topic,description,list])=>`### ${name} · ${topic}\n\n${description}\n\n相关章节　${list.map(i=>chapters[i].id).join('、')}`
 const md=['# 源泉 · 安·兰德｜体验此生',edition,'## 全书导读',lead,
 ...volumes.map(([,name,q,d],v)=>`### ${partLabel(v)} · ${name}\n\n${q}\n\n${d}`),
 '## 逐章精读',...chapters.map(c=>`### ${c.id} · ${c.title}${saved.has(c.i)?' ★':''}\n\n${c.range}\n\n${c.story}\n\n**精读解析**\n\n${c.analysis}`),
 '## 人物关系',...people.map(essay),'## 建筑线索',...buildings.map(essay),...exportClips(),
 '## 我的摘记',localStorage.fountainheadJournal||''].join('\n\n')
 if(window.webkit?.messageHandlers?.saveMarkdown)return window.webkit.messageHandlers.saveMarkdown.postMessage(md)
 if(window.ReaderAndroid)return window.ReaderAndroid.exportNotes(md)
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}))
 a.download='源泉-体验此生.md'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1200)
}

function finder(mode){
 const onlySaved=mode==='saved',catalog=mode==='catalog'
 $('#find-title').textContent=onlySaved?'我的收藏':catalog?'章节目录':'搜索《源泉》'
 field.hidden=onlySaved||catalog
 field.value=''
 const filters=$('#parts')
 filters.hidden=onlySaved||!catalog
 filters.innerHTML=['全部','第一部','第二部','第三部','第四部'].map((s,j)=>
  `<button data-part="${j-1}">${s}</button>`).join('')
 const results=$('#results')
 function filter(v=-1){
  const key=field.value.trim().toLowerCase().replace(/\s+/g,'')
  const p=key.match(/^(?:pdf)?第?(\d+)页?$/)
  filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.part===v)))
  results.innerHTML=chapters.filter(c=>{
   if(onlySaved)return saved.has(c.i)
   if(v>=0)return c.v===v
   if(p)return c.page<=Number(p[1])&&Number(p[1])<=c.end
   return [c.id,volumes[c.v]?.[1],c.title,c.story,c.analysis].join('').toLowerCase().replace(/[ ·]/g,'').includes(key.replaceAll('·',''))
  }).map(c=>`<button class="hit" data-id="${c.i}" onclick="go(1,${c.i})"><span>${c.id}　${c.range}</span>${c.title}</button>`).join('')||
   (onlySaved?'<p>还没有收藏。打开章节后，点击「收藏」即可。</p>':'<p>没有找到对应的章节。请换个关键词，或输入 4 到 1197 之间的页码。</p>')
  results.scrollTop=0
 }
 filters.querySelectorAll('button').forEach(b=>b.onclick=()=>filter(+b.dataset.part))
 field.oninput=()=>filter()
 filter()
 dialog.showModal()
 if(catalog)results.querySelector(`[data-id="${current()}"]`)?.scrollIntoView({block:'center'})
 if(mode==='search')field.focus()
}
function go(t,i=0){
 // Shared notes send the chapter-specific view identifier back here.
 if(t>=10){i=t-10;t=1}
 dialog.close()
 const hash=`#${t}-${i}`
 if(location.hash===hash)render()
 else location.hash=hash
}
function render(first=false){
 dialog.close()
 editor.close()
 let [t,i]=location.hash.slice(1).split('-').map(Number)
 if(!tabs[t])t=0
 if(!valid(i))i=0
 if(t===1)localStorage.fountainheadLast=String(i)
 const last=current()
 $('#read').innerHTML=icon('book')+(last?'继续阅读<span class="resume-detail">· '+chapters[last].part+' '+chapters[last].n+' 章</span>':'开始精读')
 $('#read').onclick=()=>go(1,last)
 $('nav div').innerHTML=tabs.map((s,j)=>
  `<button ${t===j?'class="active" aria-current="page"':''} onclick="go(${j},${j===1?last:0})">${icon(tabIcons[j])}${s}</button>`).join('')
 $('main').classList.toggle('has-chapter',t===1)
 if(t===0)overview()
 if(t===1)readChapter(i)
 if(t===2||t===3)guide(t)
 if(t===4)notebook()
 document.title=(t===1?chapters[i].id+' · ':'')+'源泉 · 体验此生'
 if(!first||location.hash)scrollTo(0,Math.round($('.hero').getBoundingClientRect().bottom+scrollY))
 side.scrollTop=0
 bindNotes(t===1?10+i:t)
 if(t===1&&side.clientHeight)side.scrollTop=Math.max(0,$('aside .on').offsetTop-side.clientHeight*.4)
}
$('#search').insertAdjacentHTML('afterbegin',icon('search'))
$('#saved').insertAdjacentHTML('afterbegin',icon('mark'))
$('#search').onclick=()=>finder('search')
$('#saved').onclick=()=>finder('saved')
onhashchange=()=>render()
render(true)
if('serviceWorker' in navigator&&location.protocol!=='file:'&&!window.ReaderAndroid&&!window.webkit?.messageHandlers?.saveMarkdown){
 navigator.serviceWorker.register('./sw.js').catch(err=>console.warn('离线缓存未就绪',err))
}
