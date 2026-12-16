import {examLink,examPage,wireExams,examSearch} from './ustc.js'
import {files,plans} from './bnu-data.js'
import {courses} from './data.js'
import {picture} from './art.js'
const root='https://github.com/sunnylovelyday/database_of_BNUmath'
const source=(url,name)=>`<a class="link" href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`
const folder=(...dirs)=>root+'/tree/main/'+dirs.map(encodeURIComponent).join('/')
const safe=x=>x.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const norm=x=>x.toLowerCase().replace(/\s+/g,'').replace(/ⅲ|iii|三/g,'3').replace(/ⅱ|ii|二/g,'2').replace(/ⅰ|一/g,'1')
const record=f=>f+' '+f.replace(/^(1[0-9]|2[0-9])(?=[^0-9])/,'20$1')
const ranges={analysis1:[1,8],analysis2:[9,15],analysis3:[16,23],algebra1:[1,4],algebra2:[5,8]}
const alias={analysis:'数分',algebra:'高代 代数学基础',space:'解几',complex:'复变',abstract:'近代 抽象代数',ode:'常微 ODE',real:'实变',geo:'微几',prob:'概论',measure:'测概',fa:'泛函',pde:'偏微 PDE',stats:'数统',model:'建模',coding:'程序设计基础（C） 综合编程 C语言',teaching:'教育见习 数学教学技能实训',numeric:'数值分析'}
const cues={
analysis1:'把实数完备性整理成一张互推图。做极限证明时，先标出哪一步只证明了存在，哪一步才算出了值。',
analysis2:'对照资料库中的第二学期补充习题。每次交换极限、级数与积分之前，先写下控制尾项的估计，再检查端点。',
analysis3:'同一个二重积分分别画出竖切和横切的区间。接着给边界标上正方向，用 Green 公式再核对一次面积。',
algebra1:'资料库把高代上册放在「代数学基础1」。把同一个方程组用消元、秩与核空间各讲一遍，区分有解和唯一解。',
algebra2:'对照「代数学基础（大一下学期）」的习题线索。拿到矩阵先判断它表示线性变换还是双线性型，再决定做相似还是合同变换。',
space:'先求二次型的正交主轴，再配方消去可消的一次项。遇到零特征值时，单独检查对应方向上是否仍有一次项。',
real:'资料库里有周民强与 Royden 两条线索。把同一道收敛题分别用集合的测度、函数的积分表述，再给缺少支配条件的情形造反例。',
complex:'对照邓冠铁的讲义与北大版教材线索。先画区域和绕向，再看奇点落在哪里。换一个圆心重新写 Laurent 展开。',
geo:'参考彭家贵教材的习题线索。用球面和圆柱面比较第一、第二基本形式，翻转法向后检查哪些曲率变号。',
measure:'对照严士健《测度与概率》。先列出可观测事件，再把条件期望写成每个事件上的积分等式，最后说明唯一性到什么程度。',
fa:'资料库的北大版学习指南可与本站张恭庆路线对读。试从有限支撑序列出发，说明对偶表示为什么还要证明满射。',
pde:'资料库有保继光、朱汝金教材的习题线索。与 Evans 第 2、4、5 章对读时，先列区域和边界条件，再核对解的公式与所需正则性。',
stats:'参考南开数理统计讲义的习题线索。给同一个样本依次写出联合密度、充分统计量和估计量，再核算风险。',
ode:'用资料库里的留白做题本练习。每求出一个通解，先找除法丢掉的解，再把初值代回去，最后确定最大存在区间。',
abstract:'对照冯克勤的近世代数习题线索。给一个商集上的运算，先更换代表元检验良定义，再尝试描述相应的同态核。',
topology:'对照北师大拓扑学资料，分别在离散拓扑、通常拓扑与平凡拓扑里检查同一个映射是否连续。',
galois:'先手算一个二次扩张的所有自同构，再对照资料库中的伽罗瓦群计算例子。尝试把子域包含关系倒过来画。',
fourier:'对照调和分析选讲讲义的主题。先在有限个频率上用正交性证明最佳逼近，再讨论无限求和时用哪一种收敛。',
coding:'先用纸笔记录每轮循环的数组下标、变量和输出。再用空输入、单元素、重复值和边界值检查程序。',
teaching:'把课堂实录分成教师提问、学生原话与自己的判断。选一处错误，设计一个能区分两种误解的追问。'
}
const list=courses.filter(c=>!c.extension).flatMap(c=>(c.id==='analysis'?[1,2,3]:c.id==='algebra'?[1,2]:['']).map(i=>{
 const id=c.id+i,[dir,...docs]=files[id]||[],title=c.name+(['','Ⅰ','Ⅱ','Ⅲ'][i]||'')
 const keys=[title,c.name+i,(alias[c.id]||'').split(' ').map(s=>s+i).join(' '),dir||'',c.en].join(' ')
 return {id,c,title,keys,dir,docs}
})).concat(['transfer','lie'].map(id=>({id,title:files[id][0],keys:files[id][0],dir:files[id][0],docs:files[id].slice(1)})))
export function campusLink(c,l){
 if(c.extension)return '<div class="campus-short">'+examLink(c)+'</div>'
 const parts=list.filter(r=>r.c===c&&(!l||!ranges[r.id]||l.g+1>=ranges[r.id][0]&&l.g+1<=ranges[r.id][1]))
 return `<div class="campus-short">${parts.map(r=>`<a href="#bnu/${r.id}">${parts.length>1?r.title:'北师大 · '+(r.docs.length?'历年资料':'课程对照')}${r.docs.length?' · '+r.docs.length+' 份':''} ›</a>`).join('')}${examLink(c)}</div>`
}
const extra={
'中学数学教学概论':['teaching','学生能复述定义，怎样检查他会不会用？','给出一个满足条件的非典型例子，再给一个只缺一个条件的近似反例，让学生分别指出起作用的条件。'],
'中学数学教学设计与案例研究':['teaching','如何让全班看到两种解法的共同点？','以奇数求和为例，把每层新点和相邻正方形的面积差逐项对应，再请学生从代数式还原图形。'],
'中学数学课程标准与教材研究':['teaching','怎样把抽象的教学目标转成一页教材任务？','取“理解距离”作为目标，依次检查例题、图示和习题是否要求学生在符号与图像间双向转换。'],
'数学教学技能实训':['teaching','怎样减少试讲中替学生回答的情况？','先只问新增一层多了几个点，等学生给出数值，再请他解释为何要减去拐角。'],
'教育见习':['teaching','课堂笔记中什么能作为学习证据？','记录学生实际说出的理由，再另列教师的推断。给出反向的可能解释，设计下一次追问。'],
'数学学习论':['teaching','如何识别一个错误规则是否已经形成？','用不同表面形式测试同一规则，记录学生所说的理由能否稳定预测下一次作答。'],
'教育实习':['teaching','怎样追踪一轮改课后解释能力的变化？','保留匿名配对的前后作答，分开统计从正确到错误和从错误到正确的人数，再回看对应解释。'],
'数学分析研讨课Ⅰ':['analysis1','怎样从区间套推出有界数列存在收敛子列？','二等分并保留含无穷多个数列项的闭半区间，每轮选严格递增的下标。区间长度趋零迫使子列收敛。'],
'数学分析研讨课Ⅱ':['analysis2','逐点收敛能把极限送进积分号吗？','在 (0,1/n) 上取 n，其余为零。每一点最终为零，积分却始终为 1。'],
'高等代数研讨课':['algebra2','怎样证明谱定理中的正交性？','对实对称矩阵，把内积中作用在第一个向量上的矩阵移到第二个向量上，再比较特征值。'],
'解析几何研讨课':['space','抛物面能只靠旋转变成球面吗？','二次项矩阵的秩在正交变换下不变，椭圆抛物面为 2，球面为 3。'],
'常微分方程研讨课':['ode','连续的右端为何不能保证唯一解？','考察 y′=2√|y|，初值为零。可以等待任意非负时间 a，再沿 (t−a)² 离开零。'],
'拓扑学选讲':['topology','圆周与区间能否同胚？','删去区间内点会断成两段，圆周删去任意一点仍然连通。'],
'几何学选讲':['geo','卷成圆柱，纸面的哪些量变了？','局部长度不变，法向却发生转动。比较平面与圆柱的两个主曲率。'],
'调和分析选讲':['fourier','为什么研究平均部分和？','Fejér 核非负且归一化，使平均值能由邻域振荡和远端质量分别控制。'],
'期权定价模型':['process','两状态模型里怎样复制一份支付？','把两个状态的目标支付写成向量。若两种资产的到期支付线性无关，解二元方程组便能确定组合。'],
'马氏过程选讲':['process','走两步回到原点的概率怎么算？','对中间状态求和，得到转移矩阵平方的对应对角元。'],
'动力系统选讲':['ode','平衡点存在是否意味着附近轨道会靠近？','比较 x′=x 与 x′=−x。零点相同，但解的指数因子分别增长和衰减。'],
'随机分析初步':['process','布朗运动的平方增量之和会消失吗？','在单位时间等分 n 段，独立正态增量的平方和期望为 1，方差为 2/n，因此均方趋于 1。'],
'概率极限理论':['measure','依概率收敛是否保期望？','概率 1/n 取 n、否则取零的变量依概率趋零，期望始终为 1。'],
'矩阵论选讲':['algebra2','全部特征值为零，矩阵一定为零吗？','二阶矩阵只在右上角取 1。它的平方是零矩阵，自身却非零。'],
'模式识别':['stats','两类误判代价相同时怎样分类？','逐点比较两类后验概率，选较大的一类即可使条件误判概率最小。'],
'模糊控制及其应用':['model','温度略高时怎样避免开关突跳？','让相邻规则的权重连续交接，分母保持为正，用加权平均合成连续输出。'],
'函数空间实变理论及其应用':['real','单位区间上 L² 函数为何可积？','把绝对值乘以常函数 1，用 Cauchy–Schwarz 不等式估计。再检查无限测度下哪一步失效。'],
'偏微分方程数值解法':['numeric','热方程显式差分的步长为何受限？','一维扩散系数为 1 时，三点权重为 r、1−2r、r，r=Δt/(Δx)²。令 r≤1/2 可保持凸组合。'],
'数据结构与算法分析':['coding','怎样确认二分查找会终止？','维护半开区间，将区间长度当作每轮严格递减的非负整数。'],
'数学软件':['numeric','怎样独立检查线性方程组的数值解？','计算残差，再对右端加微扰重算。病态矩阵可以让小残差伴随大误差。'],
'数理逻辑':['sets','每人都有导师，等于存在一位所有人的导师吗？','取两个学生各有不同的唯一导师。交换存在量词与全称量词会改变命题真假。'],
'模糊数学':['sets','隶属度 0.7 能直接当作概率吗？','它描述符合概念的程度。若用最大值定义并，两个不交对象的隶属度一般不相加。'],
'组合数学':['number','怎样用两种方法数带队长的小组？','先选 k 人再选队长，或先定队长再选其余 k−1 人，得到 kC(n,k)=nC(n−1,k−1)。'],
'数学史':['analysis1','穷竭法怎样把几何直觉转成证明？','比较内接与外切近似，让二者差小于任意给定正数，再用反证排除面积偏差。'],
'运筹学':['opt','给可行域增加一道约束，最大值能提高吗？','新可行域是原集合的子集。若两边均有最优解，最大值只会不变或降低。'],
'数值代数':['numeric','求解时为什么要选主元？','极小主元会造成很大的消元乘子。比较换行前后舍入误差的传播。'],
'图论':['intuitive','为什么奇度顶点总成偶数出现？','每条边对度数和贡献 2。把偶度顶点去掉后，剩下的奇数之和仍为偶数。'],
'小波分析':['fourier','只保留相邻样本的平均值会丢什么？','对一对数同时记录半和与半差，二者相加、相减即可还原原信号。这是最简单的多尺度分解。'],
'并行计算':['coding','求和分组后结果一定相同吗？','实数加法满足结合律，浮点加法会舍入。让很大的正负数分别先与小数相加，比较结果。'],
'有限元方法':['pde','为什么分片线性函数也能近似二阶方程？','分部积分把一个导数移到测试函数上，连续折线的一阶弱导数分片常值，因而可以进入弱形式。'],
'现代控制论':['ode','反馈能改变平衡点的稳定性吗？','在 x′=x+u 中令 u=−kx。系数变成 1−k，取 k>1 时解指数衰减。'],
'计算代数':['abstract','多项式除法怎样消去最高次项？','在域上用首项之比乘除式再相减，每步余式次数严格降低。多变量时还需要指定单项式顺序。'],
'微分方程定性理论':['ode','不用解出轨道，怎样判断解趋零？','若正定能量函数沿解满足 V′≤−V，则 V(t)≤V(0)e⁻ᵗ。在原点附近用能量下界控制距离。'],
'流体力学':['pde','不可压缩为什么能用散度刻画？','对任意小体积算净流出通量，再用散度定理。光滑速度场处处散度为零对应局部体积不变。'],
'密码学':['number','模 n 的乘法什么时候可逆？','逆元存在等价于与 n 互素。用扩展 Euclid 算法把 1 写成二者的整数线性组合。'],
'科学计算':['numeric','网格加密时怎么估计收敛阶？','若主误差正比于步长的 p 次幂，连续两次减半步长所得相邻差值之比会趋近 2 的 p 次幂。'],
'数学文化':['teaching','一个证明怎样迁移到另一种语言？','把前 n 个奇数和画成逐层补出的正方形，再把每一层对应到相邻平方之差。'],
'综合编程':['coding','怎样将一个求根算法写成可复用函数？','把函数、端点和容差分成输入，返回近似值与停止原因，单独测试不变号和端点为根的情况。'],
'中学数学竞赛':['number','平方数除以 4 可能余 2 吗？','把整数按奇偶分成两类再平方，只可能余 0 或 1。']
}

