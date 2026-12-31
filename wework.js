const $=s=>document.querySelector(s), article=$('article'),side=$('aside'),findBox=$('#find')
const tabs=['总览','逐章导读','行业对照','成本测算','我的笔记','来源']
const labels=[...tabs], num=i=>String(i).padStart(2,'0'), title=i=>i?'第 '+i+' 章 · '+cases[i][0]:'序言'
const saved=new Set(JSON.parse(localStorage.weworkSaved||'[]'))
const sources=[
['豆瓣阅读 · 中文版目录与出版信息','https://read.douban.com/ebook/392210685/'],
['得到 · 简体中文试读入口','https://www.dedao.cn/ebook/detail?id=gO8xJGVarB2qEQoplXvY14JRbVdnz0zp453jPmyDANKge8O65LG7Mk9xZYk69Zry'],
['Hachette · 英文版书目','https://www.hachette.co.uk/titles/reeves-wiedeman/billion-dollar-loser-the-epic-rise-and-fall-of-wework/9781529385069/'],
['Bookey · 英文分章梗概（PDF）','https://cdn.bookey.app/files/pdf/book/en/billion-dollar-loser.pdf'],
['SuperSummary · 全书情节梳理','https://www.supersummary.com/billion-dollar-loser/summary/'],
['The New Republic · 独立书评','https://newrepublic.com/article/160299/wework-book-review-billion-dollar-loser-rise-fall-adam-neumann'],
['The We Company · 2019 年 S-1 修订稿','https://www.sec.gov/Archives/edgar/data/1533523/000119312519244329/d804478ds1a.htm'],
['CoreWeave · 2025 年 10-K 年报','https://www.sec.gov/Archives/edgar/data/1769628/000176962826000104/crwv-20251231.htm'],
['Alphabet · 2026 年第二季度电话会','https://abc.xyz/investor/events/event-details/2026/2026-Q2-Earnings-Call-2026-GgTAq7Is0z/default.aspx'],
['IFR · World Robotics 2026','https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally'],
['BMW · 斯帕坦堡与莱比锡工厂试点','https://www.bmwgroup.com/en/news/general/2026/humanoid-robot-in-leipzig.html'],
['Agility Robotics · GXO 物流周转箱案例','https://www.agilityrobotics.com/content/digit-moves-over-100k-totes'],
['Google DeepMind · Gemini Robotics-ER 1.6 图 2','https://deepmind.google/blog/gemini-robotics-er-1-6/']]
const cite=n=>`<a target="_blank" rel="noopener noreferrer" href="${sources[n][1]}">${sources[n][0]} ↗</a>`
const phases=['起点 · 谁为共享付费','扩张 · 谁在承担固定支出','组织 · 谁能纠正错误','上市 · 谁为承诺买单']
const scope='本篇依据中文版目录、公开分章梗概、书评与公司披露编写，未取得全书正文。章节解读、行业类比与测算为本站分析，未经原书逐页校核。'
const studies=[
['租约与算力｜两端的期限要一起看','截至 2019 年 6 月末，WeWork 已签租约对应的未来最低付款义务约 472 亿美元，未折现。6 月初会员协议平均承诺期刚超过 15 个月。前者跨越多年，不能拿它直接减一年收入，更不能把它与约 470 亿美元的公司估值混为一谈。','CoreWeave 披露，2025 年超过 98% 的收入来自承诺型合同。这是一个重要差别。若客户也承诺付费，空置风险就有不同分配。仍要问少数客户能否履约、机房能否按期交付，以及旧卡在合同到期后能否找到新买方。','把未来十二个月的不可撤销付款与已签约最低回款逐月配对。对最大客户单独做延迟情景，观察缺口出现在哪个月。',[6,7],7],
['训练规模｜模型变强后，利润去了哪里','Alphabet 在 2026 年二季度电话会上讨论了自建产能、短期外部供给以及折旧和能源成本。自建降低长期单位成本的前提，是需求能持续填满这些机器。','设两款智能体每百单分别花 80 元和 120 元推理费，需人工修正 20 单和 5 单，每单修正 6 元。若修正后均合格，总成本分别为 200 元和 150 元。推理更贵的方案反而省了四分之一。若人工成本降到 2 元，排序就会逆转。','在同一组工单上做盲评。以上是假设算例，比较时还要把未成功任务、等待和重试算进分母或成本。',[8],14],
['工业机器人｜装机量能说明多少','IFR 在 2026 年报告中披露，2025 年全球工厂新增安装工业机器人超过 60 万台，在役约 500 万台。前者是一年流量，后者是历年存量。两者都不能直接当成人形机器人销量。','宝马披露 Figure 02 在美国工厂约十个月内搬运超过九万件零件，参与超过三万辆 X3 的生产，运行约 1,250 小时。这里的任务是取放钣金件。整车数量反映产线覆盖范围，不能解释为一台机器独立装配了三万辆车。','对照固定机械臂、专机与人形方案，把换线时间、工位改造和每千件人工干预计入同一张报价表。',[9,10],3],
['仓储搬运｜累计十万次还缺哪几个数字','Agility Robotics 报告 Digit 在 GXO 的一个物流站点累计搬运超过十万只周转箱。累计次数说明任务确实重复发生，公开里程碑本身没有给出完整的客户收益表。','设每次搬运节约 20 秒，十万次对应约 556 小时的理论节约。若这些时间分散在不同班次，客户可能根本无法减少一个班次。反过来，若搬运堵住整条线，消除等待的收益也可能更高。','请客户提供改造前后的每班合格箱数、人员排班、故障等待和上下游空闲时间。20 秒是示例参数。',[11],17],
['四足巡检｜仪表读准了，任务就成功了吗','DeepMind 的仪表读取评测中，Gemini Robotics-ER 1.6 的成功率为 86%，加入智能视觉工具后为 93%。该文以 Spot 采图说明应用背景。这个分数只描述指定读表评测，不能直接写进整站巡检合同。','假设到位率 98%，到位后图像合格率 95%，合格图的读表正确率 93%，正确结果的上传率 99%。四项条件概率连乘约为 85.7%。这是示意流程，现场应从同一批任务逐步计数，按表型、反光和夜间工况拆分。','对轮足和纯足机型使用同一站点清单。每个点位保留到位时间、原图、读数、置信度、复核与工单结果，漏报和误报分开统计。',[12],6]]
const ref=i=>`<button class="green" onclick="go(1,${i})">↗ ${title(i)}</button>`
const line=i=>`<button class="chapterLink" onclick="go(1,${i})"><b>${num(i)}</b><span>${cases[i][0]}<i>${cases[i][1]}</i></span>${saved.has(i)?'★':'→'}</button>`
const home=()=>`<span class="label">全书导览　/　序言 + 24 章</span><h2>灵活性卖给了客户，风险留给了谁？</h2><p class="lead">创业团队愿意为随时增减工位付钱。房东却希望租客一次签很多年。WeWork 把两种愿望接到了一起。只要空置很少、装修回本够快，这门生意就能成立。问题出在扩张早于验证。</p>
<h3>先把两本书放在一起读</h3><p><a href="./">《思维机器》</a>里，开发者写成的软件可以在更多相容的芯片上运行。WeWork 开第十栋楼，却仍得再租一栋、装修一栋。对机器人公司，最有用的问题是把一台设备拆开看。控制算法与故障数据可以复用多少？机身、部署和售后又必须再付多少次？</p>
<h3>三次转折</h3><p>从旧厂房到格兰街，创始人验证了小团队对灵活空间的需求。从门店到社区、住宅与学校，品牌扩展得比运营能力快。软银的大额资金方案缩水后，上市文件把租约、关联交易与亏损放到了同一张桌上。上市搁置，筹钱的时限重新决定了谈判权。</p>
<div class="think"><b>带着一张订单读</b><p>选一台已经交付的机器人。抄下客户愿意付费的结果、公司不能取消的支出，以及第二台能省掉的工作。读到最后，检查三张清单能不能相互解释。</p></div>
<p class="note">${scope} <a href="#5">查看依据</a></p><h3>选章阅读</h3>${cases.map((c,i)=>(i%6===1?'<h3>'+phases[(i-1)/6]+'</h3>':'')+line(i)).join('')}`
function chapter(i){
 const [name,h,b,a,r,q]=cases[i]
 return `<div class="reading" id="ch${i}"><span class="label">${i?phases[Math.floor((i-1)/6)]:'开篇'}　/　${num(i)} · 24</span>
 <h2>${title(i)}</h2><p class="lead">${h}</p><p>${b}</p>
 <button class="green" onclick="toggle(${i},this)">${saved.has(i)?'★ 已收藏':'☆ 收藏本章'}</button>
 <h3>读到这里</h3><p>${commentary[i]}</p><h3>AI 产品</h3><p>${a}</p><h3>具身智能</h3><p>${r}</p><div class="think"><b>复盘问题</b><p>${q}</p></div>
 <p class="note">公开资料导读 · 行业部分为本站延伸　<a href="#5">资料说明</a></p></div>
 <div class="rail"><button onclick="go(1,${Math.max(0,i-1)})" ${i?'':'hidden'}>← 上一章</button><button onclick="finder(false)">目录</button><button onclick="${i<24?'go(1,'+(i+1)+')':'go(2)'}">${i===24?'行业对照':'下一章'} →</button></div>`
}
function toggle(i,btn){
 if(saved.has(i)) saved.delete(i);else saved.add(i)
 localStorage.weworkSaved=JSON.stringify([...saved])
 btn.textContent=saved.has(i)?'★ 已收藏':'☆ 收藏本章'
}
function finder(only){
 findBox.querySelector('h2').textContent=only?'我的收藏':'全书目录与搜索'
 const field=findBox.querySelector('input')
 field.value='';field.hidden=only
 field.oninput=()=>{
 const key=field.value.trim().toLowerCase()
 $('#results').innerHTML=cases.map((c,i)=>(!only||saved.has(i))&&(title(i)+num(i)+commentary[i]+c.join(' ')).toLowerCase().includes(key)?line(i):'').join('')+
 (only?'':studies.map((s,i)=>s.join(' ').toLowerCase().includes(key)?`<button class="chapterLink" onclick="go(2,${i})">行业 · ${s[0]}</button>`:'').join(''))||'<p>暂无匹配内容</p>'
 }
 field.oninput();findBox.showModal();$('#results').scrollTop=0;findBox.scrollTop=0
}
function industry(){
 return '<span class="label">书外研究　/　2026.12</span><h2>同样扩张，谁在为闲置付费？</h2>'+studies.map(([h,b,a,r,refs,i],j)=>`<section id="study${j}"><h3>${j+1}　${h}</h3><p>${b}</p><p>${a}</p><div class="think"><b>验证方法</b><p>${r}</p></div><p class="note">${refs.map(cite).join('<br>')}</p>${ref(i)}</section>`).join('')+'<p><button class="start" onclick="go(3)">测算一条巡检路线 →</button></p>'
}

