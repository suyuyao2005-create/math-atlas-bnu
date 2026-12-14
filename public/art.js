import {newDefs,art} from './sketch.js'
const {cos,sin,PI,exp}=Math
const tau=PI*2
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const points=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n).map(x=>x.toFixed(2)).join(',')).join(' ')
const line=(x,y,u,v,a='')=>'<path d="M'+x+','+y+'L'+u+','+v+'" '+a+'/>'
const curve=(f,a='',n=70)=>'<polyline points="'+points(n,f)+'" '+a+'/>'
const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" stroke="none" fill="currentColor" font-family="Georgia,serif" font-size="13" font-style="italic">'+t+'</text>'
const dash='stroke-dasharray="4 4" opacity=".68"', bold='stroke-width="2"', area='fill="currentColor" fill-opacity=".13"'
const dot=(x,y,r=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="currentColor"/>'
const grid=(f,n,m=n)=>seq(n+1,i=>curve(t=>f(t,i/n)))+seq(m+1,i=>curve(t=>f(i/m,t)))
export function logo(){return '<svg viewBox="-25 -25 50 50" fill="none" stroke="currentColor" stroke-width="1.65">'+seq(8,i=>'<ellipse rx="10.5" ry="22.4" transform="rotate('+i*22.5+')"/>')+'</svg>'}
export function picture(id){
if(newDefs[id])return art(id)
let s='',arr='marker-end="url(#a'+id+')"',axis=(x,y)=>'<g opacity=".58">'+line(48,y,316,y,arr)+line(x,123,x,12,arr)+'</g>'+label(320,y+4,'x')+label(x-14,15,'y')
if(id==='analysis'){
const f=t=>[55+t*255,73-40*sin(t*7.5-.85)]
s=axis(84,73)
s+='<polygon points="84,73 '+points(60,t=>f(.113333+t*PI/7.5))+'" '+area+' stroke="none"/>'
s+=seq(31,i=>{let [x,y]=f(.113333+i*PI/225);return line(x,73,x,y,'opacity=".32"')})
s+=curve(f,bold)+line(132,73,132,33,dash)+dot(132,33)+dot(191,73)+label(147,26,'f (x)')+label(119,90,'a')+label(189,90,'b')
}
if(id==='algebra'){
const p=(i,j,k)=>[165+85*i-55*j+14*k,99-18*i-23*j-49*k]
s=seq(6,i=>line(...p(-.4,i*.4-.5,0),...p(1.6,i*.4-.5,0),'opacity=".2"')+line(...p(i*.4-.4,-.5,0),...p(i*.4-.4,1.5,0),'opacity=".2"'))
for(let a of [[0,0,0,1,0,0,1,0,1,0,0,1],[0,0,0,0,1,0,0,1,1,0,0,1],[0,0,1,0,1,1,1,1,1,1,0,1]])s+='<polygon '+area+' points="'+[0,3,6,9].map(i=>p(...a.slice(i,i+3))).join(' ')+'"/>'
s+=line(...p(1,0,0),...p(1,1,0),dash)+line(...p(0,1,0),...p(1,1,0),dash)+line(...p(1,1,0),...p(1,1,1),dash)
for(let a of [[1,0,0],[0,1,0],[0,0,1]])s+=line(...p(0,0,0),...p(...a.map(v=>v*1.42)),arr+' stroke-width="1.6"')
s+=label(292,76,'u')+label(73,62,'v')+label(174,23,'w')+dot(165,99)
}
if(id==='real'){
s=axis(78,108)
let f=t=>[78+214*t,88-65*sin(t*3.1)**2-12*sin(8*t)]
s+=seq(12,i=>{let [x,y]=f((i+.5)/12);return '<rect x="'+(x-8.92)+'" y="'+y+'" width="17.84" height="'+(108-y)+'" fill="currentColor" fill-opacity="'+(.1+.3*sin(i/12*PI))+'"/>'})
s+=curve(f,bold)+label(229,32,'f (x)')+line(292,108,292,89,dash)
}
if(id==='complex'){
s=grid((u,v)=>{let r=27+80*u,a=(v-.5)*1.1;return [155+r*cos(a),68+r*sin(a)]},12,10)+grid((u,v)=>[73+u*72,29+v*77],8,8)+line(152,68,174,68,arr)+label(125,22,'z')+label(229,17,'w')
}
if(id==='prob'){
s=axis(180,111)
const f=t=>[52+256*t,111-82*exp(-(((t-.5)*5.5)**2))]
s+='<polygon '+area+' points="135,111 '+points(50,t=>f(.325+.35*t))+' 225,111"/>'+curve(f,bold)+line(135,111,135,78,dash)+line(225,111,225,78,dash)+label(171,126,'μ')+label(215,126,'μ + σ')
}
if(id==='stats'){
s=axis(69,110)+line(80,100,290,22,bold)
s+=seq(29,i=>{let x=85+i*7,v=100-(x-80)*78/210,y=v+17*sin(83*i+.5)+8*cos(i*13.7);return line(x,v,x,y,dash)+dot(x,y,2.2)})
}
if(id==='space'){
let f=(u,v)=>[180+64*Math.sqrt(1+(2*v-1)**2)*cos(u*tau),67+45*(2*v-1)+12*Math.sqrt(1+(2*v-1)**2)*sin(u*tau)]
s=grid(f,25,12)+curve(t=>f(t,.5),bold)+line(180,0,180,134,dash)
}
if(id==='geo'||id==='pde'){
let f=(u,v)=>{let x=2*u-1,y=2*v-1;return [181+x*77+y*48,66+14*x-20*y+(id==='geo'?36*(x*x-y*y):21*sin(x*5+y*2)*cos(y*2))]}
s=grid(f,26,20)
}
if(id==='fa'){
s=seq(10,i=>curve(t=>{let a=t*tau,k=.26+i*.23,q=x=>Math.sign(x)*Math.abs(x)**k;return [180+78*q(cos(a)),66+52*q(sin(a))]},'opacity=".83"',200))+line(64,66,297,66,arr)+line(180,128,180,6,arr)
}
return '<svg viewBox="0 0 360 134" aria-hidden="true" stroke="currentColor" stroke-width="1.05" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs><marker id="a'+id+'" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="currentColor" stroke="none"/></marker></defs>'+s+'</svg>'
}
export function knot(c){
if(!c)return
const ctx=c.getContext('2d'),W=570,H=286
c.width=W*2;c.height=H*2;ctx.scale(2,2)
const norm=v=>{let k=Math.hypot(...v);return v.map(x=>x/k)}
function coord(t){return [sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.15*sin(3*t)]}
let pts=[],faces=[],a=204,b=40
for(let i=0;i<a;i++){
let t=tau*i/a,base=coord(t),[x,y,z]=norm(coord(t+.001).map((v,j)=>v-base[j])),n=norm([y,-x,0]),m=[-z*n[1],z*n[0],x*n[1]-y*n[0]]
pts.push(Array.from({length:b},(_,j)=>{
let v=j*tau/b,[x,y,z]=base.map((q,k)=>q+.61*(cos(v)*n[k]+sin(v)*m[k]))
let r=x*.984-y*.179,s=x*.179+y*.984
return [r*1.22,s*.73+z*.47,z*.73-s*.47]}))
}
let flat=pts.flat(),bounds=[0,1].map(i=>{let v=flat.map(p=>p[i]);return [Math.min(...v),Math.max(...v)]})
for(let p of flat)for(let i=0;i<2;i++){let [lo,hi]=bounds[i];p[i]=(p[i]-lo)/(hi-lo)*(i?249:433)+(i?16:72)}
for(let i=0;i<a;i++)for(let j=0;j<b;j++){let k=(i+1)%a,l=(j+1)%b;let p=[pts[i][j],pts[k][j],pts[k][l],pts[i][l]];faces.push([p.reduce((s,q)=>s+q[2],0)/4,p,i,j])}
ctx.strokeStyle='#78a89f';ctx.lineWidth=.8;ctx.setLineDash([4,5]);ctx.beginPath()
for(let [x,y] of [[528,219],[63,244],[293,7]]){ctx.moveTo(290,150);ctx.lineTo(x,y)}
ctx.moveTo(44,73);ctx.lineTo(290,150);ctx.lineTo(471,69);ctx.moveTo(290,150);ctx.lineTo(286,277);ctx.stroke();ctx.setLineDash([])
ctx.font='italic 15px Georgia';ctx.fillStyle='#478c81';for(let [x,y,t] of [[534,221,'x'],[52,251,'y'],[304,12,'z']])ctx.fillText(t,x,y)
ctx.lineJoin='round'
for(let [z,p,i,j] of faces.sort((a,b)=>a[0]-b[0])){
let u=p[1][0]-p[0][0],v=p[1][1]-p[0][1],r=p[3][0]-p[0][0],s=p[3][1]-p[0][1]
let light=Math.min(1,Math.abs(u*s-v*r)/34)*.60+.32+.12*z
ctx.beginPath();for(let q of p)ctx.lineTo(q[0],q[1]);ctx.closePath()
ctx.fillStyle='rgb('+(87+143*light)+','+(163+85*light)+','+(149+90*light)+')';ctx.fill()
ctx.strokeStyle='rgba(7,91,79,'+(.59+.17*z)+')';ctx.lineWidth=.74;ctx.stroke()
}
}
