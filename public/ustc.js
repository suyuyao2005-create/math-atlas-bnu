import {archive,categories} from './ustc-data.js'
import {courses} from './data.js'
import {picture} from './art.js'
const base='https://ustcmathexam.github.io/',github='https://github.com/suyuyao2005-create/math-atlas-bnu'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const external=(href,text)=>`<a class="link" target="_blank" rel="noopener noreferrer" href="${esc(href)}">${esc(text)} ↗</a>`
const norm=s=>s.toLowerCase().replace(/\s+/g,'')
const alias={prob:'概论',stats:'数统',analysis:'数分',algebra:'线代 高代',space:'解几',geo:'微几',fa:'泛函',real:'实变',complex:'复变',pde:'偏微 PDE',ode:'常微 ODE',abstract:'近代',numeric:'数值',algtop:'代拓',timeseries:'时序'}
const labels=['期中','期末','模拟','答案与解答','残卷与回忆','合集与压缩包']
const patterns=[/期中|mid/i,/期末|final/i,/模拟|mock/i,/答案|解答|解析|sol/i,/残|回忆|不全|缺页/,/合集|压缩|\.zip|exams/i]
const types=r=>labels.filter((_,i)=>patterns[i].test(r[1]+' '+r[3]))
const route='#bnu/ustc'
const count=rows=>new Set(rows.map(x=>x[3])).size
const total=count(archive.flatMap(g=>g[3]))
const copies=new Map()
for(const g of archive)for(const r of g[3])copies.set(r[3],(copies.get(r[3])||0)+1)
const flag=(year,title,file)=>{
 const y=year.match(/^20[0-9]{2}$/)?.[0],fy=file.match(/^20[0-9]{2}/)?.[0]
 return copies.get(file)>1?'原表多处共用此文件 · ':y&&fy&&y!==fy||title.includes('期中')&&/final/i.test(file)||title.includes('期末')&&/mid/i.test(file)?'原表与文件名有出入 · ':''
}
const groups=archive.map(([cat,title,ids,docs],i)=>{
 const cs=ids.map(id=>courses.find(c=>c.id===id))
 const keywords=norm([categories[cat],title,...cs.flatMap(c=>[c.name,c.en,alias[c.id]||''])].join(' '))
 return {cat,title,cs,docs,keywords,i}
}).sort((a,b)=>Number(b.cat==='ProbStat')-Number(a.cat==='ProbStat'))
const num=c=>count(groups.filter(g=>g.cs.includes(c)).flatMap(g=>g.docs))
export function examLink(c){
 const n=num(c)
 const prep=c.extension?`<a href="#${c.pre}">先修 · ${courses.find(x=>x.id===c.pre).name} ›</a>`:''
 return n?prep+`<a href="${route}/${c.id}">中科大试卷 · ${n} 个文件 ›</a>`:''
}
function search(g,words){
 return g.docs.filter(r=>words.every(w=>g.keywords.includes(w)||norm(r.join(' ')+types(r).join(' ')).includes(w)))
}
export function examSearch(text){
 const q=text.toLowerCase().replace(/中科大|中国科大|中国科学技术大学|ustc|科大|试卷|真题|历年|试题/g,' ').trim()
 const words=q.split(/\s+/).map(norm)
 if(!q)return [`<a href="${route}"><strong>中科大试卷</strong>　按课程、年份、考试类型检索</a>`,'<a href="#home/ustc"><strong>中科大专题导读</strong>　新增讲义</a>']
 if(q.length<2&&q===text)return []
 return groups.filter(g=>search(g,words).length).slice(0,6).map(g=>`<a href="${route}/g${g.i}/${encodeURIComponent(q)}"><strong>${esc(g.title)}</strong>　中科大试卷 · ${categories[g.cat]}</a>`)
}
const options=xs=>xs.map(([v,s])=>`<option value="${esc(v)}">${esc(s)}</option>`).join('')
export function examPage(tabs){
 return `<main class="wrap bn ustc"><div class="bread"><a href="#home">课程总览</a>　/　<a href="#bnu">高校资料</a>　/　中科大试卷</div>
 <section class="cover course-cover"><div><div class="eyebrow">USTC · EXAM ARCHIVE</div><h1>中科大历年试卷</h1><p>从一道题回到一节课。保留原课名和开课院系，按知识点对照本站讲义。</p></div><div class="pic">${picture('prob')}</div></section>
 <div class="course-tabs">${tabs.map(([v,t])=>`<a href="#bnu${v?'/'+v:''}" ${v==='ustc'?'aria-current="page"':''}>${t}</a>`).join('')}</div>
 <div class="bn-source"><a class="link" href="#home/ustc">专题导读 ›</a>　${external(base,'中科大数学试题库')}　<a class="link" href="#feedback">站内反馈</a>　${external(github+'/issues/new?template=exam.md','协作补充')}<p>中科大校友整理的非官方资料。${total} 个文件在原站打开，部分含多份试题。年份、教师按原表列示，课程对应与讲解由本站整理，不代表考试范围。</p></div>
 <div class="bn-filter"><input type="search" aria-label="检索中科大试卷" placeholder="课名、教师、年份，如 概率论 2025">
 <select aria-label="资料分区"><option value="">全部分区</option>${options(Object.entries(categories))}</select>
 <select aria-label="选择中科大课程"><option value="">全部课程</option>${options(groups.map(g=>['g'+g.i,g.title]))}</select>
 <select aria-label="考试类型"><option value="">全部类型</option>${options(labels.map(t=>[t,t]))}</select>
 <button type="button">重置</button></div>
 <p class="bn-count" role="status"></p><div id="bn-results"></div></main>`
}
function renderGroup({cat,title,cs,docs},open){
 const c=cs[0],link=base+cat+'/'
 const report=github+'/issues/new?template=exam.md&title='+encodeURIComponent('中科大资料核对 · '+title)+'&body='+encodeURIComponent('原课名　'+title+'\n资料分区　'+link+'\n年份与文件名　\n问题或补充来源　\n')
 return `<section class="panel bn-group" style="--accent:${c?.color||'var(--teal)'};--wash:${c?.bg||'#edf5f4'}">
 <div class="bn-title"><div><small>${categories[cat]}</small><h2>${esc(title)}</h2></div>${external(link,'原目录')}</div>
 ${cs.map(x=>`<p>${x.q}</p><div class="bn-chips"><a href="#${x.id}">学${x.name} ›</a><a href="#${x.id}/path">问题主线</a><a href="#${x.id}/practice">章节自测</a></div>`).join('')}
 <details class="bn-files" ${open?'open':''}><summary>试卷与资料 · ${docs.length} 条</summary>
 ${docs.map(([year,title,teacher,file])=>`<a href="${base}USTC/${file}" target="_blank" rel="noopener noreferrer"><span><b>${esc(year||'汇编')}</b>　${esc(title)}<em>${flag(year,title,file)}${teacher?'原表教师　'+esc(teacher)+'　·　':''}${file}</em></span><small>${file.toLowerCase().endsWith('.zip')?'ZIP ↓':'PDF ↗'}</small></a>`).join('')}</details>
 <div class="ustc-report">${external(report,'纠错或补充本课资料')}</div></section>`
}
export function wireExams(){
 const [input,section,subject,type]=document.querySelectorAll('.bn-filter input,.bn-filter select')
 const [,,id,q]=location.hash.split('/')
 const course=courses.find(c=>c.id===id)
 if(Object.hasOwn(categories,id))section.value=id
 else if(course&&num(course))subject.add(new Option('讲义 · '+course.name,course.id,true,true))
 else if(groups.some(g=>'g'+g.i===id))subject.value=id
 if(q)try{input.value=decodeURIComponent(q)}catch{}
 const update=()=>{
  const words=input.value.trim().split(/\s+/).map(norm)
  const matches=groups.filter(g=>(!section.value||section.value===g.cat)&&(!subject.value||subject.value==='g'+g.i||g.cs.some(c=>c.id===subject.value))).map(g=>({...g,docs:search(g,words).filter(r=>!type.value||types(r).includes(type.value))})).filter(g=>g.docs.length)
  document.querySelector('.bn-count').textContent=matches.length+' 组资料 · '+count(matches.flatMap(g=>g.docs))+' 个文件'
  document.getElementById('bn-results').innerHTML=matches.map((g,i)=>renderGroup(g,i===0||matches.length<=3)).join('')||'<div class="panel bn-empty">没有符合条件的试卷，试试清空年份或重置筛选。</div>'
 }
 function filterSubjects(){
  for(const o of subject.options)o.hidden=!!(o.value&&section.value&&!groups.some(g=>g.cat===section.value&&'g'+g.i===o.value))
  if(subject.selectedOptions[0]?.hidden)subject.value=''
 }
 section.onchange=()=>{filterSubjects();update()}
 input.oninput=subject.onchange=type.onchange=update
 document.querySelector('.bn-filter button').onclick=()=>{input.value=subject.value=section.value=type.value='';filterSubjects();update();input.focus()}
 filterSubjects();update()
}
