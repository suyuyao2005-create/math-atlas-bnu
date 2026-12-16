import {seminars} from './seminars.js'
const specs={
 regression:[0,'第三个观测值',1,8,6,'移动第三个点，观察拟合线怎样穿过样本中心。'],
 advprob:[0,'骰子分组阈值',1,5,3,'只知道点数是否超过阈值，比较各点与所在组的平均。'],
 stochastic:[1,'跳转速率 a',1,8,3,'从第一状态出发，回跳速率为 1，观察第一状态概率的长期变化。'],
 bayes:[1,'十次中成功数',0,10,6,'用均匀先验，观察后验密度随数据移动。'],
 multivar:[1,'相关系数 × 10',-9,9,6,'两项方差为一，观察协方差椭圆的长轴。'],
 timeseries:[1,'自回归系数 × 10',-9,9,-7,'比较前十阶自相关的符号和衰减。'],
 sampling:[1,'抽取人数',1,100,30,'从 100 人中不放回抽样，比较修正前后的方差。'],
 limits:[0,'尖峰高度 n',1,24,6,'固定横轴为单位区间，观察高度和宽度怎样抵消。'],
 advstats:[1,'试验次数 n',1,30,5,'比较只看第一次与改用全部样本的方差。'],
 nonparam:[2,'第六个样本',1,9,5,'其余样本 1、2、3、6、8，重复值怎样改变跳幅？'],
 asymptotic:[1,'展开位置 × 10',-16,16,8,'把切点移到零附近，观察线性项怎样消失。'],
 categorical:[1,'回归系数 × 10',-30,30,12,'截距为零，橙点对应自变量为一时的预测概率。'],
 convex:[0,'支撑位置 × 10',-16,16,-7,'沿抛物线移动切点，观察切线和曲线的位置。'],
 modernpde:[0,'常数源项',1,8,3,'固定两端为零，观察泊松方程的解和能量。'],
 elliptic:[0,'第二方向系数',1,12,4,'比较二次型的单位等值线和方向系数。'],
 nonlinear:[0,'指数 p',2,6,4,'比较非线性通量与线性通量。'],
 advreal:[0,'平均半径 × 10',1,30,16,'函数是单位区间示性函数。中心为 2 时哪个半径最优？'],
 harmonic:[1,'平均项数 n',1,16,6,'观察 Fourier 部分和的平均核，核变尖时总质量怎样变化？'],
 advfa:[0,'保留坐标数',1,18,5,'显示对角元 1/j 的前二十项，橙色为未保留部分。'],
 algtop:[2,'三角形填面',0,1,0,'比较相同边界在有无填面时的同调。'],
 riemgeo:[0,'余纬角（度）',1,179,54,'移动纬圈，比较同样经度变化对应的长度。'],
 scv:[2,'切片位置 × 10',-9,9,3,'沿实 z 轴移动切片。固定 w 积分圆和缺点的位置关系如何？'],
 cxgeo:[0,'正实坐标 z × 10',2,40,16,'两张坐标图分别读作 z 和 1/z。'],
 geoanalysis:[2,'圆周频率 k',1,7,3,'比较单位圆上初始余弦和演化 0.1 个时间单位后的形状。'],
 commalg:[1,'分母 s',1,12,5,'在 (3) 处局部化，哪些数可作分母？'],
 alggeo:[2,'切点横坐标 × 10',-16,16,10,'观察抛物线的切空间怎样移动。'],
 homology:[2,'乘数 n',1,12,4,'模 12 乘 n 后，哪些元素会归零？'],
 algnumber:[1,'待检验范数',1,25,6,'在整数格上寻找满足 a²+5b²=N 的点。'],
 liealg:[2,'权的步数',0,5,2,'从权 −5 出发，在五次齐次多项式中重复作用升算子。'],
 rep:[0,'原向量第二坐标',-4,4,1,'交换两个坐标再取平均，中点落在哪里？'],
 combin:[0,'队员人数 k',1,8,3,'八人中选队员并指定队长，比较两种计数次序。'],
 graph:[1,'圈上顶点数',3,10,6,'删去橙边得到生成树，再删一条会怎样？'],
 graphics:[1,'深度 z',1,8,4,'侧视图中像平面位于深度 1，物体高度为 2。'],
 logic:[1,'关系表列偏移',0,3,1,'每一行都能找到见证，是否有一整列为真？']
}
export const labs=Object.fromEntries(Object.entries(specs).map(([id,[i,label,min,max,value,q]])=>{
 const u=seminars[id].units[i]
 return [id,[u.title,q,u.intuition,[{label,min,max,value}],i]]
}))
const {sqrt,abs,sin,cos,PI,exp}=Math,c='currentColor',a='#bb672c',g='#a3b9b5'
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const dot=(x,y,r=4,k=c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${k}"/>`
const line=(x,y,X,Y,k=c,w=1.8)=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${k}" stroke-width="${w}"/>`
const text=(x,y,v)=>`<text x="${x}" y="${y}" font-family="Georgia,serif" font-size="14" text-anchor="middle" fill="currentColor">${v}</text>`
const ellipse=(x,y,r,h,k=c,angle=0)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${k}" fill-opacity=".07" stroke="${k}" stroke-width="1.7" transform="rotate(${angle} ${x} ${y})"/>`
const fmt=x=>Number(x.toFixed(3))
const product=n=>n<2?1:n*product(n-1)
export function explore(id,n){
 let s=''
 const t=n/10,end=(v,note)=>({s,val:String(v),note})
 const axes=(x0,x1,y0,y1)=>{
  const X=x=>32+256*(x-x0)/(x1-x0),Y=y=>184-154*(y-y0)/(y1-y0)
  const z=Y(Math.max(0,y0))
  s+=line(32,z,288,z,g)+line(X(Math.max(x0,0)),30,X(Math.max(x0,0)),184,g)+text(32,205,fmt(x0))+text(288,205,fmt(x1))+text(X(Math.max(0,x0)),19,fmt(y1))
  const plot=(f,k=c)=>{
   let d='',move=true
   for(let i=0;i<=240;i++){
    const x=x0+(x1-x0)*i/240,y=f(x)
    if(y<y0||y>y1){move=true;continue}
    d+=(move?'M':'L')+X(x).toFixed(2)+' '+Y(y).toFixed(2)
    move=false
   }
   s+=`<path d="${d}" fill="none" stroke="${k}" stroke-width="2"/>`
  }
  const pt=(x,y,k=a)=>{s+=dot(X(x),Y(y),4,k)}
  const seg=(x,y,u,v,k=c,w=2)=>{s+=line(X(x),Y(y),X(u),Y(v),k,w)}
  return {plot,pt,seg}
 }
 if(id==='regression'){
  const {plot,pt,seg}=axes(-.2,2.2,-1,9),b=(n-1)/2,m=(3+n)/3,f=x=>m+b*(x-1)
  plot(f);[1,2,n].forEach((y,x)=>{seg(x,y,x,f(x),g);pt(x,y)});pt(1,m,c)
  return end('斜率 '+fmt(b)+'　中心 (1, '+fmt(m)+')','橙点到直线的有向竖直距离相加为零。')
 }
 if(id==='advprob'){
  const {pt,seg}=axes(0,7,0,7),l=(n+1)/2,r=(n+7)/2
  seg(.5,l,n+.5,l);seg(n+.5,r,6.5,r)
  for(let i=1;i<=6;i++){seg(i,i,i,i<=n?l:r,g);pt(i,i)}
  return end('两组均值 '+l+' 和 '+r,'将两组均值按各自点数加权，仍得到 3.5。')
 }
 if(id==='stochastic'){
  const {plot,seg}=axes(0,3,0,1),p=1/(1+n)
  seg(0,p,3,p,a);plot(x=>p+(1-p)*exp(-(1+n)*x))
  return end('平衡概率 '+fmt(p),'橙线处进入和离开状态 1 的平均流量相等。')
 }
 if(id==='bayes'){
  const {plot,pt}=axes(0,1,0,11),f=x=>product(11)/product(n)/product(10-n)*x**n*(1-x)**(10-n)
  plot(f);pt(n/10,f(n/10))
  return end('Beta('+(1+n)+', '+(11-n)+')　均值 '+fmt((n+1)/12),'橙点标出最高密度处。后验均值被拉向 1/2。')
 }
 if(id==='multivar'||id==='elliptic'){
  const p=id==='multivar',r=p?69*sqrt(1+t):87,h=p?69*sqrt(1-t):87/sqrt(n)
  s=line(45,110,275,110,g)+line(160,8,160,212,g)+ellipse(160,110,r,h,c,p?-45:0)
  if(p)s+=line(160-r*.707,110+r*.707,160+r*.707,110-r*.707,a)
  return end(p?'最大特征值 '+fmt(1+abs(t)):'λ = 1，Λ = '+n,p?'橙线是和的方向。负相关时差的方向方差更大。':'固定二次型为 1，系数越大，允许位移越短。')
 }
 if(id==='timeseries'||id==='advfa'){
  const ar=id==='timeseries',{seg}=axes(0,ar?10:20,ar?-1:0,1)
  for(let i=ar?0:1;i<=(ar?10:20);i++)seg(i,0,i,ar?t**i:1/i,!ar&&i>n?a:c,7)
  return end(ar?'第三阶相关 '+fmt(t**3):'截断误差 '+fmt(1/(n+1)),ar?'零阶相关恒为一，其后逐项乘同一个系数。':'橙色最高项决定算子范数误差。')
 }
 if(id==='sampling'||id==='advstats'){
  const sample=id==='sampling',m=sample?100:30,{plot,pt}=axes(1,m,0,1),f=x=>sample?(1-x/m)/x:1/x
  plot(x=>sample?1/x:1,g);plot(f);pt(n,f(n))
  return end('相对方差 '+fmt(f(n)),sample?'以 S² 为单位，灰线省略了有限总体修正。':'以单次观测方差为单位，平均后方差是它的 1/n。')
 }
 if(id==='limits'){
  const {seg}=axes(0,1,0,24)
  seg(0,0,0,n);seg(0,n,1/n,n);seg(1/n,n,1/n,0,a)
  return end('高 '+n+' × 宽 1/'+n+' = 1','固定任意正横坐标，尖峰最终都会移到它的左侧。')
 }
 if(id==='nonparam'){
  const {seg,pt}=axes(0,10,0,1),xs=[1,2,3,6,8,n].sort((a,b)=>a-b)
  xs.forEach((x,i)=>{seg(xs[i-1]||0,i/6,x,i/6);seg(x,i/6,x,(i+1)/6,g)})
  seg(xs[5],1,10,1);pt(n,xs.filter(x=>x<=n).length/6)
  return end('在 '+n+' 处跳跃 '+xs.filter(x=>x===n).length+'/6','跳点取右侧的值。')
 }
 if(['asymptotic','convex','alggeo'].includes(id)){
  const {plot,pt}=axes(-2,2,-1,4)
  plot(x=>x*x);plot(x=>2*t*x-t*t,a);pt(t,t*t)
  return end('x = '+t+'　斜率 '+fmt(2*t),{convex:'曲线减切线永远非负。',alggeo:'切向量的纵坐标等于斜率乘横坐标。',asymptotic:'在零点线性部分恒为零，要看二次误差。'}[id])
 }
 if(id==='categorical'){
  const {plot,pt}=axes(-4,4,0,1),f=x=>1/(1+exp(-t*x))
  plot(f);pt(1,f(1))
  return end('优势比 '+fmt(exp(t))+'　概率 '+fmt(f(1)),'曲线一直经过 (0, 0.5)。')
 }
 if(id==='modernpde'){
  const {plot}=axes(0,1,0,1)
  plot(x=>n*x*(1-x)/2)
  return end('中点值 '+n/8+'　梯度能量 '+fmt(n*n/12),'源项加倍，梯度平方积分变成四倍。')
 }
 if(id==='nonlinear'){
  const {plot}=axes(-1,1,-1,1)
  plot(x=>x,g);plot(x=>x*abs(x)**(n-2))
  return end('梯度 0.5 时通量 '+fmt(.5**(n-1)),'曲线严格递增。指数越大，原点附近越平。')
 }
 if(id==='advreal'){
  const {seg}=axes(-1,5,0,1.2)
  seg(0,0,0,1);seg(0,1,1,1);seg(1,1,1,0);seg(2-t,.3,2+t,.3,a,5)
  return end('平均 '+fmt(Math.min(1,Math.max(0,t-1))/(2*t)),'橙色窗口半径大于 2 后，覆盖的质量不再增加，分母继续增大。')
 }
 if(id==='harmonic'){
  const {plot}=axes(-PI,PI,0,16)
  plot(x=>abs(x)<1e-8?n:(sin(n*x/2)/sin(x/2))**2/n)
  return end('峰高 '+n+'　归一化积分 1','有限等比和的模方保证所有权重非负。')
 }
 if(id==='geoanalysis'){
  const {plot}=axes(-PI,PI,-1,1),amp=exp(-.1*n*n)
  plot(x=>cos(n*x),g);plot(x=>amp*cos(n*x))
  return end('相对振幅 '+fmt(amp),'频率越高，衰减越快。')
 }
 if(id==='riemgeo'){
  const r=n*PI/180
  s=ellipse(160,110,86,86)+ellipse(160,110,32,86,g)+ellipse(160,110-86*cos(r),86*sin(r),14*sin(r),a)
  return end('纬圈周长 '+fmt(2*PI*sin(r)),'赤道最宽，两极附近缩成很小的圆。')
 }
 if(id==='scv'){
  s=line(24,110,296,110,g)+dot(160,110,5,a)+ellipse(160+95*t,110,19,73)+line(160+95*t,37,160,110,g)
  return end('z = '+t+'　积分圆 |w| = 1','横轴是实 z，圆在复 w 平面中。即使切片穿过缺点，圆周也不会经过它。')
 }
 if(id==='cxgeo'){
  const {plot,pt}=axes(0,5,0,5);plot(x=>1/x);pt(t,1/t)
  return end('z = '+t+'　w = '+fmt(1/t),'两个坐标乘积为一，一个趋于无穷时另一个靠近零。')
 }
 if(id==='algtop'||id==='graph'){
  const m=id==='graph'?n:3,pt=i=>[160+88*sin(2*PI*i/m),112-88*cos(2*PI*i/m)]
  if(id==='algtop'&&n)s=`<polygon points="${repeat(3,i=>pt(i).join(',')+' ')}" fill="currentColor" fill-opacity=".3"/>`
  s+=repeat(m,i=>line(...pt(i),...pt(i+1),i===m-1&&id==='graph'?a:c,3)+dot(...pt(i),5))
  return id==='graph'?end(m+' 个顶点　树有 '+(m-1)+' 条边','树中两点间简单路径唯一，继续删边就失去连通性。'):end(n?'第一同调为零':'第一同调为整数群',n?'整圈是这个面的边界，取商后消失。':'没有可以填充的面，闭链仍保留一个自由生成元。')
 }
 if(id==='commalg'||id==='homology'){
  const local=id==='commalg'
  let z=0
  s=repeat(12,i=>{
   const j=i+(local?1:0),hit=local?j%3===0:(i*n)%12===0
   if(hit)z++
   const x=160+86*sin(PI*i/6),y=110-86*cos(PI*i/6)
   return ellipse(x,y,13,13,hit?a:c)+text(x,y+5,j)+(j===n&&local?line(160,110,x,y,a):'')
  })
  return local?end(n+(n%3?' 可作分母':' 不可作分母'),'橙色数字是素理想 (3) 中的数。'):end('核含 '+z+' 个元素','橙色元素恰好在乘法映射下归零，个数等于最大公因数。')
 }
 if(id==='algnumber'){
  let z=0;s=ellipse(160,110,23*sqrt(n),23*sqrt(n/5))
  s+=repeat(11,i=>repeat(7,j=>{
   const hit=(i-5)**2+5*(j-3)**2===n
   if(hit)z++
   return dot(160+23*(i-5),110-23*(j-3),hit?5:2,hit?a:g)
  }))
  return end('N = '+n+'　整数解 '+z+' 个','橙色格点满足范数方程。尝试 2、3、4 和 6。')
 }
 if(id==='liealg'){
  s=repeat(6,i=>line(45+42*i,163-22*i,45+42*i,180,g)+dot(45+42*i,163-22*i,6,i===n?a:c)+text(45+42*i,200,i*2-5)+(i?line(3+42*i,185-22*i,45+42*i,163-22*i):''))
  return end('当前权 '+(2*n-5),'E = x ∂/∂y 将一个 y 换成 x，权增加 2。到达 x⁵ 时再作用便为零。')
 }
 if(id==='rep'){
  const {seg,pt}=axes(-4,4,-4,4)
  seg(-4,-4,4,4,g);seg(2,n,n,2);pt(n,2,c);pt(2,n,c);pt(1+n/2,1+n/2)
  return end('平均坐标均为 '+(1+n/2),'交换前后两点的中点在对角线上，对称化投影消去反对称分量。')
 }
 if(id==='combin'){
  const m=product(8)/product(n)/product(8-n)
  s=repeat(8,i=>ellipse(62+i%4*65,72+70*Math.floor(i/4),21,21,i===0?a:i<n?c:g)+text(62+i%4*65,77+70*Math.floor(i/4),i+1))
  return end(n+' × '+m+' = 8 × '+(n*m/8),'橙色标出队长，绿色为其他队员。既能最后选队长，也能先选队长。')
 }
 if(id==='graphics'){
  s=line(24,184,297,184,g)+line(56,20,56,194,a)+line(24,184,24+32*n,40)+line(24+32*n,184,24+32*n,40,c,4)+dot(56,184-144/n,5,a)+dot(24,184)
  return end('像高 '+fmt(2/n),'从左下方相机中心到物体顶端画射线，橙点是它与像平面的交点。')
 }
 if(id==='logic'){
  s=repeat(4,i=>repeat(4,j=>ellipse(94+44*j,44+44*i,14,14,g)+(j===(i+n)%4?dot(94+44*j,44+44*i,8):'')))
  return end('每行有一个真值，整列全真的列数为 0','选取见证的规则随行号变化。这是交换量词次序的反例。')
 }
 throw Error(id)
}
