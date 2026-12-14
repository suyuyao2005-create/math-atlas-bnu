const app=document.getElementById("app");
const paths={book:'<path d="M3 5c3-1 6 0 9 2 3-2 6-3 9-2v14c-3-1-6 0-9 2-3-2-6-3-9-2zM12 7v14"/>',bookmark:'<path d="M6 4h12v17l-6-4-6 4z"/>',layers:'<path d="m2 8 10-5 10 5-10 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',lab:'<path d="M8 3h8m-6 0v7L4 20q-.3 1 1 1h14q1 0 1-1l-6-10V3M8 15h8"/>',index:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',play:'<path d="m8 5 11 7-11 7z"/>',check:'<path d="m4 12 5 5L20 6"/>'};
function icon(k){return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[k]+'</svg>'}
document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=icon(el.dataset.icon));
let state={done:[],saved:[],last:null,answers:{}};
try{Object.assign(state,JSON.parse(localStorage.getItem("fa-study-v1")||"{}"))}catch{}
function save(){try{localStorage.setItem("fa-study-v1",JSON.stringify(state))}catch{}}
const ch=i=>Math.floor(i/6), sec=i=>i%6+1, tag=i=>chapters[ch(i)].label+" · §"+sec(i);
const sectionLink=i=>"#lesson/"+(i+1);
const row=(i,t=lessons[i].name,anchor="",desc=lessons[i].title)=>'<a class="row" href="'+sectionLink(i)+anchor+'"><span class="sym">'+lessons[i].sym+'</span><div><strong>'+t+'</strong><small>'+desc+'</small></div><span class="meta">'+tag(i)+'</span></a>';
const jump=(t,v)=>'<a class="btn" href="'+v+'">'+t+'</a>';
const crumb=s=>'<p class="bread"><a href="#home">学习总览</a>　/　'+s+'</p>';
function card(c){let b=chapters[c];return '<a class="card" href="#chapter/'+(c+1)+'"><div class="cardfigure '+(c?'warm':'')+'"><canvas data-art="'+(c?'linear':'contour')+'" aria-hidden="true"></canvas><span class="chapnum">'+b.label+'</span></div><div class="cardbody"><h3>'+b.title+'</h3><p>'+b.desc+'</p><div class="cardline"><span>6 个小节</span><span class="read">进入章节</span></div></div></a>'}
function lab(){return '<section class="panel lab"><div class="labhead"><h2 class="labelpair">'+icon("lab")+'几何实验台</h2><select aria-label="切换实验" id="labType"><option value="norm">范数单位球</option><option value="proj">正交投影</option><option value="iter">压缩迭代</option></select></div><figure><canvas class="plot" id="plot" role="img" aria-label="当前实验的几何图"></canvas></figure><div class="labcontrols"><label for="slider" id="param"></label><input id="slider" type="range" aria-label="实验参数"></div><p class="labcaption" id="labcaption"></p></section>'}
function home() {
  const resume = Number.isInteger(state.last);
  const last = resume ? state.last : 0;
  return `<section class="hero">
    <div class="heroText"><div class="kicker">张恭庆 · 林源渠　上册前两章</div>
      <h1>泛函分析讲义</h1>
      <p>近似解有了，真解在哪里？<br>从极限与积分的交换出发，用一道方程串起两章。</p>
      <div class="actions">
        <a class="btn primary" href="#path">${icon("book")}沿问题主线读</a>
        <a class="btn" href="${sectionLink(last)}">${resume?'继续学习':'从第一节开始'}</a>
      </div>
    </div>
    <div class="heroArt"><canvas data-art="surface" role="img" aria-label="曲面 z=x²−y² 的网格示意"></canvas></div>
  </section>
  <div class="dashboard">
    <section><div class="sectionhead"><h2 class="sectiontitle">${icon("layers")}章节脉络</h2>
      <span class="meta">已学 ${state.done.length} / 12 节</span></div>
      <div class="cards">${[0,1].map(card).join("")}</div>
    </section>${lab()}
  </div>
  <section class="below"><div class="sectionhead"><h2 class="sectiontitle">${icon("index")}重点定理</h2>
    <a class="link" href="#index">全部定理</a></div>
    <div class="quick">${row(5)+row(7)+row(8,"共鸣定理")+row(9,"凸集分离定理","/separation")+row(8,"开映象定理","/open-mapping")+row(5,"Parseval 等式","/parseval")}</div>
  </section>`;
}
function quiz(i){let l=lessons[i],v=state.answers[i];return '<div class="question" id="q'+i+'"><div class="meta">'+tag(i)+' · 自测</div><h3>'+l.q+'</h3>'+l.opts.map((o,n)=>'<button type="button" class="option '+(v===n?'chosen':'')+'" data-answer="'+i+','+n+'" aria-pressed="'+(n===v)+'">'+o+'</button>').join("")+'<div aria-live="polite" class="feedback">'+(Number.isInteger(v)?(v===l.a?'✓ 回答正确。':'再想一想。')+l.why:'')+'</div></div>'}
function mathText(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
function readingNav(i) {
  const l = lessons[i];
  if (!l.results?.length) return "";
  const items = [[l.name, "thm"], ...l.results.map(r => [r.title, r.id])];
  return '<section class="reading-nav" aria-label="本节定理"><h2>本节定理</h2><ul>' +
    items.map(([name, id]) => '<li><a href="' + sectionLink(i) + '/' + id + '">' + name + '</a></li>').join("") + '</ul></section>';
}
function proofSteps(steps) {
  return steps.map(([title, body], n) =>
    '<details class="proofcard" ' + (n === 0 ? "open" : "") + '><summary>' +
    title + '</summary><p>' + mathText(body) + '</p></details>').join("");
}
function separationFigure() {
  return '<figure class="separation-demo"><figcaption><b>移动外点，观察分离间隔</b></figcaption>' +
    '<canvas id="separation-plot" role="img" aria-label="单位圆盘、点和分离直线"></canvas>' +
    '<label for="sep-x">点的横坐标 <output id="sep-value"></output></label> ' +
    '<input type="range" id="sep-x" min="1" max="2" step="0.05" value="1.5">' +
    '<p id="sep-caption"></p></figure>';
}
function readingResult(r) {
  const exercise = r.check ? '<details class="proofcard"><summary>自测 · ' + r.check[0] +
    '</summary><p>' + mathText(r.check[1]) + '</p></details>' : "";
  return '<section class="reading-result" id="' + r.id + '"><h2>' + r.title +
    '</h2><div class="theorem">' + mathText(r.statement) + '<div class="eq">' + r.formula +
    '</div></div><h3>证明思路</h3>' + proofSteps(r.steps) +
    '<h3>例子</h3><p>' + mathText(r.example) + '</p>' +
    (r.figure === "separation" ? separationFigure() : "") + exercise + '</section>';
}
function lesson(i) {
  const l = lessons[i], c = ch(i);
  state.last = i;
  save();
  const side = lessons.map((s,n) => ch(n) === c
    ? '<a class="' + (i===n ? 'current' : '') + '" href="' + sectionLink(n) + '">§' + sec(n) + '　' + s.title + '</a>' : '').join('');
  const concepts = l.concepts.map(([t,b],j) =>
    '<section id="concept'+j+'"><h3>'+t+'</h3><p>'+mathText(b)+'</p></section>').join("");
  return crumb('<a href="#chapter/'+(c+1)+'">'+chapters[c].label+' '+chapters[c].title+'</a>　/　§'+sec(i)) +
    '<div class="studygrid"><aside class="panel sidebar"><h3>'+chapters[c].label+'目录</h3>'+side+'</aside>' +
    '<article class="paper"><div class="kicker">'+tag(i)+'</div><h1 class="pagetitle">'+l.title+'</h1><p class="subtitle">'+l.lead+
    '</p><button class="btn" data-book="'+i+'">'+icon("bookmark")+(state.saved.includes(i)?'已收藏':'收藏本节')+'</button>'+
    lessonOpening(i)+readingNav(i)+'<h2>概念与直觉</h2>'+concepts+'<section id="thm"><h2>'+l.name+'</h2><div class="theorem">'+
    mathText(l.statement)+'<div class="eq">'+mathText(l.eq)+'</div></div></section><h2>'+(i===4?'一维情形的证明':'证明思路')+'</h2>'+
    proofSteps(l.steps)+'<h2>算一个例子</h2><p>'+mathText(l.example)+'</p>'+(l.results || []).map(readingResult).join("")+
    (i===10 ? exchangeExample() : "")+lessonEnding(i)+quiz(i)+'<hr class="boundary"><div class="lessonfoot"><button class="btn primary" data-done="'+i+'">'+icon("check")+
    (state.done.includes(i)?'已学完 · 撤销标记':'标记为已学完')+'</button>'+
    (sec(i)===6 ? jump("章末回看","#chapter/"+(c+1)+"/review") : jump("下一节 · "+lessons[i+1].title,sectionLink(i+1)))+'</div></article></div>';
}
const extras=[[2,"有限 ε 网与完全有界性","concept1"],[10,"自反性与弱列紧性","concept2"]];
const entries=lessons.flatMap((l,i)=>[
  [i,l.name,"thm",l.statement],
  ...(l.results || []).map(r => [i,r.title,r.id,r.keywords+" "+r.statement]),
  ...extras.filter(e=>e[0]===i).map(([n,t,a])=>[n,t,a,l.concepts[Number(a.slice(7))][1]])
]);
let filter=-1,term="";
function matches(s){return s.toLowerCase().replaceAll("映射","映象").replaceAll("图像","图象").replaceAll("里斯","riesz").replaceAll("贝尔","baire").replace(/[\s–-]/g,"")}
function listing(){let q=matches(term);let found=entries.filter(([i,t,a,info])=>(filter<0||ch(i)===filter)&&matches(t+info+lessons[i].title).includes(q)).sort((a,b)=>Number(matches(b[1]).includes(q))-Number(matches(a[1]).includes(q)));return found.map(([i,t,a])=>row(i,t,"/"+a)).join("")||'<p class="panel">没有匹配的条目。可以试试“正交”“一致有界”或“开映射”。</p>'}
function chips(){return ['全部','第一章','第二章'].map((t,k)=>'<button class="chip '+(k-1===filter?'on':'')+'" aria-pressed="'+(k-1===filter)+'" data-filter="'+(k-1)+'">'+t+'</button>').join("")}
function index(){return crumb("定理索引")+'<h1 class="pagetitle">定理索引</h1><p class="subtitle">按名称或关键词查找，直接定位到定理所在的小节。</p><input class="search" id="search" aria-label="搜索定理" placeholder="搜索定理、概念或关键词"><div class="filters">'+chips()+'</div><div id="results">'+listing()+'</div>'}
function practice(){let ids=lessons.map((_,i)=>i).filter(i=>filter<0||ch(i)===filter);let tot=ids.filter(i=>state.answers[i]===lessons[i].a).length;return crumb("自测练习")+'<h1 class="pagetitle">自测练习</h1><p class="subtitle">从定理的条件、反例和量词入手。当前范围答对 <b id="score">'+tot+'</b> / '+ids.length+' 题。</p><div class="filters">'+chips()+'</div>'+ids.map(quiz).join("")}
function saved(){return crumb("我的收藏")+'<h1 class="pagetitle">我的收藏</h1><p class="subtitle">在本浏览器中保存的小节。</p>'+(state.saved.length?state.saved.map(i=>row(i,lessons[i].title,"",lessons[i].name)).join(""):'<section class="panel"><h2>还没有收藏的小节</h2><p>打开任一小节，点击「收藏本节」即可在这里复习。</p>'+jump("浏览章节","#chapter/1")+'</section>')}
function route() {
  let [page,id,target]=location.hash.slice(1).split("/");
  const i=Number(id)-1;
  const validLesson=page==="lesson" && Number.isInteger(i) && i>=0 && i<lessons.length;
  const validChapter=page==="chapter" && (i===0 || i===1);
  const stage=investigations.find(s=>s.key===id);
  const switchingStage=Boolean(app.querySelector(".case-tabs"));
  if (!validLesson && !validChapter && !["path","home","saved","practice","index"].includes(page)) page="home";
  filter=-1;
  term="";
  const pages={home, chapter:()=>chapter(i), lesson:()=>lesson(i), path:()=>pathPage(stage?.key), practice,saved,index};
  app.innerHTML=pages[page]();
  const active=["lesson","chapter"].includes(page)?"home":page;
  document.querySelectorAll("nav a").forEach(x=>x.classList.toggle("active",x.dataset.nav===active));
  document.querySelector(".savednav").classList.toggle("active",page==="saved");
  const titles={home:"学习总览",path:"问题主线",index:"定理索引",practice:"自测练习",saved:"我的收藏"};
  document.title=(validLesson?lessons[i].title:validChapter?chapters[i].title:titles[page])+" · 泛函研习室";
  if (validLesson && i===9) setupSeparationFigure();
  if (page==="home") {
    setupLab();
    requestAnimationFrame(drawArts);
  }
  if (page==="path") setupEquation(stage?.key);
  if (page==="index") document.getElementById("search").oninput=e=>{
    term=e.target.value;
    document.getElementById("results").innerHTML=listing();
  };
  window.scrollTo(0,0);
  let anchor;
  if ((validLesson||validChapter) && target) anchor=document.getElementById(target);
  if (page==="path" && stage) anchor=document.querySelector(switchingStage?".case-tabs":".casebook");
  if (anchor) requestAnimationFrame(()=>anchor.scrollIntoView());
}
app.onclick=e=>{let b=e.target.closest("button");if(!b)return;if(b.hasAttribute("data-filter")){filter=Number(b.dataset.filter);if(location.hash==="#practice"){app.innerHTML=practice()}else{document.querySelector(".filters").innerHTML=chips();document.getElementById("results").innerHTML=listing()}return}if(b.hasAttribute("data-answer")){let [i,v]=b.dataset.answer.split(",").map(Number);state.answers[i]=v;save();let box=b.closest(".question");box.querySelectorAll(".option").forEach((o,k)=>{o.classList.toggle("chosen",k===v);o.setAttribute("aria-pressed",k===v)});box.querySelector(".feedback").textContent=(v===lessons[i].a?"✓ 回答正确。":"再想一想。")+lessons[i].why;let score=document.getElementById("score");if(score)score.textContent=lessons.filter((l,n)=>(filter<0||ch(n)===filter)&&state.answers[n]===l.a).length;return}let isBook=b.hasAttribute("data-book");if(isBook||b.hasAttribute("data-done")){let i=Number(isBook?b.dataset.book:b.dataset.done),key=isBook?"saved":"done";if(state[key].includes(i))state[key]=state[key].filter(n=>n!==i);else state[key].push(i);save();b.innerHTML=icon(isBook?"bookmark":"check")+(isBook?(state.saved.includes(i)?"已收藏":"收藏本节"):(state.done.includes(i)?"已学完 · 撤销标记":"标记为已学完"))}};
function canvasSetup(cv){let r=cv.getBoundingClientRect(),w=r.width,h=r.height,ratio=Math.min(window.devicePixelRatio||1,2);cv.width=Math.max(1,Math.round(w*ratio));cv.height=Math.max(1,Math.round(h*ratio));let ctx=cv.getContext("2d");ctx.scale(ratio,ratio);return [ctx,w,h]}
function line(g,points,color,width=1,dash=[]){g.beginPath();g.setLineDash(dash);points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=color;g.lineWidth=width;g.stroke();g.setLineDash([])}
function label(g,s,x,y,c="#477267",size=14){g.font="italic "+size+"px Georgia,serif";g.fillStyle=c;g.fillText(s,x,y)}
function dot(g,x,y,color,r=3){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=color;g.fill()}
function drawArts(){document.querySelectorAll("canvas[data-art]").forEach(cv=>{let [g,w,h]=canvasSetup(cv),type=cv.dataset.art;
if(type==="surface"){let s=Math.min(w*.21,h*.341),o=[w*.51,h*.57];const pt=(x,y,z)=>[o[0]+s*(x*.92-y*.68),o[1]+s*(x*.28+y*.31-z*.79)];for(let k=-4;k<=4;k++){let v=k*.36;line(g,[pt(v,-1.5,-.78),pt(v,1.5,-.78)],"#8cafa066",.65);line(g,[pt(-1.5,v,-.78),pt(1.5,v,-.78)],"#8cafa066",.65)}
let height=(x,y)=>.63*(x*x-y*y);let steps=27,lo=-1.25,inc=2.5/steps;
// Paint back to front to preserve the visible mesh on the saddle.
for(let a=0;a<steps;a++)for(let b=0;b<steps;b++){let x=lo+a*inc,y=lo+b*inc;let corners=[[x,y],[x+inc,y],[x+inc,y+inc],[x,y+inc]].map(([u,v])=>pt(u,v,height(u,v)));g.beginPath();corners.forEach(([u,v],i)=>i?g.lineTo(u,v):g.moveTo(u,v));g.closePath();let m=Math.round(175+27*(x-y)/2.5);g.fillStyle='rgb('+m+','+(m+29)+','+(m+14)+')';g.fill();g.strokeStyle="#377465";g.lineWidth=.66;g.stroke()}
for(let [v,t] of [[[1.8,0,0],"x"],[[0,1.72,0],"y"],[[0,0,1.55],"z"]]){let end=pt(...v);line(g,[pt(0,0,0),end],"#557e6e",.9,[3,3]);label(g,t,end[0]+4,end[1]-2)}label(g,"z = x² − y²",w*.70,h*.88,"#497561",Math.max(14,h*.057))}
else if(type==="contour"){let x=w*.58,y=h*.52;for(let t=0;t<15;t++){let r=8+t*7.3,pts=[];for(let k=0;k<=180;k++){let a=k*Math.PI/90,z=r*(1+.135*Math.cos(3*a+.5)+.07*Math.sin(2*a));pts.push([x+1.28*z*Math.cos(a),y+.61*z*Math.sin(a)-.16*z*Math.cos(a)])}line(g,pts,"#72a49a",.85)}line(g,[[w*.15,h*.91],[w*.96,h*.14]],"#82a99c",.65,[3,5]);dot(g,x,y,"#226b61");label(g,"x₀",x+4,y-5)}
else{let origin=[w*.48,h*.87],p=(u,v)=>[origin[0]+u*33+v*16,origin[1]-u*4-v*21],col="#c69f72";for(let u=-5;u<=6;u++)line(g,[p(u,-1),p(u,7)],col,.8);for(let v=-1;v<8;v++)line(g,[p(-6,v),p(7,v)],col,.8);let p1=p(2.1,0),p2=p(0,2.8);for(let end of [p1,p2]){line(g,[origin,end],"#94613c",1.8);let a=Math.atan2(end[1]-origin[1],end[0]-origin[0]);line(g,[[end[0]-8*Math.cos(a-.4),end[1]-8*Math.sin(a-.4)],end,[end[0]-8*Math.cos(a+.4),end[1]-8*Math.sin(a+.4)]],"#94613c",1.6)}dot(g,...origin,"#875b38");label(g,"T(e₂)",p2[0]+6,p2[1]-3,"#8b5c34");label(g,"T(e₁)",p1[0]+3,p1[1]+13,"#8b5c34",12)}})}
function setupLab(){let type=document.getElementById("labType"),slider=document.getElementById("slider");function reset(){let cfg={norm:[1,8,.1,2],proj:[-1,3,.1,1],iter:[0,8,1,2]}[type.value];[slider.min,slider.max,slider.step,slider.value]=cfg;drawLab()}type.onchange=reset;slider.oninput=drawLab;reset()}
function drawLab(){let cv=document.getElementById("plot");if(!cv)return;let [g,w,h]=canvasSetup(cv),mode=document.getElementById("labType").value,v=Number(document.getElementById("slider").value),cx=w/2,cy=h/2;
for(let x=cx%16;x<w;x+=16)line(g,[[x,0],[x,h]],"#dce7de",.65);for(let y=cy%16;y<h;y+=16)line(g,[[0,y],[w,y]],"#dce7de",.65);
let param,caption;if(mode==="norm"){let r=h*.355;line(g,[[cx-h*.66,cy],[cx+h*.66,cy]],"#8fa69c");line(g,[[cx,cy-h*.45],[cx,cy+h*.45]],"#8fa69c");let pts=[];for(let n=0;n<=400;n++){let a=n*Math.PI/200,x=Math.cos(a),y=Math.sin(a),d=(Math.abs(x)**v+Math.abs(y)**v)**(1/v);pts.push([cx+r*x/d,cy-r*y/d])}line(g,pts,"#247966",2);g.fillStyle="#5ca98d28";g.fill();label(g,"x",cx+h*.67,cy-3);label(g,"y",cx+4,cy-h*.39);label(g,"1",cx+r+2,cy+14,"#647f72",12);param="p = "+v.toFixed(1);caption=v===1?"p = 1 时，|x| + |y| = 1 围成菱形。":v===2?"p = 2 时，单位球的边界是欧氏单位圆。":"边界满足 |x|ᵖ + |y|ᵖ = 1。p 越大，形状越接近正方形。"}
else if(mode==="proj"){let z=Math.min(w/6,h/3.4),pt=(x,y)=>[w*.47+x*z,h*.70-y*z];line(g,[pt(-3,-1.5),pt(3,1.5)],"#4e8c79",1.5);let x=pt(0,2),m=pt(v,v/2);line(g,[x,m],"#b27144",2,[4,3]);dot(g,...x,"#185d51",4);dot(g,...m,"#b27144",4);label(g,"x",x[0]+5,x[1]-4);label(g,"m",m[0]+5,m[1]+3);param="t = "+v.toFixed(1);caption="m=(t,t/2)，x=(0,2)，距离 "+Math.hypot(v,2-v/2).toFixed(3)+"。在 t=0.8 时达到最小。"}
else{let p=x=>w*.10+w*.80*x/2;line(g,[[p(0),cy],[p(2)+9,cy]],"#809b8e");for(let n=0;n<=v;n++){let x=2*(1-2**(-n));dot(g,p(x),cy,n===v?"#af653c":"#347865",n===v?5:3);if(n<v){let a=p(x),b=p(2*(1-2**(-(n+1))));g.beginPath();g.moveTo(a,cy-3);g.quadraticCurveTo((a+b)/2,cy-Math.min(43,(b-a)*.6),b,cy-3);g.strokeStyle="#80a894";g.stroke()}}label(g,"0",p(0)-3,cy+18);label(g,"2",p(2)-3,cy+18);param="n = "+v;caption="从 0 迭代 xₙ₊₁=(xₙ+2)/2，当前 xₙ = "+(2*(1-2**(-v))).toFixed(4)+"。"}document.getElementById("param").textContent=param;document.getElementById("labcaption").textContent=caption;cv.setAttribute("aria-label",param+"。"+caption)}
function drawSeparationFigure() {
  const cv = document.getElementById("separation-plot");
  if (!cv) return;
  const [g,w,h] = canvasSetup(cv), v = Number(document.getElementById("sep-x").value);
  const scale = Math.min(w/4.45,h/2.85), origin = w/2 - .48*scale, mid = h/2;
  const x = value => origin + value*scale;
  const cut = (1+v)/2, gap = v-1;
  line(g, [[x(-1.5),mid],[x(2.4),mid]], "#92a59d");
  line(g, [[origin,mid-1.22*scale],[origin,mid+1.2*scale]], "#92a59d");
  g.beginPath(); g.arc(origin,mid,scale,0,2*Math.PI);
  g.fillStyle="#43856d28"; g.fill(); g.lineWidth=2; g.strokeStyle="#397962"; g.stroke();
  line(g, [[x(cut),mid-1.18*scale],[x(cut),mid+1.15*scale]], "#a66439",2,[5,4]);
  dot(g,x(v),mid,"#9c522c",4); label(g,"C",x(-.52),mid-.2*scale);
  label(g,"x₀",x(v)+5,mid-6); label(g,"H",x(cut)+5,mid-scale);
  const description = v===1 ? "点在圆周上。直线 x=1 支撑圆盘，函数值间隔为 0。" :
    "分离线 x="+cut.toFixed(3)+" 位于圆盘和外点之间。取 f(x,y)=x，函数值间隔为 "+gap.toFixed(2)+"。";
  document.getElementById("sep-value").value=v.toFixed(2);
  document.getElementById("sep-caption").textContent=description;
  cv.setAttribute("aria-label",description);
}
function setupSeparationFigure() {
  document.getElementById("sep-x").oninput=drawSeparationFigure;
  drawSeparationFigure();
}
window.addEventListener("hashchange",route);window.addEventListener("resize",()=>{if(document.querySelector(".hero")){drawArts();drawLab()}else{drawSeparationFigure();drawEquation()}});route();