const fields=[['整机投入（元）',120000],['部署投入（元）',24000],['使用月数',36],['每月固定运维（元）',2000],['每月计划任务数',600],['合格率（%）',90],['每次尝试成本（元）',2],['每次接管成本（元）',15],['接管占比（%）',10],['每次合格收入（元）',18]]
function calculator(){
 return `<h2>巡检一趟，赚多少？</h2><p>假设按验收合格的任务收款。填入一台机器的月度计划，看看空置、人工接管和交付成本如何改变结果。默认值均为教学假设。</p>
 <div class="calc">${fields.map(([k,v],i)=>`<label>${k}<input type="number" min="${i===2?1:0}" ${[5,8].includes(i)?'max="100"':''} step="${[2,4].includes(i)?1:'any'}" value="${v}" required></label>`).join('')}<output aria-live="polite"></output><button class="green" onclick="resetCalc()">恢复示例</button></div>
 <h3>怎么算</h3><p>月固定成本 =（整机 + 部署）÷ 使用月数 + 月固定运维。每次尝试都发生能耗与推理费，接管再加人工费。把每月总成本除以合格数，可得每次合格成本。接管后验收通过的任务也可计入合格，但要另报自主完成率。</p>
 <p>保本任务量按每次尝试的预期贡献计算，向上取整。结果未计资金成本、税费、残值和跨站增配人员。固定成本分摊后的月结余不等于当月现金流。</p>${ref(10)}`
}
function resetCalc(){document.querySelectorAll('.calc input').forEach((el,i)=>el.value=fields[i][1]);compute()}
function compute(){
 const els=[...document.querySelectorAll('.calc input')],out=$('output')
 if(els.some(el=>!el.validity.valid)){out.textContent='请填入有效数值，比例在 0 到 100 之间，使用月数与任务数取整数。';return}
 const [m,d,t,f,n,p,v,u,r,price]=els.map(x=>x.valueAsNumber)
 const fixed=(m+d)/t+f,variable=v+u*r/100,fee=p*price/100-variable
 const fmt=x=>x.toLocaleString('zh-CN',{maximumFractionDigits:2})
 const margin=x=>fmt(x*fee-fixed)
 out.innerHTML=`每次合格成本　<b>${p*n?fmt((fixed+variable*n)/(n*p/100))+' 元':'暂无合格任务'}</b><br>预计月合格　${fmt(n*p/100)} 次<br>月结余　<b>${margin(n)} 元</b><br>每月保本　${fee>0?Math.ceil(fixed/fee)+' 次尝试':fixed===0&&fee===0?'收支相等':'增加任务量无法盈利'}<br>任务量降至七成时，月结余 ${margin(n*.7)} 元`
}
function notebook(){return '<h2>我的笔记</h2><p class="note">本书的笔记和收藏只保存在当前浏览器。导出包含全部章节导读、行业分析和个人摘记。</p><textarea aria-label="全书摘记" placeholder="记录你的判断与现场数据…" id="journal"></textarea><p><button class="start" onclick="download()">导出 Markdown</button></p><div id="clips"></div>'}
function download(){
 const md=['# 亿万负翁 · 体验此生读书笔记',scope,...cases.map((c,i)=>'## '+title(i)+(saved.has(i)?' ★':'')+'\n\n'+[c[1],c[2],commentary[i],...c.slice(3)].map((v,j)=>['','','读到这里　','AI 产品　','具身智能　','复盘问题　'][j]+v).join('\n\n')),...studies.map(s=>'## '+s.slice(0,4).join('\n\n')),'## 资料来源',...sources.map(s=>s.join('　')),...exportClips(),'## 全书摘记',localStorage.weworkJournal||''].join('\n\n')
 if(window.webkit?.messageHandlers?.saveMarkdown)return window.webkit.messageHandlers.saveMarkdown.postMessage(md)
 if(window.ReaderAndroid)return window.ReaderAndroid.exportNotes(md)
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));a.download='亿万负翁-体验此生.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1200)
}
function refs(){
 return `<h2>版本与资料说明</h2><p>里夫斯·维德曼著，英文版 2020 年出版。简体版由北京联合出版有限公司于 2022 年出版，ISBN 9787559658111。</p><p>${scope}</p>
 <p>按中文目录保留序言及 24 个编号章节。英文分章梗概把序言算作第一节，因此中文第 1 至 24 章分别对应梗概第 2 至 25 节。推荐序、作者记与致谢未作正文解读。英文梗概为二手材料，具体措辞与情节归属以正版书为准。</p>
 ${sources.map((s,i)=>(['书目与正版阅读','','','情节对照','','','公司披露与行业资料'][i]?'<h3>'+['书目与正版阅读','','','情节对照','','','公司披露与行业资料'][i]+'</h3>':'')+'<p>'+cite(i)+'</p>').join('')}
 <p class="note">公司案例为公开披露或厂商自报，文中推演不代表实测收益。外部链接需联网访问。</p>`
}
function go(t,i=0){
 if(t>=10){i=t-10;t=1}
 const hash='#'+t+'-'+i
 if(location.hash===hash)render();else location.hash=hash
}
function render(first=false){
 findBox.close();editor.close()
 let [t,i]=location.hash.slice(1).split('-').map(Number)
 if(!tabs[t])t=0
 if(!cases[i])i=0
 if(t===1)localStorage.weworkLast=i
 let last=Number(localStorage.weworkLast)||0
 if(!cases[last])last=0
 $('#read').textContent=last?'继续阅读 · 第 '+last+' 章':'从序言开始　→'
 $('#read').onclick=()=>go(1,last)
 $('nav div').innerHTML=tabs.map((s,j)=>`<button class="${j===t?'active':''}" onclick="go(${j},${j===1?last:0})">${s}</button>`).join('')
 article.innerHTML=[home,chapter,industry,calculator,notebook,refs][t](i)
 side.innerHTML='<b>亿万负翁 · 里夫斯·维德曼</b><p class="note">公开资料导读　/　2022 简体版</p>'+
 (t===1?cases.map((c,j)=>`<button class="${j===i?'on':''}" onclick="go(1,${j})"><em>${num(j)}</em>${c[0]}</button>`).join(''):'<button onclick="finder(false)">查看全书目录 →</button>'+studies.map((s,j)=>`<button onclick="go(2,${j})">${s[0].split('｜')[0]} →</button>`).join('')+'<hr><button onclick="go(3)">巡检成本测算 →</button>')
 if(t===3){$('.calc').oninput=compute;compute()}
 if(t===4){$('#journal').value=localStorage.weworkJournal||'';$('#journal').oninput=e=>localStorage.weworkJournal=e.target.value}
 document.title=(t===1?title(i):tabs[t])+' · 亿万负翁 · 体验此生'
 if(!first||location.hash){
 const dest=t===2&&studies[i]&&i?$('#study'+i):$('main')
 scrollTo(0,scrollY+dest.getBoundingClientRect().top-$('nav').offsetHeight-8)
 }
 labels[10+i]=title(i)
 bindNotes(t===1?10+i:t)
 if(t===1&&innerWidth>900)side.scrollTop=Math.max(0,side.querySelector('.on').offsetTop-130)
}
function tower(){
 let lines=''
 for(let b=0;b<8;b++){
  let h=[140,240,360,284,422,323,196,265][b],x=b*76
  lines+=`<g transform="translate(${x} ${450-h}) skewY(${b%2?-18:18})"><rect width="76" height="${h+80}" fill="${b%2?'#271f1a':'#161917'}" stroke="#c98653"/>`
  for(let y=12;y<h+60;y+=17)for(let j=0;j<5;j++){
   const v=(y*73+j*47+b*31+y*j)%19
   lines+=`<rect x="${j*14+4}" y="${y}" width="11" height="11" fill="${v<4?'#ffd59b':v<7?'#e28c50':'#835333'}" opacity="${v<7 ? .89 : .3}"/>`
  }
  lines+='</g>'
 }
 $('#sky').innerHTML=`<svg viewBox="0 0 608 430" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${lines}</svg>`
}
tower()
onhashchange=()=>render()
render(true)
if('serviceWorker' in navigator&&location.protocol!=='file:'&&!window.ReaderAndroid&&!window.webkit?.messageHandlers?.saveMarkdown) navigator.serviceWorker.register('./sw.js').catch(()=>{})

