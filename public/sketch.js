import {labs,explore} from './seminar-plots.js'
const {cos,sin,PI,sqrt,exp,abs,pow}=Math, tau=2*PI
const c='currentColor',a='#bf6c31',g='#97afae'
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const dot=(x,y,r=3,k=c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${k}"/>`
const circle=(x,y,r,k=c,o=.05)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${k}" stroke-width="1.5" fill="${k}" fill-opacity="${o}"/>`
const line=(x,y,X,Y,k=c,w=1.4)=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${k}" stroke-width="${w}"/>`
const curve=(f,k=c,w=1.8,n=100)=>`<polyline points="${many(n+1,i=>f(i/n).map(x=>x.toFixed(2)).join(',')+' ')}" stroke="${k}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`
const label=(x,y,t)=>`<text x="${x}" y="${y}" font-family="Georgia,serif" font-size="14" fill="currentColor" text-anchor="middle">${t}</text>`
const rect=(x,y,w,h,k=c,o=.14)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${k}" fill="${k}" fill-opacity="${o}"/>`
const def=(i,t,q,l,min,max,value,ref)=>[t,q,ref,[{label:l,min,max,value}],i]
export const newDefs={
...labs,
abstract:def(1,'一个元素能生成多大的群？','在模 12 加法群里反复走相同的步子。哪一步第一次回到零？','步长 k',1,11,5,'把循环群中的重复相加画在钟面上。'),
ode:def(1,'一片斜率，一族解','每一小段都给出方程 y′ = y 的局部方向。改变初值，看曲线会不会相交。','初值（十分位）',-10,10,6,'方向场与过给定初值的指数曲线。'),
model:def(0,'借车与还车之间','一座车站有 12 个车位。按每小时的净流量更新库存，观察何时开始缺车。','初始库存',0,12,7,'分时段库存守恒，假设每时段只有净借出或净归还。'),
topology:def(13,'开集何时切断区间？','取实直线上的两个开区间，保持半径为 1。移动第二个区间，看并集能否连通。','中心距（十分位）',0,30,18,'开区间的相交与连通并。'),
measure:def(13,'知道的信息决定平均值','八个等可能结果依次取值 1、7、3、5、8、6、2、4。橙线给出每块上的条件期望。','二等分的轮数',0,3,2,'有限划分上的条件期望，每块内用等权平均。'),
numeric:def(2,'二分法如何夹住根？','在 [1,2] 上求 x² − 2 的零点。每做一次符号检验，保留变号的一半。','已完成轮数',0,9,2,'连续函数的介值定理与区间长度估计。'),
process:def(2,'从一步转移看到平稳分布','从 A 出发。每步 A 有 0.3 的概率到 B，B 有 0.2 的概率到 A。','时间步数',0,12,4,'全概率公式给出下一时刻的边缘分布。'),
galois:def(6,'子群与固定域的反向包含','在有理数域中添入 √2、√3。依次允许更多符号改变，观察还能固定哪些基向量。','独立变号的个数',0,2,1,'四个实嵌入在基 1、√2、√3、√6 上的作用。'),
fourier:def(5,'方波的部分和','把奇数频率依次加回去。留意跳跃点附近峰值的高度和宽度。','保留的奇频项数',1,32,6,'取周期 2π、左右值为 ±1 的奇方波。'),
number:def(9,'平方剩余的配对','把模奇素数 p 的各个数映到它的平方。为什么除零以外都有两条线汇合？','选择素数的序号',1,6,4,'在域中分解 x²−y²。'),
intuitive:def(2,'沿纸带的边缘走','将纸带扭转若干个半圈后粘合。沿橙色边走一周，回到出发点了吗？','半扭转次数',0,5,1,'参数化纸带的两条边在接缝处的配对。'),
manifold:def(0,'一张坐标图能覆盖整个圆吗？','从北极引直线穿过圆上的点，延长到赤道直线，观察坐标。','离北极的角度（度）',5,355,65,'单位圆的球极投影，用低一维的例子理解坐标奇点。'),
globalgeo:def(4,'球面三角形的角盈','从北极沿两条经线走到赤道，取较短赤道弧闭合。三角形内角和多出了多少？','经度差（度）',10,170,90,'单位球上由大圆弧围成的三角形。'),
riemann:def(2,'绕一圈回到哪一支？','左边的 z 沿单位圆运动，右边连续跟踪一个平方根。','转过角度（度）',0,720,270,'映射 w ↦ w² 在去心平面上的二重覆盖。'),
foundations:def(6,'走向圆盘的边界','沿单位圆盘的一条半径走相同的欧氏距离。比较每段的双曲长度。','欧氏半径（百分位）',0,99,75,'Poincaré 圆盘的径向线元为 2 dr/(1−r²)。'),
sets:def(6,'对角线上逐位取反','每一行代表一个集合的特征序列前缀。橙色方格标出被选中的对角项。','已翻转的位数',1,6,4,'用有限前缀演示 Cantor 对角线论证。'),
algtopics:def(6,'把一个向量沿群作用取平均','让循环群在平面上作等角旋转。对一个非零向量的所有像取平均。','群的阶',1,12,5,'有限群表示中的平均算子把向量投到不变子空间。'),
opt:def(4,'步长为何会让下降法发散？','对 f(x)=x²/2 从 1 出发。观察相邻两步是否越过极小点。','步长（十分位）',1,23,15,'迭代式为 xₖ₊₁=(1−α)xₖ，图示前五步。'),
coding:def(5,'二分查找的边界','在非降数组中找第一个不小于目标的下标。每一行代表一轮判断前的区间。','目标值',0,16,7,'半开区间 [l,r) 对应仍未分类的元素。'),
teaching:def(3,'第 k 层到底多了几个点？','先数最右列，再数最下行。橙色拐角为什么要减去一次？','正方形边长 k',1,11,6,'从正方形点阵读出奇数和的逐层分解。')
}
const ring=(i,n,x=160,y=106,r=77)=>[x+r*sin(tau*i/n),y-r*cos(tau*i/n)]
export function sketch(id,n){
if(labs[id])return explore(id,n)
let s='',val,note
if(id==='abstract'){
 let i=0;s=circle(160,106,77)+many(12,j=>dot(...ring(j,12),3,g)+label(...ring(j,12,160,111,96),j))
 do{s+=line(...ring(i*n,12),...ring((i+1)*n,12))+dot(...ring(i*n,12),4);i++}while(i*n%12)
 val='k = '+n+'，轨道大小为 '+i;note='第一次返回要求步数乘 k 被 12 整除，最少要走 12 / gcd(12,k) 步。'
}else if(id==='ode'){
 s=many(13,i=>many(9,j=>{let x=16+24*i,y=110+(j-4)*22,d=8/Math.hypot(1,(y-110)/50);return line(x-d,y-d*(y-110)/50,x+d,y+d*(y-110)/50,g,1)}))
 s+=line(8,110,312,110,g)+line(194,8,194,212,g)+curve(t=>[14+t*290,110-3*n*exp((t*290-180)/100)],c,2.5)+dot(194,110-3*n,4,a)
 val='y(0) = '+n/10;note='过橙点的解是 y(0)eᵗ。初值之差也乘上同一个正因子，两条不同的轨道在有限时间内不会相交。'
}else if(id==='model'){
 let y=n,loss=0
 s=line(12,185,305,185,g)+line(12,41,305,41,g)+many(9,i=>{let v=y+[0,-3,-4,2,4,3,-2,-4,1][i];if(v<0)loss-=v;y=Math.max(0,Math.min(v,12));return rect(19+32*i,185-y*12,22,12*y,y===v?c:a)+label(30+32*i,178-y*12,y)+label(30+32*i,204,i)})
 val='8 小时后剩 '+y+' 辆，缺车 '+loss+' 辆次';note='库存被限制在 0 到 12 之间。每小时净变化为 −3、−4、+2、+4、+3、−2、−4、+1。零以下的部分是未满足的借车需求。'
}else if(id==='topology'){
 let x=90+4.7*n
 s=line(16,110,305,110,g)+[90,x].map((v,i)=>{let y=i?145:75,k=i?a:c;return line(v-47,y,v+47,y,k,4)+[-47,47].map(d=>line(v+d,y,v+d,110,g)+dot(v+d,y,6,'white')+circle(v+d,y,6,k,0)).join('')}).join('')+label(90,55,'(−1, 1)')+label(x,174,'(d−1, d+1)')
 val='d = '+n/10+'，并集'+(n<20?'连通':'不连通');note=n===20?'两个开端点的坐标相同，却都不包含这个点。':n<20?'有公共点，两个区间的并仍为区间。':'中间有缺口，两块本身就给出了不相交的相对开分割。'
}else if(id==='measure'){
 let v=[1,7,3,5,8,6,2,4],b=8>>n,e=0
 s=many(8,i=>rect(i*35+23,190-v[i]*19,28,v[i]*19)+label(i*35+37,206,v[i]))+many(8/b,i=>{
 let u=v.slice(i*b,i*b+b),avg=u.reduce((x,y)=>x+y)/b;e+=u.reduce((x,y)=>x+(y-avg)**2,0)
 return line(20+i*b*35,190-19*avg,19+(i+1)*b*35,190-19*avg,a,3)+line(20+i*b*35,29,20+i*b*35,192,g,1)})
 val=8/b+' 个信息块，均方误差 '+e/8;note='每个块里的正负偏差刚好抵消。知道的信息越细，可供选择的预测越多，最小均方误差不会增加。'
}else if(id==='numeric'){
 let l=1,r=2
 for(let i=0;i<n;i++){let m=(l+r)/2;if(m*m>2)r=m;else l=m}
 const X=x=>24+272*(x-1)
 s=rect(X(l),18,X(r)-X(l),175)+line(10,134,310,134,g)+curve(t=>[24+272*t,134-55*((1+t)**2-2)])+dot(X(sqrt(2)),134,4,a)+label(24,210,1)+label(296,210,2)
 val='区间 ['+l+', '+r+']';note='取中点作近似，绝对误差至多为 '+(r-l)/2+'。这个保证只用到了连续性与端点变号。'
}else if(id==='process'){
 let p=.4+.6*.5**n
 s=line(15,177,304,177,g)+many(13,i=>rect(19+i*22,177-145*(.4+.6*.5**i),15,145*(.4+.6*.5**i),c,i<=n?.28:.04))+line(15,119,304,119,a,2)+dot(26+22*n,177-p*145,4,a)+label(160,200,'P(Xₖ = A)')
 val='第 '+n+' 步处于 A 的概率为 '+p.toFixed(5);note='下一步的概率是 0.7p + 0.2(1−p)。减去不动点 0.4 后，每步偏差恰好减半。'
}else if(id==='galois'){
 s=many(4,i=>label(86+55*i,32,['1','√2','√3','√6'][i])+many(4,j=>rect(64+55*i,44+j*39,45,32,j<2**n?c:g,j<2**n?.18:.02)+label(86+55*i,66+j*39,((i&j)===1||(i&j)===2)?'−':'+')))
 val='固定域为 '+['ℚ(√2,√3)','ℚ(√3)','ℚ'][n];note='每行是一种变号，依次为不变、只变 √2、只变 √3、两者都变。看高亮行中始终为正的列，它们张成固定域。'
}else if(id==='fourier'){
 s=line(13,110,307,110,g)+line(160,12,160,208,g)+line(15,172,160,172,a)+line(160,48,305,48,a)+curve(t=>{let y=0;for(let k=1;k<2*n;k+=2)y+=sin(k*tau*(t-.5))/k;return [15+290*t,110-y*248/PI]},c,1.8,480)
 val='最高频率 '+(2*n-1)+'，跳跃点处部分和为 0';note='跳跃点收敛到两侧极限的平均值。附近的振荡带会变窄，最大过冲却不会消失，这就是 Gibbs 现象。'
}else if(id==='number'){
 const p=[3,5,7,11,13,17][n-1],X=i=>26+268*i/(p-1)
 s=many(p,i=>{let j=i*i%p;return line(X(i),50,X(j),167,i%2?c:a)+dot(X(i),50)+dot(X(j),167)+label(X(i),40,i)+label(X(i),188,i)})
 val='模 '+p+'，非零平方剩余共 '+(p-1)/2+' 个';note='若两个数的平方同余，差与和的乘积为零。模素数时其中一项为零，故非零原像成 ± 配对。'
}
else if(id==='intuitive'){
 const f=(t,r)=>{let u=t*tau,b=94+r*cos(n*u/2);return [160+b*cos(u),105+.57*b*sin(u)+r*sin(n*u/2)]}
 s=many(48,i=>line(...f(i/48,-23),...f(i/48,23),c,.85))+curve(t=>f(t,-23))+curve(t=>f(t,23),a,2.5)+dot(...f(0,23),4,a)
 val='边界有 '+(n%2?1:2)+' 个连通分支';note=n%2?'一周以后走到了另一侧，再走一周才回到起点。两条参数边其实连成同一个圈。':'一周就能回到出发点，两侧各自成为一条闭曲线。'
}else if(id==='manifold'){
 const u=n*PI/180,x=sin(u)/(1-cos(u)),r=73,k=Math.min(1,147/abs(r*x))
 s=circle(160,108,r)+line(9,108,311,108,g)+line(160,35,160+k*x*r,35+k*r,a)+dot(160+r*sin(u),108-r*cos(u),4)+dot(160,35)+label(160,23,'N')+(k===1?dot(160+x*r,108,4,a):'')
 val='投影坐标 '+x.toFixed(3)+(k===1?'':'，超出图框');note='直线与赤道的交点坐标是 sin θ / (1−cos θ)。接近北极时分母趋零，必须换另一张图。'
}else if(id==='globalgeo'){
 const b=n*PI/360,f=(t,j)=>[160+86*sin(t*PI/2)*sin(j),110-85*cos(t*PI/2)+20*sin(t*PI/2)*cos(j)]
 s=circle(160,110,86)+curve(t=>f(1,t*tau),g,1)+many(7,i=>curve(t=>f(t,-b+i*b/3),c,1))+curve(t=>f(1,-b+2*b*t),a,3)+curve(t=>f(t,-b),a)+curve(t=>f(t,b),a)+dot(160,25)
 val='内角和 '+(180+n)+'°，面积 '+(2*b).toFixed(3);note='赤道与两条经线垂直。球面三角形的角盈正是经度差。单位球的曲率为 1，面积就是用弧度量出的角盈。'
}else if(id==='riemann'){
 s=[80,240].map((x,i)=>{let r=56,u=n*PI/180/(i+1),X=x+r*cos(u),Y=108-r*sin(u);return circle(x,108,r)+line(x-r-10,108,x+r+10,108,g)+line(x,42,x,174,g)+line(x,108,X,Y,c,2)+dot(X,Y,5,a)+label(x,196,i?'w':'z')}).join('')
 val='z 走过 '+n+'°，w 走过 '+n/2+'°';note='角度连续折半。走 360° 时起始根 1 变成 −1，走 720° 才回到 1。'
}else if(id==='foundations'){
 let r=n/100
 s=circle(160,110,92)+many(5,i=>circle(160,110,92*Math.tanh((i+1)/2),c,0))+line(160,110,160+r*92,110,a,3)+dot(160+r*92,110,4,a)
 val='到原点的双曲距离为 '+Math.log((1+r)/(1-r)).toFixed(3);note='细圆依次代表双曲距离 1 到 5。积分得到 ln((1+r)/(1−r))，欧氏半径趋于 1 时它趋于无穷。'
}else if(id==='sets'){
 const bit=(i,j)=>(i*i+j*3+Math.floor(i*j/2)+1)%2
 s=many(6,i=>many(6,j=>rect(73+j*29,10+i*27,26,25,i===j&&i<n?a:c,i===j&&i<n?.35:.05)+label(86+29*j,28+i*27,bit(i,j)))+label(86+29*i,202,i<n?1-bit(i,i):'·'))+line(68,180,250,180,g)
 val='新序列已与前 '+n+' 行分别错开一位';note='第 i 位专门与第 i 行相反。把这个规则用于任意可数张表的所有行，就得到未出现在表中的序列。'
}else if(id==='algtopics'){
 s=circle(160,110,85)+many(n,i=>line(160,110,...ring(i,n,160,110,85))+dot(...ring(i,n,160,110,85),4))+dot(160,n===1?25:110,5,a)
 val='平均向量长度 '+(n===1?1:0);note='旋转只会重新排列这些向量，故平均值保持不变。非平凡平面旋转没有非零不动向量。'
}else if(id==='opt'){
 const f=x=>[160+36*x,191-12*x*x],r=1-n/10
 s=line(14,191,306,191,g)+curve(t=>f(7.6*t-3.8))+many(5,i=>line(...f(r**i),...f(r**(i+1)),a,1.4)+dot(...f(r**i),3,a))+dot(...f(r**5),4)
 val='α = '+n/10+'，第五步 x = '+(r**5).toFixed(4);note=abs(r)<1?'误差乘子的绝对值小于 1，迭代收敛。步长超过 1 时会交替换边。':n===20?'每次都换边，函数值却不降。':'每次换边后离原点更远，迭代发散。'
}else if(id==='coding'){
 let v=[1,3,3,5,7,9,11,15],l=0,r=8,i=0
 do{let m=l+Math.floor((r-l)/2),y=20+38*i++
 s+=many(8,j=>rect(22+34*j,y,31,30,j<l||j>=r?g:j===m?a:c,j<l||j>=r?.04:.23)+label(37+34*j,y+20,v[j]))
 if(l===r){s+=line(20+34*l,y-3,20+34*l,y+33,a,3);break}
 if(v[m]<n)l=m+1;else r=m
 }while(i<6)
 val='目标 '+n+'，插入下标 '+l;note='橙色格是本轮中点，灰色格已经分类。遇到相等仍向左找，最终竖线就是第一个不小于目标的位置。'
}else if(id==='teaching'){
 let d=174/Math.max(n-1,2)
 s=many(n,i=>many(n,j=>dot(160+(i-(n-1)/2)*d,108+(j-(n-1)/2)*d,Math.min(9,d*.31),i===n-1&&j===n-1?a:i===n-1||j===n-1?c:g)))
 val=n+' + '+n+' − 1 = '+(2*n-1)+' 个新点';note='把右列和底行各数一次，拐角被数了两遍。再把所有层相加，就得到前 k 个正奇数的和。'
}
return {s,val,note}
}
export function art(id){
 let n=newDefs[id][3][0].value,s=sketch(id,n).s
 if(id==='topology'){
   const f=(u,v)=>[160+(98+34*cos(v))*cos(u),108+.41*(98+34*cos(v))*sin(u)+31*sin(v)]
   s=many(32,i=>curve(t=>f(i*tau/32,t*tau),c,.95,46))+many(14,i=>curve(t=>f(t*tau,i*tau/14),c,1,90))
 }
 if(id==='ode')s+=many(5,i=>curve(t=>[14+t*290,110-(-30+i*12)*exp((t*290-180)/100)],c,1))
 return `<svg aria-hidden="true" viewBox="0 0 360 134"><g transform="translate(82 1) scale(.61)">${s.replaceAll(a,c).replaceAll(g,c).replaceAll('font-size="14"','font-size="16"')}</g></svg>`
}
