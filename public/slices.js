function slice(horizontal,t){
 const z=Number(t)/100,x=36+174*z,y=200-174*z
 let pos=horizontal?[36,y,x,y]:[x,200,x,y]
 let lines=''
 for(let j=1;j<10;j++){
  const i=17.4*j
  lines+='<path d="'+(horizontal?'M36 '+(200-i)+'h'+i:'M'+(36+i)+' 200V'+(200-i))+'" stroke="#badbd4"/>'
 }
 return ['<path d="M36 26H210L36 200Z" fill="#e0f3ef" stroke="#117e71" stroke-width="1.6"/>'+lines+
 '<path d="M36 11V200H231" fill="none" stroke="#41605a"/><g fill="#385553" font-size="13"><text x="17" y="207">0</text><text x="19" y="31">1</text><text x="205" y="219">1</text><text x="233" y="204">x</text><text x="18" y="14">y</text><text x="160" y="95">y = x</text></g>'+
 '<path d="M'+pos[0]+' '+pos[1]+'L'+pos[2]+' '+pos[3]+'" stroke="#c06c2e" stroke-width="4" stroke-linecap="round"/><circle r="4" cx="'+x+'" cy="'+y+'" fill="#91411e"/>',
 horizontal?'固定 y = '+z.toFixed(2)+'，从 x = 0 走到 x = '+z.toFixed(2)+'。':'固定 x = '+z.toFixed(2)+'，从 y = '+z.toFixed(2)+' 走到 y = 1。',
 horizontal?'先积 x，截线长度为 y。<br>∫₀¹ y dy = 1/2':'先积 y，截线长度为 1 − x。<br>∫₀¹ (1 − x) dx = 1/2']
}
function annulus(reverse,t){
 const r=t/100,R=93,h=R*r/2
 const arrow=(rad,sign,color)=>'<g transform="translate(125 '+(112-rad)+') scale('+sign+' 1)"><path fill="'+color+'" d="M-7 -5L7 0L-7 5Z"/></g>'
 return ['<circle cx="125" cy="112" r="93" stroke="#117e71" stroke-width="2" fill="#d8f0ea"/><circle cx="125" cy="112" r="'+h+'" stroke="#bf6a29" stroke-width="2" fill="white"/>'+arrow(R,-1,'#117e71')+arrow(h,reverse?-1:1,'#bf6a29')+'<circle cx="125" cy="112" r="3" fill="#9f4528"/><path d="M125 112h'+h+'" stroke="#bf6a29" stroke-dasharray="3 2"/><text x="130" y="105" font-size="12" fill="#843e16">r</text>',
 '外圈 +2π，内圈 '+(reverse?'+2π。':'−2π。'),
 reverse?'相加为 4π。两条曲线都逆时针走，内圈左手边是孔，走向不符合 Green 公式的要求。':'相加为 0。两条曲线都让圆环留在左手边。只要孔还包住原点，改变内径不影响环流。']
}
export function experiment(which){
 const ring=which==='ring'
 const opts=ring?['内圈顺时针','内圈逆时针']:['竖切 · 先积 y','横切 · 先积 x']
 return '<section class="sketch" data-figure="'+which+'"><h3>'+(ring?'沿圆环的两条边界走一圈':'同一个三角形，两种积分次序')+'</h3><p>'+(ring?'在场 F = (−y, x) / (x² + y²) 中，每个逆时针圆周的环流都是 2π。固定外圆半径为 2，试着改变内圈。':'取区域 0 ≤ x ≤ y ≤ 1，先让被积函数等于 1。观察橙色截线的两个端点，试着自己写出积分限。')+'</p><div><svg viewBox="0 0 250 230" role="img" aria-label="'+(ring?'定向圆环':'三角形的截线')+'"></svg><div><div class="judge">'+opts.map((o,i)=>'<button data-mode="'+i+'" aria-pressed="'+(i===0)+'">'+o+'</button>').join('')+'</div><label>'+(ring?'内圆半径':'截线位置')+' <span></span><input type="range" min="'+(ring?35:0)+'" max="'+(ring?175:100)+'" value="'+(ring?100:40)+'" step="5"></label><output></output></div></div></section>'
}
export function wireFigures(){
 document.querySelectorAll('.sketch').forEach(el=>{
  const range=el.querySelector('input'), buttons=el.querySelectorAll('button')
  function paint(){
   let [svg,value,note]=(el.dataset.figure==='ring'?annulus:slice)(buttons[1].getAttribute('aria-pressed')==='true',range.value)
   el.querySelector('svg').innerHTML=svg
   el.querySelector('span').textContent=(range.value/100).toFixed(2)
   el.querySelector('output').innerHTML='<b>'+value+'</b>'+note
  }
  range.oninput=paint
  buttons.forEach(b=>b.onclick=()=>{buttons.forEach(o=>o.setAttribute('aria-pressed',o===b));paint()})
  paint()
 })
}
