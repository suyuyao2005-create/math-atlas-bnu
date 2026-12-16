import {courses,init} from './public/data.js'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {POST} from './app/api/ask/route.ts'
import vm from 'node:vm'
const box={};vm.runInNewContext(fs.readFileSync('public/math/katex.min.js','utf8'),box)
let n=0
function math(x){box.katex.renderToString(x,{throwOnError:true,strict:false});n++}
global.fetch=async uri=>new Response(fs.readFileSync('public'+uri))
await init()
let keys=new Set()
for(let c of courses)for(let l of c.lessons){
 assert.ok(!keys.has(l.key)&&l.body&&l.formula&&l.question&&l.steps.length&&(l.exercise||l.id),l.key);keys.add(l.key)
 if(c.id!=='fa'||l.expanded)math(l.formula)
 for(let s of l.steps)if(s[2])math(s[2])
 for(let s of [l.intuition,l.example,l.pitfall,l.body,l.question,l.exercise,l.answer,...l.steps.flat()])if(s)for(let match of s.matchAll(/\$([^$]+)\$/g))math(match[1])
}
console.log(courses.length,keys.size,n)
let called=0
const ask=(key,question)=>POST(new Request('https://example.test/api/ask',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({key,question,context:'求导条件'})}))
global.fetch=async (url,opts)=>{assert.equal(url,'https://api.deepseek.com/chat/completions');called++;let {messages}=JSON.parse(opts.body);assert.equal(messages.at(-1).content,'如何证明？');return Response.json({choices:[{message:{content:'模拟答复'}}]})}
assert.equal((await ask('', 'Test')).status,400)
assert.equal((await ask('sk-'+'X'.repeat(32),'')).status,400)
assert.equal(called,0)
let r=await ask('sk-'+'X'.repeat(32),'如何证明？')
assert.equal((await r.json()).text,'模拟答复')
assert.equal(called,1)
global.fetch=async()=>new Response('never expose upstream error',{status:401})
assert.equal((await ask('sk-'+'X'.repeat(32),'如何证明？')).status,401)
console.log('API contract OK')
import {paths} from './public/paths.js'
for (let c of courses)for(let [q,reason,ids] of paths[c.id])assert.ok(ids.every(i=>!!c.original[i]))
console.log('paths OK')

import {checks} from './public/paths.js'
import {defs,diagram,lab} from './public/diagrams.js'
function verify(s){
 assert.ok(!(String(s).split('$').length%2===0),String(s))
 for(let m of String(s).matchAll(/\$([^$]+)\$/g))math(m[1])
}
let nbook=0,chapters=0,nplot=0
for(const c of courses){
 for(const l of c.lessons)for(const row of l.steps)verify(row[1])
 for(const [name,steps,ids,i] of paths[c.id]){
  assert.ok(checks[c.id+'/'+i]&&ids.includes(i),name)
  for(const [idx,q,a] of steps){assert.ok(c.original[idx]);verify(q);verify(a)}
 }
 assert.ok(c.intro?c.books.length>=2:c.books.length===3)
 for(const b of c.books){assert.ok(b.toc.length&&b.title&&b.start&&(b.url||c.intro)&&b.view&&b.edition);nbook++;chapters+=b.toc.length}
 assert.ok(lab(c).includes('#'+c.original[defs[c.id][4]].key))
 let variants=defs[c.id][3].map(p=>p.options?p.options.map((_,j)=>j):Array.from({length:p.max-p.min+1},(_,j)=>j+p.min))
 for(let i of variants[0])for(let j of variants[1]||[0]){
 let fig=diagram(c.id,[i,j])
 assert.ok(fig.s&&fig.note&&fig.val&&!/undefined|NaN|Infinity/.test(JSON.stringify(fig)),c.id);nplot++
 }
}
for(let [key,{q,a,why}] of Object.entries(checks)){
 let [k,num]=key.split('/')
 assert.ok(courses.find(c=>c.id===k).original[num])
 verify(q);verify(why);assert.ok(['是','否'].includes(a))
}
console.log({nbook,chapters,nplot,checks:Object.keys(checks).length})

for(const c of courses){
 console.log(c.id,c.groups.length,c.lessons.length,c.original.length)
 assert.ok(c.groups.every(g=>g.ls.length&&g.intro))
 assert.ok(c.original.every((l,i)=>l.old===i&&c.lessons[l.i]===l))
 for(const l of c.lessons){
  assert.ok(!['path','index','practice','chapter','lab'].includes(l.key.split('/')[1]),l.key)
  if(l.expanded){
   assert.ok(l.steps.length>=2&&l.example&&l.pitfall&&l.exercise&&l.answer,l.key)
   for (const t of [l.intuition,l.body,l.example,l.pitfall,l.exercise,l.answer])verify(t)
  }
 }
}
assert.equal(courses[0].groups.length,23)
assert.equal(courses[0].groups[6].ls.at(-1).key,'analysis/cauchy')
assert.ok(['green','fubini','order','tonelli'].every(slug=>courses[0].groups[20].ls.some(l=>l.key==='analysis/'+slug)))


import {campusSearch,campusLink,planRows} from './public/bnu.js'
import {files} from './public/bnu-data.js'
import {picture} from './public/art.js'
assert.equal(Object.keys(files).length,33)
assert.equal(Object.values(files).reduce((n,r)=>n+r.length-1,0),289)
assert.deepEqual(planRows.map(x=>x.length),[68,73])
for(const rows of planRows)for(const x of rows)assert.ok(x.r.c&&x.r.c.groups.length&&(!x.q||x.a),x.name)
for(const [q,id] of Object.entries({'数分Ⅱ':'analysis2','高代1':'algebra1','测概':'measure','近代':'abstract','图论':'plan/MAT23037','MAT23008':'plan/MAT23008'}))assert.ok(campusSearch(q).join('').includes('#bnu/'+id+'"'),q)
for(const c of courses){
 assert.ok(picture(c.id).includes('<svg'))
 for(const l of c.lessons)assert.ok(campusLink(c,l).includes((c.extension?'#bnu/ustc/':'#bnu/')+c.id))
}
console.log('BNU OK')

import {categories,archive} from './public/ustc-data.js'
const indexed=archive.flatMap(g=>g[3].map(d=>d[3]))
assert.equal(Object.keys(categories).length,7)
assert.ok(indexed.length>=634&&new Set(indexed).size>=631)
assert.ok(indexed.every(f=>/^[a-z0-9_.-]+\.(pdf|zip)$/i.test(f)))
for(const [cat,title,ids,docs] of archive){
 assert.ok(categories[cat]&&title&&docs.length&&(cat==='Entrance'||ids.length))
 for(const id of ids){
  const c=courses.find(x=>x.id===id)
  assert.ok(c&&campusLink(c).includes('#bnu/ustc/'+id+'"'),title)
 }
}
for(const c of courses.filter(x=>x.extension)){
 assert.ok(courses.find(x=>x.id===c.pre)&&c.lessons.length>=3)
 assert.ok(c.lessons.every(l=>checks[c.id+'/'+l.old]))
 assert.ok(campusLink(c).includes('#bnu/ustc/'+c.id))
}
for(const q of ['USTC','中科大 概率论 2025','图论','非参数统计','数分 期中','代数拓扑'])assert.ok(campusSearch(q).join('').includes('#bnu/ustc'),q)
console.log('USTC OK',archive.length,indexed.length,new Set(indexed).size)
