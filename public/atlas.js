import {campus,wireCampus,campusSearch,campusLink} from './bnu.js'
import {boardPage,wireFeedback,postForm,bubble} from './forum.js'
import {experiment,wireFigures} from './slices.js'
import {lab,defs,wireLabs} from './diagrams.js'
import {paths,checks} from './paths.js'
import {courses,init} from './data.js'
import {logo,picture,knot} from './art.js'
import {tutor} from './tutor.js'
const icons={book:'M12 6Q6 3 2 5V20Q6 18 12 21Q18 18 22 20V5Q18 3 12 6V21',grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',list:'M3 5H5M3 12H5M3 19H5M9 5H21M9 12H21M9 19H21',star:'M6 3H18Q19 3 19 4V21L12 16L5 21V4Q5 3 6 3Z',search:'M17 10.5A6.9 6.9 0 1 1 3.2 10.5A6.9 6.9 0 1 1 17 10.5ZM15.5 15.5L21 21',ai:'M10 4Q10.7 12 18 13Q10.7 14 10 22Q9 14 2 13Q9 12 10 4ZM18 1Q18.4 5 22 5.5Q18.4 6 18 10Q17.5 6 14 5.5Q17.5 5 18 1Z',x:'M6 6L18 18M6 18L18 6',check:'M3 12L9 18L21 5',layers:'M12 2L22 7L12 12L2 7ZM2 12L12 17L22 12M2 17L12 22L22 17',time:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12ZM12 7V12L16 14',down:'M6 10L12 16L18 10'}
const icon=(n,fill=false)=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[n]+'"/></svg>'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
let state={saved:[],done:[],last:{},view:'grid'},mem=true
try{Object.assign(state,JSON.parse(localStorage.getItem('math-room-1')||'{}'))}catch{mem=false}
function save(){try{localStorage.setItem('math-room-1',JSON.stringify(state))}catch{mem=false}}
let cat='全部课程',ctx,course,page,chosen=''
let root=$('#atlas')
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const tex=(s,displayMode=false)=>katex.renderToString(s,{displayMode,throwOnError:false,trust:false,maxExpand:500,maxSize:12,strict:false})
const rich=s=>String(s||'').split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g).map((t,i)=>i%2?tex(t.startsWith('$$')?t.slice(2,-2):t.slice(1,-1),t.startsWith('$$')):esc(t).replaceAll('\n','<br>')).join('')
const nav=[['home','课程总览'],['bnu','高校资料'],['history','学习记录'],['saved','我的收藏'],['books','教材书架'],['feedback','反馈广场']]
const style=c=>'style="--accent:'+c.color+';--wash:'+c.bg+'"'
const count=c=>c.lessons.filter(l=>state.done.includes(l.key)).length
function header(){
return '<header><div class="wrap bar"><a class="brand" href="#home">'+logo()+'数学研习室</a><nav>'+nav.map(([h,l])=>'<a class="'+(h===(course?'home':page)?'active':'')+'" href="#'+h+'">'+(h==='feedback'?bubble:'')+l+'</a>').join('')+'</nav><div class="actions"><button class="icon" aria-label="搜索" data-search>'+icon('search')+'</button><button class="ai" data-ai>'+icon('ai')+'AI 助教</button></div></div></header>'}
const mark=(key)=>'<button class="icon mark" aria-label="'+(state.saved.includes(key)?'取消收藏':'收藏')+'" aria-pressed="'+state.saved.includes(key)+'" data-mark="'+key+'">'+icon('star',state.saved.includes(key))+'</button>'
const card=c=>'<article class="card" '+style(c)+'><a href="#'+c.id+'"><div class="pic">'+picture(c.id)+'</div><div class="info"><h2>'+c.name+'</h2><p>'+c.q+'</p><div class="meta">'+icon("book")+(c.extension?'专题导读 · ':'')+c.groups.length+(part(c)?' 单元':' 章')+'<span>·</span>'+c.lessons.length+' 节'+(count(c)?'<strong>已学 '+count(c)+' 节</strong>':'')+'</div></div></a>'+mark(c.id)+'</article>'
function gallery(){
const items=courses.filter(c=>location.hash!=='#home/ustc'||c.extension)
$('#filters').innerHTML=['全部课程','基础课程','分析与方程','代数与数论','概率统计','几何与拓扑','计算与应用','师范实践'].filter(t=>t==='全部课程'||items.some(c=>c.cat===t)).map(t=>'<button data-cat="'+t+'" aria-pressed="'+(cat===t)+'">'+t+'</button>').join('')
let cs=items.filter(c=>cat==='全部课程'||c.cat===cat)
$('#total').textContent='共 '+cs.length+' 门课程'
$('#grid').className=state.view
$('#grid').innerHTML=cs.map(card).join('')
all('[data-view]').forEach(b=>b.setAttribute('aria-pressed',state.view===b.dataset.view))}
function home(){
if(location.hash==='#home/ustc')cat='全部课程'
return '<section class="hero"><div class="wrap"><div class="intro"><div class="eyebrow">UNDERGRADUATE MATHEMATICS</div><h1>'+(location.hash==='#home/ustc'?'中科大专题导读':'本科数学课程集')+'</h1><p>'+(location.hash==='#home/ustc'?'<a class="link" href="#home">全部课程</a>　/　<a class="link" href="#bnu/ustc">中科大试卷</a>　·　本站选编的入门专题':'从问题出发，沿着定义、定理与证明，读懂每门课的内在脉络。')+'</p><button class="search" data-search>'+icon('search')+'搜索课程、知识点或高校资料…<kbd>/</kbd></button></div><canvas id="knot" aria-label="三叶结参数曲面的网格图"></canvas></div></section><main class="wrap"><div class="tools"><div id="filters"></div><div class="views"><span id="total"></span><button class="icon" aria-label="网格视图" data-view="grid">'+icon('grid')+'</button><button class="icon" aria-label="列表视图" data-view="list">'+icon('list')+'</button></div></div><div id="grid"></div></main>'}
const crumb=(c,l)=>'<div class="bread"><a href="#home">课程总览</a>　/　'+(l?'<a href="#'+c.id+'">'+c.name+'</a>　/　<a href="'+chapterUrl(c,l.g)+'">'+c.groups[l.g].name+'</a>':c.name)+'</div>'
const row=(l,meta=false)=>'<div class="row"><a href="#'+l.key+'"><i class="num '+(state.done.includes(l.key)?'ok':'')+'">'+(state.done.includes(l.key)?icon("check"):String(l.i+1).padStart(2,'0'))+'</i><div><b>'+l.title+'</b><small>'+(meta?l.meta+'　':'')+l.question+'</small></div></a>'+mark(l.key)+'</div>'
function books(c,full=false){
 return '<section class="'+(full?'booklist':'panel shelf')+'" '+style(c)+'>'+(full?'':'<h2>教材导读</h2>')+c.books.map((b,i)=>{
 let ref='books/'+c.id+'/'+i
 return '<article class="volume" id="vol-'+i+'"><div class="ed">'+esc(b.edition)+'</div><h3>'+esc(b.title)+'</h3><p>'+esc(b.view)+'</p>'+(full?'<div class="task"><b>第一次读</b><p>'+esc(b.start)+'</p></div>':'')+
 '<details class="contents"><summary>'+icon('book')+'站内'+b.kind+' · '+b.toc.length+' 项'+icon('down')+'</summary><ol>'+b.toc.map((t,j)=>'<li><span>'+((c.id==='stats'&&i===2)||(c.id==='fa'&&i===1&&j===10)?'':String(j+1).padStart(2,'0'))+'</span>'+(c.id==='analysis'&&i===0?'<a class="link" href="'+chapterUrl(c,j)+'">'+esc(t)+'</a>':esc(t))+'</li>').join('')+'</ol><small>'+(c.intro?'本站选读建议，按学习主题组织。':'按所列版本整理，外文标题采用中文意译。')+''+(b.url?'<a rel="noopener noreferrer" target="_blank" href="'+esc(b.url)+'">来源</a>':'')+'</small></details>'+(full?'':'<a class="link" href="#'+ref+'">查看入门建议</a>')+'</article>'
 }).join('')+'</section>'
}
function bookpage(){
 let [,id]=location.hash.split('/'),c=courses.find(c=>c.id===id)||courses[0]
 return '<main class="wrap library bookpage" '+style(c)+'><h1>教材书架</h1><p>选一门课，比较不同读物的观点，展开查阅章目录或选读主题。</p><div class="booktabs">'+courses.map(v=>'<a href="#books/'+v.id+'" '+(v===c?'aria-current="page"':'')+'>'+v.name+'</a>').join('')+'</div><div class="bookhead"><h2>'+c.name+'</h2><a href="#'+c.id+'">进入课程</a></div>'+books(c,true)+'</main>'
}
function checkpoint(c,i){
 const k=c.id+'/'+i,x=checks[k]
 if(!x)return ''
 return '<section class="checkpoint" data-concept="'+k+'"><div class="ed">概念辨析</div><p>'+rich(x.q)+'</p><div class="judge">'+['是','否','还不确定'].map(a=>'<button data-judge="'+a+'" aria-pressed="false">'+a+'</button>').join('')+'</div><div class="verdict" role="status"></div></section>'
}
function roadmap(c,current){
 let items=paths[c.id].filter(x=>!current||x[2].includes(current.old))
 if(!items.length)return ''
 return '<div class="threads">'+items.map(thread=>{
 const [q,steps,ids,check]=thread,n=paths[c.id].indexOf(thread)
 return '<details class="thread" id="route-'+n+'"><summary><span>'+q+'</span><small>'+steps.length+' 问</small>'+icon('down')+'</summary><div class="dialogue"><button class="expand" data-all>展开全部解答</button>'+steps.map(([i,q,a],j)=>'<details class="follow" '+(j===0?'open':'')+'><summary><i>'+String(j+1).padStart(2,'0')+'</i><span>'+rich(q)+'</span>'+icon('down')+'</summary><div><p>'+rich(a)+'</p><a href="#'+c.original[i].key+'">'+icon('book')+c.original[i].title+'</a></div></details>').join('')+(current?.old===check?'':checkpoint(c,check))+'</div></details>'
 }).join('')+'</div>'
}
const coursesIntro={
 analysis:['从高中函数和不等式起步。先用实数的完备性保证极限存在，再从一元微积分走向级数和多元积分。',[1,'实数与极限'],[7,'完备性定理'],[8,'一元积分'],[12,'级数'],[16,'多元微分'],[21,'Fubini 与 Green']],
 algebra:['从解方程开始。把消元中不变的量解释成空间的维数，再学会给同一个变换选择合适的基。',[1,'消元'],[2,'线性映射'],[4,'多项式'],[6,'标准形'],[8,'二次型']],
 real:['先想一想黎曼积分何时失效。用点集和测度重建积分，最后再问积分与微分何时互逆。',[1,'点集'],[2,'测度'],[4,'积分'],[5,'换序'],[7,'函数空间']],
 complex:['从复数的乘法和几何意义开始。带着一元微积分的经验，看复可微怎样约束整片区域。',[1,'复平面'],[3,'积分'],[5,'解析性'],[7,'留数'],[8,'保角映射']],
 prob:['只需要先会集合运算。把一次观测能区分的结果写清楚，再用随机变量说明分布从哪里来。',[1,'σ 代数'],[2,'条件概率'],[3,'分布'],[5,'期望'],[6,'极限定理']],
 stats:['先分清随机样本和手里的观测值。用抽样分布衡量估计误差，再看怎样在控制误判概率的同时区分模型。',[1,'总体与样本'],[3,'似然'],[4,'估计'],[7,'置信区间'],[8,'检验'],[10,'回归']],
 space:['从高中坐标和向量开始。用点积、投影和正交化选坐标轴，最后靠几张截面图辨认二次曲面。',[1,'向量'],[2,'直线与平面'],[4,'二次曲线'],[5,'正交化'],[7,'二次曲面']],
 geo:['从空间曲线的速度向量出发。先区分走得快慢和弯得厉害，再把长度、角度和曲率搬到曲面上。',[1,'曲线'],[3,'曲面'],[4,'度量'],[6,'测地线'],[8,'整体几何']],
 fa:['按张恭庆、林源渠《泛函分析讲义》上册前两章学习。先用距离讨论近似，再引入算子和泛函，检验何时能解方程。',[1,'度量与完备'],[4,'赋范空间'],[6,'正交展开'],[7,'算子'],[10,'延拓与分离']],
 pde:['按 Evans 第 2、4、5 章编排。先学会从方程读出数据，再构造经典解，最后用积分形式容纳不光滑的解。',[1,'方程与数据'],[3,'Laplace 方程'],[4,'热方程'],[5,'波方程'],[6,'构造方法'],[9,'Sobolev 空间']]
}
const chapterUrl=(c,i)=>'#'+c.id+'/chapter/'+(i+1)
const part=c=>['pde','fa'].includes(c.id)
const chapterTitle=(c,g,i)=>part(c)?g.name:'第 '+(i+1)+' 章　'+g.name
const tabs=(c,view)=>'<div class="course-tabs">'+[['','按章学习'],['path','问题主线'],['lab','图解实验'],['index','定理与公式'],['practice','章节自测']].map(([id,t])=>'<a href="#'+c.id+(id?'/'+id:'')+'" '+(view===id?'aria-current="page"':'')+'>'+t+'</a>').join('')+'<a href="#books/'+c.id+'">教材导读</a></div>'
function jumpSelect(c,view='chapter'){
 return '<select aria-label="跳到指定章节" class="jump"><option value="">跳到指定章节</option>'+c.groups.map((g,i)=>'<option value="#'+c.id+'/'+view+'/'+(i+1)+'">'+chapterTitle(c,g,i)+'</option>').join('')+'</select>'
}
function overview(c,focus){
 const [intro,...units]=coursesIntro[c.id]||[c.intro,...c.groups.map((g,i)=>[i+1,g.name])]
 return '<div class="orientation"><p>'+intro+'</p><div class="milestones">'+units.map(([n,t])=>'<a href="'+chapterUrl(c,n-1)+'">'+t+'</a>').join('<span>›</span>')+'</div></div>'+
 campusLink(c)+'<div class="catalog-head"><h2>课程目录</h2><small>'+c.groups.length+(part(c)?' 单元':' 章')+' · '+c.lessons.length+' 节</small>'+jumpSelect(c)+'<button data-expand>展开全部</button></div>'+
 c.groups.map((g,i)=>{
 const done=g.ls.filter(l=>state.done.includes(l.key)).length
 return '<details id="unit-'+(i+1)+'" class="panel chapter" '+(focus===i?'open':'')+'><summary><h2>'+chapterTitle(c,g,i)+'</h2><small>'+(done?done+' / ':'')+g.ls.length+' 节</small>'+icon('down')+'</summary><p class="story">'+rich(g.intro)+'</p>'+
 (i===6&&c.id==='analysis'?'<div class="prep">先回顾　<a href="#analysis/supremum">确界原理</a>　<a href="#analysis/0">单调有界定理</a></div>':'')+
 g.ls.map(l=>row(l)).join('')+'<div class="unit-foot"><a href="#'+c.id+'/index/'+(i+1)+'">本章公式</a><a href="#'+c.id+'/practice/'+(i+1)+'">本章自测</a></div></details>'}).join('')
}
function catalog(c){
 const last=c.lessons.find(l=>l.key===state.last[c.id]?.key)
 const [,route,n]=location.hash.split('/')
 const view=['lab','path'].includes(route)?route:''
 const focus=route==='chapter'&&c.groups[n-1]?n-1:last?.g||0
 const tools='<section class="panel links"><button data-compose>'+bubble+'反馈本课程</button><button data-search>'+icon('search')+'搜索本课程</button><button data-ai>'+icon('ai')+'向 AI 助教提问</button><a href="#'+c.id+'/index">'+icon('layers')+'定理与公式索引</a><a href="#'+c.id+'/practice">'+icon('check')+'章节自测</a><a href="#books/'+c.id+'">'+icon("book")+'教材书架</a>'+special(c)+'</section>'
 const outline='<div class="panel quicktoc"><h3>章节导航</h3>'+c.groups.map((g,i)=>'<a href="'+chapterUrl(c,i)+'" '+(i===focus?'aria-current="location"':'')+'><i>'+String(i+1).padStart(2,'0')+'</i>'+g.name.split(' · ').at(-1)+'</a>').join('')+'</div>'
 const hero='<section class="cover course-cover"><div><div class="eyebrow">'+c.en.toUpperCase()+'</div><h1>'+c.name+'</h1><p>'+c.q+'</p><a class="primary" href="#'+(last||c.lessons[0]).key+'">'+(last?'继续学习':'开始学习')+'</a><span class="done">已学 '+count(c)+' / '+c.lessons.length+' 节</span></div><div class="pic">'+picture(c.id)+'</div></section>'
 const body=view==='path'?'<h2 class="route-title">问题主线</h2>'+roadmap(c):view==='lab'?lab(c)+(c.id==='analysis'?experiment('slice')+experiment('ring'):''):overview(c,focus)
 return '<main class="wrap" '+style(c)+'>'+crumb(c)+hero+tabs(c,view)+'<div class="split syllabus"><div>'+body+'</div><aside>'+tools+(view?books(c,false):outline)+'</aside></div></main>'
}
function index(c,practice){
 const view=practice?'practice':'index',v=Number(location.hash.split('/')[2])-1
 return '<main class="wrap narrow" '+style(c)+'><div class="bread"><a href="#home">课程总览</a>　/　<a href="#'+c.id+'">'+c.name+'</a></div>'+tabs(c,view)+'<div class="catalog-head"><h2>'+(practice?'章节自测':'定理与公式索引')+'</h2>'+jumpSelect(c,view)+'</div>'+c.groups.map((g,i)=>'<details id="unit-'+(i+1)+'" class="panel chapter index-unit" '+(i===(c.groups[v]?v:0)?'open':'')+'><summary><h2>'+chapterTitle(c,g,i)+'</h2>'+icon('down')+'</summary>'+g.ls.map(l=>'<section class="entry"><a class="link" href="#'+l.key+'">'+l.title+'</a>'+(practice?checkpoint(c,l.old)+quiz(l):(l.expanded?'<p>'+rich(l.body)+'</p>':'')+equation(c,l)+(l.results||[]).map(x=>'<p><a href="#'+l.key+'">'+x.title+'　'+x.formula+'</a></p>').join(''))+'</section>').join('')+'</details>').join('')+'</main>'
}
function special(c){return c.id==='fa'?'<a href="/fa/index.html#path">问题主线与章末回看</a><a href="/fa/index.html#home">几何实验台与原讲义</a><a href="/fa/index.html#index">扩展定理索引</a>':c.id==='pde'?'<a href="/wave/index.html#mindmap">热与波 · 研究问题导图</a><a href="/wave/index.html#lab">热核与波传播实验</a><a href="/wave/index.html#main">热与波 · 原讲义</a>':''}
function equation(c,l){return '<div class="eq">'+(c.id==='fa'&&!l.expanded?esc(l.formula):tex(l.formula,true))+'</div>'}
function proof(steps,open=false){return steps.map(([h,p,f],i)=>'<details class="step" '+(open||i===0?'open':'')+'><summary>'+h+icon("down")+'</summary><p>'+rich(p)+'</p>'+(f?tex(f,true):'')+'</details>').join('')}
function quiz(l){
let [q,a]=l.exercise?[l.exercise,l.answer]:quizWave[l.id]
return '<div class="quiz"><b>试一试</b><p>'+rich(q)+'</p>'+(l.opts?l.opts.map((o,i)=>'<button class="opt" data-option="'+i+'" data-ans="'+l.a+'">'+o+'</button>').join(''):'')+'<details><summary>查看解析'+icon('down')+'</summary><p>'+(l.opts?'正确选项为「'+l.opts[l.a]+'」。':'')+rich(a)+'</p></details></div>'}
const quizWave=Object.fromEntries([
['热核质量为何与时间无关？','作换元 y=x/√t，体积因子恰好抵消核前面的时间幂。'],['第一次时间求导时源项从哪来？','对时间积分上限求导。零时刻的热演化恢复刚加入的源项。'],['热球会用未来的值吗？','不会。权重依赖正的时间差 t−s，因此只采集过去。'],['为什么不能直接把最大值传播到未来？','热球沿时间向过去展开，平均值取等只能反推。'],['只控制上界怎样推出唯一？','对差与负差各做一次最大值估计。'],['为何先限制时间长度？','让高斯屏障在空间无穷远压住给定增长，随后分段迭代。'],['哪条假设控制空间无穷远？','对两解作增长限制，再对差使用全空间最大值原理。'],['初值的跳跃与内部光滑矛盾吗？','没有矛盾，内部估计与初始面之间有正距离。'],['一阶时间导数对应几阶空间尺度？','两阶，抛物缩放中时间按半径平方变化。'],['能量耗散项是什么？','若能量取平方积分的一半，耗散率为梯度平方的积分。'],['反向唯一能推出反向稳定吗？','不能。高频的指数放大会使反向问题不稳定。'],['初速度为零，位移怎么分裂？','初位移各取一半，分别向左右平移。'],['三维球面平均为什么乘 r？','乘 r 后对半径求两次导数会合并径向方程中的一阶项。'],['降维为什么出现圆盘？','三维球面向二维投影会覆盖整个圆盘内部。'],['外力对应初速度还是初位移？','对应瞬时速度增量，第二次时间求导才留下上端项。'],['两解做差后外力去了哪里？','同一外力相消，差满足齐次方程。'],['波速翻倍，依赖半径怎样变？','半径 ct 也翻倍。']].map((v,i)=>[i<11?'heat-'+(i+1):'wave-'+(i-10),v]))
function reading(c,l){
let g=c.groups[l.g],n=c.lessons[l.i+1],p=c.lessons[l.i-1]
return '<main class="wrap" '+style(c)+'>'+crumb(c,l)+'<div class="read"><aside class="panel toc"><h3><a href="#'+c.id+'">'+c.name+' · 目录</a></h3>'+c.groups.map((g,i)=>'<details '+(l.g===i?'open':'')+'><summary>'+g.name+icon('down')+'</summary>'+g.ls.map(x=>'<a class="'+(x===l?'here':'')+'" href="#'+x.key+'">'+x.title+'</a>').join('')+'</details>').join('')+'</aside><article class="panel paper"><div class="rowtop"><span>第 '+(l.i+1)+' / '+c.lessons.length+' 节</span>'+mark(l.key)+'<button class="lesson-feedback" data-compose>'+bubble+'反馈</button><button class="ai" data-ai>'+icon('ai')+'问 AI</button></div><h1>'+l.title+'</h1><h3 class="lead">'+l.question+'</h3><p>'+rich(l.intuition||l.body)+'</p>'+(l.concepts||[]).map(([h,p])=>'<h3>'+h+'</h3><p>'+p+'</p>').join('')+(l.intuition||l.name?'<h2>'+(l.name||'定理与条件')+'</h2><p>'+rich(l.body)+'</p>':'')+equation(c,l)+(defs[c.id][4]===l.old?lab(c):'')+checkpoint(c,l.old)+'<h2>推导思路</h2>'+proof(l.steps,l.expanded)+(l.example?'<h2>算一个例子</h2><p>'+rich(l.example)+'</p>':'')+(['analysis/order','analysis/fubini'].includes(l.key)?experiment('slice'):['analysis/green','analysis/potential'].includes(l.key)?experiment('ring'):'')+(l.pitfall?'<div class="misstep"><b>概念辨析</b><p>'+rich(l.pitfall)+'</p></div>':'')+(l.results||[]).map(x=>'<h2 id="'+x.id+'">'+x.title+'</h2><p>'+x.statement+'</p><div class="eq">'+(x.formula||'')+'</div>'+proof(x.steps)).join('')+(l.orig?'<p><a class="link" href="'+l.orig+'">在原讲义中展开本节与相关图解</a></p>':'')+quiz(l)+campusLink(c,l)+'<button class="primary" data-done="'+l.key+'">'+(state.done.includes(l.key)?'已学完 · 撤销标记':'标记为已学完')+'</button>'+roadmap(c,l)+'<div class="turn">'+(p?'<a href="#'+p.key+'">上一节 · '+p.title+'</a>':'<a href="#'+c.id+'">课程目录</a>')+(n?'<a href="#'+n.key+'">下一节 · '+n.title+'</a>':'<a href="#'+c.id+'">回到课程目录</a>')+'</div></article></div></main>'}
function library(){
if(page==='books')return bookpage()
let h=page==='history',ls=courses.flatMap(c=>c.lessons),get=k=>ls.find(l=>l.key===k)
let rows=h?Object.values(state.last).sort((a,b)=>b.t-a.t).map(x=>get(x.key)).filter(Boolean):state.saved.map(get).filter(Boolean)
let cards=courses.filter(c=>state.saved.includes(c.id))
return '<main class="wrap library"><h1>'+nav.find(([k])=>k===page)[1]+'</h1><p>'+(h?'每门课分别记录上次读到的小节。进度保存在当前浏览器。':'收藏的课程与小节保存在当前浏览器。')+'</p>'+((!h&&cards.length?'<div class="grid">'+cards.map(card).join('')+'</div>':'')+(rows.length?'<div class="panel rows">'+rows.map(l=>row(l,true)).join('')+'</div>':h||!cards.length?'<div class="empty">'+(h?'还没有阅读记录。打开任意一节，便可在这里继续学习。':'点击课程或讲义旁的书签，即可保存到这里。')+'<p><a class="primary" href="#home">浏览课程</a></p></div>':''))+'</main>'}
const showSupport = false
function footer(){
 return `<footer class="wrap room-footer">
   <span>数学研习室 · ${mem?'学习记录仅保存在此浏览器':'浏览器存储不可用，本次进度无法保留'}</span>
   ${showSupport?`<button type="button" data-tip aria-haspopup="dialog" aria-controls="support">
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 10h2a3 3 0 0 1 0 6h-2M3 21h16M8 6c1.5-1.8-1.5-2.2 0-4m5 4c1.5-1.8-1.5-2.2 0-4"/></svg>请作者买 tokens
   </button>` : ''}
 </footer>
 <dialog id="support" aria-labelledby="tip-title" aria-describedby="tip-note">
   <button type="button" class="icon" data-close aria-label="关闭打赏窗口">${icon('x')}</button>
   <h2 id="tip-title">请作者买 tokens</h2>
   <p id="tip-note">「证明略」有时是因为显然，<br>有时是因为 tokens 用完了。</p>
   <img width="1055" height="1249" alt="作者的微信收款码，自愿打赏">
 </dialog>`
}
function render(){
let [id,i]=location.hash.slice(1).split('/')
course=courses.find(c=>c.id===id)
page=course?id:nav.some(([k])=>k===id)?id:'home'
ctx=course?.lessons.find(l=>l.key===id+'/'+i)
if(ctx){state.last[id]={key:ctx.key,t:Date.now()};save()}
let main=course?(ctx?reading(course,ctx):['index','practice'].includes(i)?index(course,i==='practice'):catalog(course)):page==='home'?home():page==='bnu'?campus():page==='feedback'?boardPage():library()
root.innerHTML=header()+main+footer()+postForm+'<dialog id="find"></dialog><dialog id="tutor"></dialog>'
wireFeedback(course,ctx)
if(page==='bnu')wireCampus()
if(page==='home'){knot($('#knot'));gallery()}
if(course){wireLabs(course);wireFigures()}
document.title=(ctx?.title||course?.name||nav.find(([h])=>h===page)?.[1])+' · 数学研习室'
window.scrollTo(0,0)
let anchor=location.hash.split('/')[2]
if(page==='books'&&anchor&&/^\d+$/.test(anchor)){
 let v=document.getElementById('vol-'+anchor);if(v){v.querySelector('details').open=true;v.scrollIntoView({block:'start'})}
}
if(['chapter','index','practice'].includes(i)&&anchor&&/^\d+$/.test(anchor)){
 const panel=document.getElementById('unit-'+anchor)
 if(panel){panel.open=true;panel.scrollIntoView({block:'start'})}
}
if(i==='path'&&!anchor&&$('.thread'))$('.thread').open=true
if(i==='path'&&anchor&&/^\d+$/.test(anchor)){let t=document.getElementById('route-'+anchor);if(t){t.open=true;t.scrollIntoView({block:'start'})}}
if(anchor&&ctx?.results?.some(x=>x.id===anchor))document.getElementById(anchor)?.scrollIntoView({block:'start'})
if(ctx&&$('.toc .here'))$('.toc').scrollTop=Math.max(0,$('.toc .here').offsetTop-150)
}
document.addEventListener('change',e=>{
 if(e.target.matches('select.jump')&&e.target.value){location.hash=e.target.value;e.target.selectedIndex=0}
})
document.addEventListener('toggle',e=>{
 if(e.target.matches('.chapter')&&$('[data-expand]'))$('[data-expand]').textContent=$('.chapter:not([open])')?'展开全部':'收起全部'
 if(e.target.matches('.follow')){
 let parent=e.target.parentElement
 parent.querySelector('[data-all]').textContent=parent.querySelector('.follow:not([open])')?'展开全部解答':'收起全部解答'
 }
},true)
function search(scope){
let d=$('#find')
d.innerHTML='<div class="findbar">'+icon('search')+'<input id="query" placeholder="搜索课程、知识点或校内资料" aria-label="搜索关键词"><button class="icon" data-close aria-label="关闭">'+icon("x")+'</button></div><div id="matches"></div>'
let input=$('#query'),norm=x=>x.toLowerCase().replace(/[\s–—-]/g,'').replace(/(西格玛|sigma)/g,'σ').replaceAll('映射','映象').replace(/富比尼|富宾尼|富毕尼/g,'fubini').replaceAll('格林','green').replaceAll('黎曼','riemann').replaceAll('拉格朗日','lagrange').replaceAll('泰勒','taylor').replaceAll('海涅','heine').replaceAll('波尔查诺','bolzano').replaceAll('施瓦茨','schwarz').replaceAll('柯西','cauchy').replaceAll('勒贝格','lebesgue').replaceAll('傅里叶','fourier').replaceAll('索伯列夫','sobolev')
function update(){
let v=norm(input.value),cs=scope?[scope]:courses
let result=cs.filter(c=>!v||norm(c.name+c.en).includes(v)).map(c=>'<a href="#'+c.id+'"><strong>'+c.name+'</strong>　'+c.en+'</a>')
if(v)result.push(...cs.flatMap(c=>c.groups.flatMap((g,i)=>norm(chapterTitle(c,g,i)).includes(v)?['<a href="'+chapterUrl(c,i)+'"><strong>'+g.name+'</strong><small>'+c.name+' · '+g.ls.length+' 节</small></a>']:[])))
if(v)result.push(...cs.flatMap(c=>paths[c.id].flatMap(([title,steps],n)=>norm(title+steps.map(s=>s[1]).join('')).includes(v)?['<a href="#'+c.id+'/path/'+n+'"><strong>'+title+'</strong><small>'+c.name+' · 问题主线</small></a>']:[])))
if(v)result.push(...cs.flatMap(c=>c.lessons.flatMap(l=>{let box=checks[c.id+'/'+l.old];return box&&norm(box.q).includes(v)?['<a href="#'+l.key+'"><strong>'+rich(box.q)+'</strong><small>'+c.name+' · 概念辨析</small></a>']:[]})))
if(v)result.push(...cs.flatMap(c=>c.books.flatMap((b,n)=>norm(b.title+b.toc.join(' ')).includes(v)?['<a href="#books/'+c.id+'/'+n+'"><strong>'+esc(b.title)+'</strong><small>'+c.name+' · 教材导读</small></a>']:[])))
if(v)result.push(...cs.flatMap(c=>c.lessons.flatMap(l=>(l.results||[]).filter(r=>norm(r.title+r.keywords).includes(v)).map(r=>'<a href="#'+l.key+'/'+r.id+'"><strong>'+r.title+'</strong><small>'+l.meta+'</small></a>'))))
if(v||scope)result.unshift(...cs.flatMap(c=>c.lessons).map(l=>[l,norm(l.title+(l.name||'')+(l.results||[]).map(r=>r.title)).includes(v)?2:norm(JSON.stringify(l)).includes(v)?1:0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(([l])=>'<a href="#'+l.key+'"><strong>'+l.title+'</strong><small>'+l.meta+'</small></a>'))
if(v&&!scope)result.unshift(...campusSearch(input.value.trim()))
$('#matches').innerHTML='<small>'+(scope?scope.name:'全部课程')+' · '+result.length+' 项</small>'+(result.join('')||'<p>没有匹配内容，试试更短的关键词。</p>')}
input.oninput=update;input.onkeydown=e=>{if(e.key==='Enter')$('#matches a')?.click()};update();d.showModal();input.focus()
}
document.addEventListener('pointerdown',e=>{if(e.target.closest('[data-ai]'))chosen=window.getSelection()?.toString().trim().slice(0,900)||''})
document.addEventListener('click',e=>{
let b=e.target.closest('button,a,dialog');if(!b)return
let z=b.dataset
if(b.tagName==='DIALOG'&&e.target===b){let r=b.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)b.close();return}
if(b.matches('[data-close],dialog a[href^="#"]'))b.closest('dialog').close()
if(b.hash&&b.hash===location.hash&&b.hash.includes('/chapter/')){
 const t=document.getElementById('unit-'+b.hash.split('/')[2]);if(t){t.open=true;t.scrollIntoView()}
}
if('tip' in z){
 const dialog=$('#support'),img=dialog.querySelector('img')
 if(!img.hasAttribute('src'))img.src='/wechat-tip.png'
 dialog.showModal()
 return
}
if(z.jump)$(z.jump)?.scrollIntoView({block:'start'})
if('expand'in z){
 const open=!!$('.chapter:not([open])')
 all('.chapter').forEach(p=>p.open=open)
 b.textContent=open?'收起全部':'展开全部'
}
if('all'in z){let ds=[...b.parentElement.querySelectorAll('.follow')],open=ds.some(d=>!d.open);ds.forEach(d=>d.open=open);b.textContent=open?'收起全部解答':'展开全部解答'}
if('judge'in z){
 let box=b.closest('.checkpoint'),x=checks[box.dataset.concept]
 box.querySelectorAll('button').forEach(o=>o.setAttribute('aria-pressed',o===b))
 box.querySelector('.verdict').innerHTML='<b>'+(z.judge===x.a?'判断正确。':z.judge==='还不确定'?'答案是「'+x.a+'」。':'再想一步，答案是「'+x.a+'」。')+'</b>'+rich(x.why)
}
if('cat'in z){cat=z.cat;gallery()}
if(z.view){state.view=z.view;save();gallery()}
if('search'in z)search(b.closest('.links')?course:null)
if('ai'in z)tutor($('#tutor'),course,ctx,chosen,icon,rich)
if('option'in z){b.parentElement.querySelectorAll('.opt').forEach(o=>o.classList.remove('yes','no'));b.classList.add(z.ans===z.option?'yes':'no');b.parentElement.querySelector('details').open=true}
if(z.mark||z.done){let k=z.mark||z.done,a=z.mark?state.saved:state.done
if(a.includes(k))a.splice(a.indexOf(k),1);else a.unshift(k);save()
if(z.done){b.textContent=a.includes(k)?'已学完 · 撤销标记':'标记为已学完'}
else if(page==='saved'){let y=scrollY;render();scrollTo(0,y)}
else b.outerHTML=mark(k)
}})
window.addEventListener('keydown',e=>{if(e.key==='/'&&!$('dialog[open]')&&!e.target.matches('input,textarea')){e.preventDefault();search()}})
window.addEventListener('hashchange',render)
init().then(render).catch(e=>{console.error(e);root.innerHTML='<p class="wrap">课程暂未载入，请刷新页面重试。</p>'})