const byId=id=>list.find(r=>r.id===id)
function planRow([code,name,credits]){
 let [id,q,a]=extra[name]||[]
 let r=byId(id)||list.find(x=>x.title===name)||byId(({'解析几何':'space','程序设计基础（C）':'coding'})[name])
 if(!r)throw Error(name)
 return {code,name,credits,r,q,a,group:code.startsWith('GEN')?'基础课程':code.startsWith('MAT9')?'教师教育':code.startsWith('MAT1')?'专业基础':code.startsWith('MAT22')?'基础研讨':+code.slice(-2)<=10?'专业主干':+code.slice(-2)<=25?'专题研讨':'专业任选'}
}
export const planRows=plans.map(p=>p.map(planRow))
const category=r=>r.c?.cat||'研究生与转专业'
const select=(label,values)=>`<select aria-label="${label}"><option value="">${label}</option>${values.map(x=>`<option>${x}</option>`).join('')}</select>`
const tags=['期中','期末','小测','模拟','答案与解答','其他']
function types(f){
 const t=tags.slice(0,4).filter(k=>f.includes(k))
 if(/答案|解答/.test(f)&&!f.includes('无答案'))t.push(tags[4])
 return t.length?t:['其他']
}
const links=(r,docs,open)=>`<details class="bn-files" ${open?'open':''}><summary>资料目录 · ${docs.length} 份</summary>${docs.map(f=>{
 let filename=f+(/\.(zip|docx?|pptx?)$/i.test(f)?'':'.pdf')
 return `<a rel="noopener noreferrer" target="_blank" href="${root}/blob/main/${['考试题目',r.dir,...filename.split('/')].map(encodeURIComponent).join('/')}"><span>${safe(filename.split('/').at(-1))}</span><small>${types(f).join(' · ')} ↗</small></a>`
}).join('')}${source(folder('考试题目',r.dir),'查看源目录')}</details>`
function group(r,docs,active){
 let {c,id,title,dir}=r
 let [lo,hi]=ranges[id]||[1,c?.groups.length||0]
 return `<section class="panel bn-group" style="--accent:${c?.color||'var(--teal)'};--wash:${c?.bg||'#edf5f4'}">
 <div class="bn-title"><div><small>${dir&&dir!==title?'资料库 · '+dir:category(r)}</small><h2>${title}</h2></div>${c?`<a class="link" href="#${ranges[id]?c.id+'/chapter/'+lo:c.id}">进入课程 ›</a>`:''}</div>
 ${c?`<p>${cues[id]||c.intro||c.q}</p><div class="bn-chips">${c.groups.slice(lo-1,hi).map((g,i)=>`<a href="#${c.id}/chapter/${i+lo}">${g.name}</a>`).join('')}</div>
 <div class="bn-actions"><a href="#${c.id}/practice/${lo}">章节自测</a><a href="#${c.id}/path">问题主线</a><a href="#books/${c.id}">教材导读</a></div>`:`<p>${id==='lie'?'研究生课程，单列供进阶查阅。':'跨专业笔试资料，具体要求以当年通知为准。'}</p>`}
 ${docs.length?links(r,docs,active):'<small>本次收录的考试目录中暂无对应文件。</small>'}</section>`
}
function planCard({code,name,credits,r,q,a,group}){
 return `<section class="bn-row"><div><small>${group}　${code}　·　${credits} 学分</small><h3>${name}</h3>${q?`<details><summary>${q}</summary><p>${a}</p></details>`:''}</div><a class="link" href="#bnu/${r.id}">${q?'相关课 · '+r.title:'讲义与资料'} ›</a></section>`
}
const tabs=[['','北师大资料'],['ustc','中科大试卷'],['plan','北师大培养方案'],['teacher','师范方向']]
export function campus(){
 if(location.hash.split('/')[1]==='ustc')return examPage(tabs)
 let key=location.hash.split('/')[1],r=byId(key),plan=key==='plan'||key==='teacher',rows=plan?planRows[+(key==='teacher')]:list
 return `<main class="wrap bn"><div class="bread"><a href="#home">课程总览</a>　/　<a href="#bnu">高校资料</a>${r?'　/　'+r.title:''}</div>
 <section class="cover course-cover"><div><div class="eyebrow">BEIJING NORMAL UNIVERSITY</div><h1>${r?r.title:'北师大数学研习'}</h1><p>${plan?'按学院 2020 年公布的方案查课程代码与学分，展开问题预习选修课。':r?'按章节复习，或从下方目录查找往年资料。':'从数分、高代的分册到专业选修，按校内课名找讲义和历年资料。'}</p></div><div class="pic">${picture(r?.c?.id||'space')}</div></section>
 <div class="course-tabs">${tabs.map(([v,t])=>`<a href="#bnu${v?'/'+v:''}" ${(plan?key:'')===v?'aria-current="page"':''}>${t}</a>`).join('')}</div>
 <div class="bn-source">${plan?`${source('https://math.bnu.edu.cn/bks/pyfa/'+(key==='teacher'?'224868':'224869')+'.htm','学院原表')}　选录数学及相关课程，分类、预习问题和关联讲义由本站整理。请按入学年级核对最新要求。`:`${source(root,'北师大数院资料库')}　${source(folder('其他资料'),'补充资料')}　${source(folder('教材答案'),'教材习题')}<p>收录 sunnylovelyday 整理的 33 个考试目录，按文件名分类，原件在 GitHub 查看。分册与章节对应为本站复习建议，考试范围请以任课教师为准。</p>`}</div>
 <div class="bn-filter"><input type="search" aria-label="检索北师大课程" placeholder="${plan?'课程名或代码，如 MAT23008':'课名、年份或文件名，如 数分2 26春'}">
 ${plan?select('全部类别',[...new Set(rows.map(x=>x.group))]):`<select aria-label="选择课程"><option value="">全部课程</option>${list.map(x=>`<option value="${x.id}" ${x===r?'selected':''}>${x.title}</option>`).join('')}</select>`+select('全部类型',tags)}<button type="button">重置</button></div>
 <p class="bn-count" role="status"></p><div id="bn-results" class="${plan?'panel':''}"></div></main>`
}
export function wireCampus(){
 if(location.hash.split('/')[1]==='ustc')return wireExams()
 const [input,subject,type]=document.querySelectorAll('.bn-filter input,.bn-filter select')
 const dest=document.getElementById('bn-results'),summary=document.querySelector('.bn-count')
 let key=location.hash.split('/')[1],plan=key==='plan'||key==='teacher'
 if(plan&&/^((MAT|GEN)\d{5})$/.test(location.hash.split('/')[2]))input.value=location.hash.split('/')[2]
 function update(){
  const words=input.value.trim().split(/\s+/).map(norm)
  const match=s=>words.every(w=>norm(s).includes(w))
  let html=''
  if(plan){
   const found=planRows[+(key==='teacher')].filter(x=>(!subject.value||subject.value===x.group)&&match(x.name+' '+x.code+' '+(x.q?'':x.r.keys)+' '+(x.q||'')))
   summary.textContent=found.length+' 条课程记录'
   html=found.map(planCard).join('')
  }else{
   let n=0,files=0
   for(let r of list){
    if(subject.value&&subject.value!==r.id)continue
    let docs=r.docs.filter(f=>(!type.value||types(f).includes(type.value))&&match(r.keys+' '+record(f)))
    if(!docs.length&&(type.value||!match(r.keys)))continue
    n++;files+=docs.length
    html+=group(r,docs,!!(subject.value||input.value.trim()||type.value))
   }
   summary.textContent=n+' 组 · '+files+' 个文件'+(!subject.value&&!input.value&&!type.value?'（含 2 组仅有讲义的课程）':'')
  }
  dest.innerHTML=html||'<p class="bn-empty">没有符合条件的记录。试试重置筛选，或只输入课名。</p>'
 }
 input.oninput=update
 subject.onchange=()=>{if(plan)return update();location.hash='bnu'+(subject.value?'/'+subject.value:'')}
 if(type)type.onchange=update
 document.querySelector('.bn-filter button').onclick=()=>{if(!plan&&subject.value){location.hash='bnu';return}input.value='';subject.value='';if(type)type.value='';update()}
 update()
}
export function campusSearch(v){
 let q=norm(v)
 let links=planRows.flatMap((rows,i)=>rows.filter(x=>(norm(x.code)===q||x.q&&norm(x.name)===q)).map(x=>`<a href="#bnu/${i?'teacher':'plan'}/${x.code}"><strong>${x.name}</strong>　${x.code} · ${i?'师范方向':'培养方案'}</a>`))
 return links.concat(examSearch(v),list.filter(r=>norm(r.keys).includes(q)||r.docs.some(f=>norm(record(f)).includes(q))).map(r=>`<a href="#bnu/${r.id}"><strong>${r.title}</strong>　北师大 · ${r.docs.length?'资料 '+r.docs.length+' 份':'课程对照'}</a>`))
}

