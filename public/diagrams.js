import {newDefs,sketch} from './sketch.js'
const {sin,cos,sqrt,PI,hypot,exp,abs,log,pow}=Math
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const ink='#344a50',teal='currentColor',orange='#c16228',gray='#9caeb0'
const L=(x,y,u,v,c=gray,w=1,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+d+'"/>'
const T=(x,y,t,c=ink,a='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="13" text-anchor="'+a+'">'+t+'</text>'
const D=(x,y,c=teal,r=3)=>'<circle cx="'+x+'" cy="'+y+'" fill="'+c+'" r="'+r+'"/>'
const R=(x,y,w,h,c,o=.13)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" opacity="'+o+'"/>'
const P=(ps,c=teal,w=2)=>'<polyline points="'+ps.join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>'
const curve=(f,c=teal,w=2,n=100)=>P(Array.from({length:n+1},(_,i)=>f(i/n)),c,w)
const ax=(x=30,y=193)=>L(13,y,311,y)+L(x,9,x,207)
const slider=(label,min,max,value,unit='')=>({label,min,max,value,unit})
const choice=(label,options,value=0)=>({label,options,value})
const defs={
analysis:['逐点与一致收敛','把区间右端移近 1，整条曲线还能落进误差带吗？','Lebl《Basic Analysis》§6.2，图 6.3 的一致误差带。',[slider('幂次 n',1,80,12),slider('右端 a（百分位）',50,100,90,'%')],6],
algebra:['残差与最佳逼近','拖动直线上的候选点，找到离 b 最近的位置。','线性代数教材中的正交投影图，参见 Interactive Linear Algebra §6.3。',[slider('候选点横坐标',0,10,6)],7],
real:['按高度逼近积分','把函数的高度向下取整，哪些面积暂时没有算进去？','Axler《Measure, Integration & Real Analysis》第 3 章，简单函数与单调逼近。',[slider('二进分层阶数',0,5,2)],1],
complex:['复平方如何改变网格','观察直线族在 w = z² 下的像，比较交点处的角度。','MIT 18.04 的复平方网格图。',[slider('竖线的实部（十分位）',0,10,5),slider('横线的虚部（十分位）',0,10,5)],1],
prob:['信息把样本分成几块？','两次独立公平抛掷。切换可观察的信息，再选一个事件。','Dey《Probability basics》Lecture 02，有限划分和信息。',[choice('已知信息',['一无所知','第一枚','正面数','两枚结果'],1),choice('想判断',['两枚相同','第一枚正面','至少一正'],0)],0],
stats:['似然的曲率与估计精度','保持成功比例不变，加大样本量，检查似然峰值和宽度。','MIT 18.655 估计方法讲义，Bernoulli 模型的似然与信息。',[slider('样本量（十次为一组）',1,12,3),slider('成功比例（十分位）',1,9,6)],6],
space:['二次曲面的水平截线','同一高度切过不同曲面，何时得到圆、点或空集？','OpenStax《Calculus Volume 3》§2.6，平行截面的构造。',[choice('曲面',['单叶','锥面','双叶','球面']),slider('高度 h（十分位）',-16,16,6)],7],
geo:['曲面上不同方向的弯曲','转动切向，观察两个主方向之间的法曲率。','Shifrin《Differential Geometry》第 2 章，形算子与主方向。',[choice('主曲率组合',['鞍面','圆柱','球面']),slider('方向角 θ',0,180,45,'°')],5],
fa:['凸集与分离直线','两个半径为 1 的闭圆盘。移动右侧圆盘，何时能严格分离？','Boyd 与 Vandenberghe《Convex Optimization》图 2.20，最近点与分离超平面。',[slider('圆心距（十分位）',12,38,28)],9],
pde:['波的依赖锥与热核','固定观察点，改变观察时间。初始位置 y 的扰动能否传到这里？','Stanford Math 220A 的一维波动方程依赖域图，结合 Evans §2.3–2.4。',[slider('时刻 t（十分位）',2,28,15),slider('位置 y（十分位）',-30,30,21)],23]}
Object.assign(defs,newDefs)
export {defs}
const circ=(x,y,r,c=teal)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+c+'" fill="'+c+'" fill-opacity=".09" stroke-width="1.5"/>'
export function diagram(id,[n,m]){
if(newDefs[id])return sketch(id,n,m)
let s='',note='',val=''
if(id==='analysis'){
let a=m/100,k=pow(a,n),x=29+260*a,y=192-166*k
s=R(29,175.4,260*a,16.6,teal)+ax(29,192)+L(29,175.4,299,175.4,orange,1,'4 3')+T(67,168,'ε = 0.1',orange)+L(x,192,x,y,gray,1,'4 3')+curve(t=>[29+260*t,192-166*pow(t,n)],gray,1.3,250)+curve(t=>[29+260*t*a,192-166*pow(t*a,n)],teal,2.5,250)+D(x,y)+T(57,23,'y = xⁿ')+T(x,211,'a')+T(17,205,'0')+T(17,30,'1')
val='a = '+a.toFixed(2)+'，区间上最大值 aⁿ '+(k<.0001?'< 0.0001':'= '+k.toFixed(4))
note=a===1?'端点值始终为 1。即使去掉端点，开区间上的上确界仍是 1。逐点收敛不能让全区间同时进入误差带。':(k<.1?'整段都进入了误差带。':'右端仍有点在误差带外。')+'固定 a < 1 后，最大误差就是 aⁿ。现在把 a 推到 1 试试。'
}
if(id==='algebra'){
const p=(x,y)=>[22+25*x,199-25*y],b=p(4,7),v=p(n,n/2),h=p(6,3)
s=ax(22,199)+L(...p(0,0),...p(11,5.5),teal,2)+L(...b,...h,gray,1.5,'4 3')+P([p(5.6,2.8),p(5.4,3.2),p(5.8,3.4)],ink,1)+L(...v,...b,orange,2.5)+D(...b)+D(...v,orange)+D(...h)+T(165,23,'b = (4, 7)')+T(257,68,'y = x/2')+T(171,146,'垂足 (6, 3)')+T(13,201,'0')
val='残差平方 = '+((4-n)**2+(7-n/2)**2).toFixed(2)
note=n===6?'此时残差 (−2, 4) 与方向 (2, 1) 正交，平方误差达到最小值 20。':'橙线表示残差。把它与向量 (2, 1) 点乘得到 '+(15-2.5*n)+'。这个值非零，沿直线移动还能减小误差。'
}
if(id==='real'){
let k=2**n,area=0
s=ax(27,193)+T(17,23,'1')+T(286,210,'1')+T(63,31,'y = 4x(1−x)')
for(let j=1;j<=k;j++){
let w=sqrt(1-j/k);area+=w/k
s+=R(157-130*w,193-173*j/k,260*w,173/k,teal,.26)+L(157-130*w,193-173*j/k,157+130*w,193-173*j/k,teal,1)
}
s+=curve(t=>[27+260*t,193-173*4*t*(1-t)],orange)+D(157,20,teal,2.8)
val=k+' 层，近似积分 '+area.toFixed(4)+'，真实值 2/3'
note='第 j 层的宽是满足 f(x) ≥ j/'+k+' 的集合长度。高度都为 1/'+k+'。从下方逼近时，遗漏面积为 '+(2/3-area).toFixed(4)+'。'
}
if(id==='complex'){
let a=n/10,b=m/10,pt=(u,v,r)=>r?[234+65*(u*u-v*v),173-65*2*u*v]:[16+132*u,173-132*v]
for(let r of [0,1]){
s+=T(r?234:82,23,r?'像平面 w':'原平面 z')
for(let j=0;j<=10;j++)s+=curve(t=>pt(j/10,t,r),gray,.65)+curve(t=>pt(t,j/10,r),gray,.65)
s+=curve(t=>pt(a,t,r),teal,2.6)+curve(t=>pt(t,b,r),orange,2.6)+D(...pt(a,b,r),ink,3)
}
s+=T(82,198,'0 ≤ x,y ≤ 1')+T(234,198,'w = z²')
val='z = '+a.toFixed(1)+' + '+b.toFixed(1)+'i，|f′(z)| = '+(2*hypot(a,b)).toFixed(2)
note=n||m?'两族曲线在标记点仍然正交。局部线性部分是乘以 2z，转角和缩放对两个方向相同。试把交点移到原点。':'导数为零，两条正半轴的像分别落在正、负实轴上，原先的直角变成平角。'
}
if(id==='prob'){
let groups=[[[0,1,2,3]],[[0,1],[2,3]],[[0],[1,2],[3]],[[0],[1],[2],[3]]][n],A=[[0,3],[2,3],[1,2,3]][m],ok=true
for(let g of groups){
let x=16+73*g[0],w=g.length*73-6,k=g.filter(i=>A.includes(i)).length,bad=k&&k<g.length
if(bad)ok=false
s+=R(x,46,w,86,bad?orange:"#117e71",.09)+'<rect x="'+x+'" y="46" width="'+w+'" height="86" rx="8" fill="none" stroke="'+(bad?orange:"#117e71")+'" stroke-width="1.6"/>'+T(x+w/2,157,k+'/'+g.length,bad?orange:"#117e71")
}
s+=T(160,23,'1 表示正面 · 0 表示反面')+seq(4,i=>T(49+73*i,79,['00','01','10','11'][i])+ (A.includes(i)?D(49+73*i,106,"#117e71",7):circ(49+73*i,106,6,gray)))+T(160,187,'每块中事件发生的条件概率')+T(160,207,'实心点属于目标事件','#117e71')
val=groups.length+' 个信息块，σ 代数含 '+2**groups.length+' 个事件'
note=(ok?'每块都能整体选中或排除，这个事件可由现有信息判断。':'橙框内混有两种答案，当前信息无法判定这个事件。')+'在完整模型里它的概率是 '+A.length+'/4。'
}
if(id==='stats'){
let N=n*10,a=m/10,k=m*n,like=(x,j)=>pow(x/a,j*a)*pow((1-x)/(1-a),j*(1-a))
s=ax(30,187)+T(23,31,'1')+T(295,204,'1')+T(29,205,'0')+T(166,213,'候选参数 p')+L(30+a*264,28,30+a*264,187,gray,1,'4 3')+curve(t=>[30+264*t,187-155*like(t,10)],orange,1.6,300)+curve(t=>[30+264*t,187-155*like(t,N)],teal,2.4,300)+D(30+a*264,32)+T(165,15,'相对似然 L(p) / L(p̂)')
val='k/n = '+k+'/'+N+'，峰值位置 '+a.toFixed(1)
note='橙线固定为 10 次，彩色主线为 '+N+' 次。得分在峰顶为零，负对数似然的二阶导为 n/[p̂(1−p̂)] = '+(N/a/(1-a)).toFixed(1)+'。注意这条曲线不是参数的概率密度。'
}
if(id==='space'){
let h=m/10,sq=z=>[z*z+1,z*z,z*z-1,1-z*z][n],pt=(z,t)=>{let r=sqrt(Math.max(0,sq(z)));return [102+42*r*cos(t*2*PI),106-49*z+10*r*sin(t*2*PI)]}
let a=n===3?1:1.6
for(let j=-16;j<=16;j++){let z=a*j/16;if(sq(z)>=0)s+=curve(t=>pt(z,t),teal,.67)}
for(let [l,r] of n===2?[[-a,-1],[1,a]]:[[-a,a]])s+=seq(14,j=>curve(t=>pt(l+(r-l)*t,j/14),teal,.72))
s+=L(102,8,102,199,gray,1,'3 4')+L(9,106-49*h,192,106-49*h,orange,1.3,'4 3')+T(102,213,'空间曲面')+T(255,213,'俯视截线')+L(200,106,310,106)+L(255,50,255,162)
let k=sq(h)
if(k>0)s+=curve(t=>pt(h,t),orange,3)+circ(255,106,27*sqrt(k),orange)
else if(k===0)s+=D(102,106-49*h,orange,4)+D(255,106,orange,4)
else s+=T(255,89,'空集',orange)
val='h = '+h.toFixed(1)+'，x² + y² = '+k.toFixed(2)
note=['x² + y² − z² = 1','x² + y² = z²','x² + y² − z² = −1','x² + y² + z² = 1'][n]+'。'+(k<0?'平方和不能为负，这一层没有实点。':k===0?'截面缩成一点，检查它是顶点还是锥顶。':'截线是半径为 '+sqrt(k).toFixed(2)+' 的圆。把高度调到 0 和 1 比较。')
}
if(id==='geo'){
let angle=m*PI/180,b=[-1,0,1][n],k=cos(angle)**2+b*sin(angle)**2
let xy=(x,y)=>[87+55*x-24*y,103+10*x+22*y-26*(x*x+b*y*y)]
s=seq(15,j=>curve(t=>xy(2*t-1,j/7-1),teal,.8)+curve(t=>xy(j/7-1,2*t-1),teal,.8))+curve(t=>xy((2*t-1)*cos(angle),(2*t-1)*sin(angle)),orange,3)+D(...xy(0,0),ink)+L(182,100,305,100)+L(244,35,244,166)+curve(t=>[185+118*t,100-51*k*(2*t-1)**2],orange,2.6)+T(85,190,'局部二次模型')+T(245,190,'法截线')+T(158,19,'κ₁ = 1，κ₂ = '+b)
val='θ = '+m+'°，法曲率 '+(abs(k)<.001?0:k).toFixed(2)+'，K = '+b
note='Euler 公式给出 κₙ = cos²θ + κ₂ sin²θ。'+(n===0?'沿 45° 法曲率为零，曲面在此点仍为鞍形。':n===1?'沿母线法曲率为零，横向却在弯曲。':'各方向都一样弯。图中画出切点附近的二阶近似。')
}
if(id==='fa'){
let d=n/10,r=46,a=160-d*r/2,b=320-a
s=circ(a,106,r)+circ(b,106,r,orange)+D(a,106)+D(b,106,orange)+L(a,106,b,106,ink,1,'3 3')+L(160,22,160,181,ink,2)+T(160,16,'x = 0')+T(a,176,'A')+T(b,176,'B')+D(a+r,106)+D(b-r,106,orange)+T(160,207,'f(x, y) = x')
val='sup f(A) = '+(1-d/2).toFixed(2)+'，inf f(B) = '+(d/2-1).toFixed(2)
note=d>2?'两边的投影之间有正间隔。最近点连线的垂直平分线把两闭圆盘严格分开。':d===2?'相切时，两集合共有一点，可以非严格分离，不能严格分离。':'内部重叠。两边都包含同一小球，非零线性泛函无法将它们分开。'
}
if(id==='pde'){
let t=n/10,y=m/10,X=160+y*46,H=111-t*32
s='<polygon fill="currentColor" fill-opacity=".14" stroke="currentColor" points="160,'+H+' '+(160-46*t)+',111 '+(160+46*t)+',111"/>'+L(14,111,306,111)+L(14,198,306,198)+D(160,H)+D(X,111,orange,4)+L(X,111,X,198,orange,1,'3 3')+T(16,17,'波速 c = 1',ink,'start')+T(160,130,'初始区间 [−t, t]')+curve(u=>[22+276*u,198-44*exp(-((6*u-3)**2)/(4*t))])+D(X,198-44*exp(-y*y/(4*t)),orange,4)+T(160,215,'热核相对高度')
val='t = '+t.toFixed(1)+'，y = '+y.toFixed(1)+'，'+(abs(y)<=t?'在锥底内或边界上':'在锥底外')
note='波方程只需锥底内的初值。热核在 y 处与中心高度之比为 '+exp(-y*y/(4*t)).toPrecision(3)+'，虽然可很小，却始终为正。'
}
return {s,note,val}
}
export function lab(c){
let [name,q,ref,params,i]=defs[c.id]
return '<section class="panel experiment"><div class="labbar"><span>图解实验</span><button type="button" data-reset>复位</button></div><h3>'+name+'</h3><p>'+q+'</p><svg role="img" aria-label="'+name+'" viewBox="0 0 320 222"></svg><output></output>'+params.map((p,j)=>'<label>'+p.label+(p.options?'<select aria-label="'+p.label+'">'+p.options.map((s,i)=>'<option '+(i===p.value?'selected':'')+' value="'+i+'">'+s+'</option>').join('')+'</select>':'<input aria-label="'+p.label+'" type="range" min="'+p.min+'" max="'+p.max+'" value="'+p.value+'">')+'</label>').join('')+'<p class="explain"></p><details><summary>图示依据与对应讲义</summary><p>'+ref+'</p><a class="link" href="#'+c.original[i].key+'">'+c.original[i].title+'</a></details></section>'
}
export function wireLabs(c){
document.querySelectorAll('.experiment').forEach(el=>{
let controls=[...el.querySelectorAll('input, select')]
function update(){let {s,note,val}=diagram(c.id,controls.map(x=>+x.value));el.querySelector('svg').innerHTML=s;el.querySelector('output').textContent=val;el.querySelector('.explain').textContent=note}
controls.forEach(x=>{x.oninput=update;x.onchange=update})
el.querySelector('[data-reset]').onclick=()=>{controls.forEach((x,i)=>x.value=defs[c.id][3][i].value);update()};update()
})
}
