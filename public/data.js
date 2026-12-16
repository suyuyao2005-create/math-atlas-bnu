import {register,seminars} from './seminars.js'
import {extra} from './additions.js'
export const courses=[
['analysis','数学分析','Mathematical Analysis','基础课程','怎样控制误差，才能交换极限、求导与积分？','#117e71','#e3f4ef'],
['algebra','高等代数','Advanced Algebra','基础课程','换一组基，线性变换的哪些结构依然不变？','#406bb1','#e9f1fc'],
['real','实变函数','Real Analysis','分析与方程','怎样用测度重建积分，让极限保住面积？','#bb752a','#fcf1df'],
['complex','复变函数','Complex Analysis','分析与方程','为什么在开集上处处复可微，就能无穷次可微？','#8758b3','#f1ebfa'],
['prob','概率论','Probability Theory','概率统计','σ 代数刻画了哪些信息？概率如何随观测更新？','#bb6262','#fcecec'],
['stats','数理统计','Mathematical Statistics','概率统计','给定一族概率分布，样本能把参数估得多准？','#287d92','#e4f3f6'],
['space','空间解析几何','Solid Analytic Geometry','几何与拓扑','怎样选坐标轴，让一个二次方程显出空间形状？','#3e799b','#eaf4fc'],
['geo','微分几何','Differential Geometry','几何与拓扑','只在曲面上测量，能知道它有多弯吗？','#52794b','#edf5e8'],
['fa','泛函分析','Functional Analysis','分析与方程','把函数看作空间中的点，近似解何时收敛到真解？','#6557a4','#eeedfb'],
['pde','偏微分方程','Partial Differential Equations','分析与方程','局部微分关系怎样决定解的传播与光滑性？','#1b7f74','#e2f3f0'],
...extra
].map(([id,name,en,cat,q,color,bg,intro])=>({id,name,en,cat,q,color,bg,intro,books:[],groups:[],lessons:[]}))
register(courses)
export async function init(){
const refs=await (await fetch('/references.json')).json()
const stable={prob:['sigma','information','measure','measurable',0,1,2,3,4,5,6,7,8],stats:['model',0,1,'risk','rb',2,3,4,5,6,7,8]}
let ev=await (await fetch('/evans.json')).json()
await Promise.all(courses.map(async c=>{
if(c.extension)return
c.books=refs[c.id]
if(c.intro)return
function group(name,intro){c.groups.push({name,intro,ls:[]})}
function add(o){let g=c.groups.at(-1);o.g=c.groups.length-1;o.i=c.lessons.length;o.key=c.id+'/'+(stable[c.id]?.[o.i]??o.i);o.meta=c.name+' · '+g.name;g.ls.push(o);c.lessons.push(o)}
if(c.id==='fa'){
let ls=await(await fetch('/functional.json')).json()
ls.forEach((l,i)=>{
if(i===0)group('第一章 · 度量空间','怎样判断近似有极限？先选距离，再看完备性与紧性各解决什么问题。内积把最佳逼近转化为正交条件。')
if(i===6)group('第二章 · 线性算子与线性泛函','把求解写成算子方程。先判定连续与可逆，再用对偶空间中的泛函检测距离、分离与收敛。')
add({...l,question:l.lead,body:l.statement,formula:l.eq,exercise:l.q,answer:l.why,orig:'/fa/index.html#lesson/'+(i+1)})})
return}
let data=await(await fetch('/'+c.id+'.txt')).text()
for(let l of data.trim().split('\n').filter(Boolean)){
if(l.startsWith('@')){group(...l.slice(1).split('~'));continue}
if(l.startsWith('%')){for(let o of ev.filter(x=>x.id.startsWith(l.slice(1))))add({...o,title:(l==='%heat'?'2.3':'2.4')+' · '+o.title,body:o.statement,orig:'/wave/index.html#'+o.id});continue}
let [title,question,body,formula,p,exercise,answer]=l.split('~')
add({title,question,body,formula,steps:p.split(/\^(?=(?:[^$]*\$[^$]*\$)*[^$]*$)/).map((x,i)=>['第 '+(i+1)+' 步',x]),exercise,answer})
}
}))
// Use the pre-expansion order only for the existing addresses, diagrams and dialogues.
await Promise.all(courses.map(async c=>{
 const lines=c.extension?seminars[c.id].units.map(u=>u.line).join('\n'):await (await fetch('/curriculum/'+c.id+'.txt')).text()
 c.original=c.lessons
 c.lessons=[]
 c.groups=[]
 const used=new Set()
 for(const line of lines.trim().split(/\r?\n/).filter(Boolean)){
  if(line.startsWith('@')){
   const [name,intro]=line.slice(1).split('~')
   c.groups.push({name,intro,ls:[]})
   continue
  }
  const group=c.groups.at(-1)
  let l
  if(line.startsWith('=')){
   const old=Number(line.slice(1))
   l=c.original[old]
   l.old=old
  }else{
   const fields=line.split('~')
   if(fields.length!==11||fields.some(t=>!t.trim()))throw new Error(c.id+' / '+fields[0])
   const [slug,title,question,intuition,body,formula,proof,example,pitfall,exercise,answer]=fields
   l={key:c.id+'/'+slug,title,question,intuition,body,formula,expanded:true,
    steps:proof.split('§').map((s,j)=>['第 '+(j+1)+' 步',s]),example,pitfall,exercise,answer}
  }
  if(used.has(l.key))throw new Error(l.key)
  used.add(l.key)
  Object.assign(l,{i:c.lessons.length,g:c.groups.length-1,meta:c.name+' · '+group.name})
  group.ls.push(l)
  c.lessons.push(l)
 }
 if(c.intro){c.original=c.lessons;c.lessons.forEach((l,i)=>l.old=i)}
 if(!c.original.every(l=>used.has(l.key)))throw new Error(c.name)
}))
}
