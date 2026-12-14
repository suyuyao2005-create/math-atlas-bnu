import {courses} from './data.js'
const statuses={open:'待处理',planned:'处理中',done:'已解决'}
const clean=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const subject=k=>courses.find(c=>c.id===k)
const options=(items,value)=>items.map(([v,t])=>`<option value="${clean(v)}" ${v===value?'selected':''}>${clean(t)}</option>`).join('')
const courseOptions=c=>options(courses.map(c=>[c.id,c.name]),c)
const date=n=>new Date(n).toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',month:'numeric',day:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:false})
const empty=()=>({status:'',course:'',sort:'recent',week:0,mine:0,q:'',offset:0})
let filters=empty()
const path={bubble:'M5 4H19Q21 4 21 6V15Q21 17 19 17H10L5 21V17Q3 17 3 15V6Q3 4 5 4ZM8 9H16M8 13H13',pen:'M15 5L19 9M4 20L9 19L21 7Q22 6 21 5L19 3Q18 2 17 3L5 15Z',up:'M5 14L12 7L19 14',search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21',close:'M6 6L18 18M18 6L6 18'}
const icon=k=>`<svg aria-hidden="true" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="${path[k]}"/></svg>`
export const bubble=icon('bubble')
const newPost=`<button class="primary fb-new" data-compose>${icon('pen')}写反馈</button>`
const note='帖子和回复对站内读者可见，不显示账号姓名和邮箱。请勿填写个人联系方式。'
const signin=()=>`<a class="link" target="_top" href="/signin-with-chatgpt?return_to=${encodeURIComponent('/'+location.hash)}">登录后参与讨论</a>`
const postForm=`<dialog id="fb-editor" aria-labelledby="fb-write"></dialog>`
const formEnd=(label)=>`<p class="fb-note">${note}</p><div role="alert" class="fb-error"></div><div class="fb-end"><button class="primary" type="submit">${label}</button></div>`
async function api(query='',data){
 const r=await fetch('/api/feedback'+(query?'?'+query:''),data?{method:'POST',headers:{'Content-Type':'application/json','X-Atlas-Form':'feedback'},body:JSON.stringify(data)}:{cache:'no-store'})
 const obj=await r.json()
 if(!r.ok)throw new Error(obj.error||'提交失败，请重试。')
 return obj
}
function errorText(err){return err instanceof TypeError||err instanceof SyntaxError?'连接中断，请稍后重试。':err.message}
async function submit(form,op,params,success){
 const b=form.querySelector('[type=submit]'),msg=form.querySelector('.fb-error')
 if(b.disabled)return
 b.disabled=true;msg.textContent='正在提交…'
 try{
  const result=await api('',{...Object.fromEntries(new FormData(form)),op,...params})
  msg.textContent='';success(result)
 }catch(e){msg.textContent=errorText(e)}finally{b.disabled=false}
}
function edit(c,l,signed){
 const d=document.querySelector('#fb-editor')
 const displayLessons=key=>options([['','整门课'],...(subject(key)?.lessons||[]).map(x=>[x.key,x.title])],l?.key)
 d.innerHTML=`<form class="fb-form"><div class="fb-head"><h2 id="fb-write">写反馈</h2><button class="icon" data-close type="button" aria-label="关闭反馈窗口">${icon('close')}</button></div>
 <div class="fb-pair"><label>反馈类型<select name="category">${options(['内容建议','纠错','使用问题','其他'].map(k=>[k,k]),l?'纠错':'内容建议')}</select></label>
 <label>相关课程<select name="course"><option value="">全站建议</option>${courseOptions(c?.id)}</select></label></div>
 <label class="fb-lesson" ${c?'':'hidden'}>相关小节<select name="lesson">${displayLessons(c?.id)}</select></label>
 <label>标题<input autofocus required name="title" maxlength="80" placeholder="一句话概括你的建议"></label>
 <label>具体说明<textarea required name="body" maxlength="2500" rows="5" placeholder="哪里没看懂？哪一步需要补充？如果是勘误，请附上原式与修改建议。"></textarea></label>
 ${formEnd('发布反馈')}</form>`
 const f=d.querySelector('form')
 f.elements.course.onchange=e=>{
  const id=e.target.value
  f.querySelector('.fb-lesson').hidden=!id
  f.elements.lesson.innerHTML=displayLessons(id)
 }
 f.onsubmit=e=>{e.preventDefault();submit(f,'post',{},r=>{d.close();filters=empty();location.hash='feedback/'+r.id})}
 d.showModal()
 if(signed===false)f.querySelector('.fb-error').innerHTML=signin()
}
export function boardPage(){
 const topic=Number(location.hash.split('/')[1])
 return `<main class="wrap forum">
 <div class="bread"><a href="#home">课程总览</a>　/　${topic?'<a href="#feedback">反馈广场</a>　/　讨论':'反馈广场'}</div>
 ${topic?'':`<section class="fb-banner"><div><div class="eyebrow">FEEDBACK</div><h1>反馈广场</h1><p>哪一步证明跳得太快？把疑问、勘误和改进建议留在这里。</p></div>${newPost}</section>`}
 <div id="fb-result" aria-live="polite">正在读取讨论…</div></main>`
}
const statusTag=p=>`<span class="fb-state fb-${p.status}">${statuses[p.status]}</span>`
const who=p=>p.staff?'维护者':p.mine?'我':p.starter?'楼主':'同学'
function linked(p){
 const c=subject(p.course),l=c?.lessons.find(l=>l.key===p.lesson)
 return c?`<a class="fb-where" href="#${l?.key||c.id}">${c.name}${l?' · '+clean(l.title):''}</a>`:'全站建议'
}
const vote=p=>`<button class="fb-vote" data-vote="${p.id}" aria-pressed="${!!p.voted}" aria-label="${p.voted?'取消支持':'支持这条建议'}，${p.votes} 人支持">${icon('up')}<span>${p.votes}</span></button>`
function item(p){
 return `<article class="fb-item">${vote(p)}<div><div class="fb-meta">${statusTag(p)}<strong>${clean(p.category)}</strong>${linked(p)}</div>
 <h3><a href="#feedback/${p.id}">${clean(p.title)}</a></h3><p>${clean(p.body.slice(0,200))}</p>
 <div class="fb-meta"><span>${who(p)} · ${date(p.updated)} 更新</span><a class="fb-comments" href="#feedback/${p.id}">${bubble}${p.replies} 条回复</a></div></div></article>`
}
function list(data){
 const {stats,total,posts,admin}=data,f=filters
 const tabs=[['','全部'],...Object.entries(statuses)]
 return `<div class="fb-grid"><section class="panel fb-feed">
 <div class="fb-line">${tabs.map(([k,n])=>`<button data-status="${k}" aria-pressed="${f.status===k}">${n}</button>`).join('')}</div>
 <div class="fb-tools">
 <form id="fb-search"><input maxlength="80" aria-label="搜索反馈" placeholder="搜索反馈" name="q" value="${clean(f.q)}"><button aria-label="搜索反馈内容">${icon('search')}</button></form>
 <select aria-label="按课程筛选" data-filter="course">${options([['','全部课程'],['general','全站建议']],f.course)}${courseOptions(f.course)}</select>
 <select aria-label="排序" data-filter="sort">${options([['recent','最近更新'],['new','最新发布'],['votes','最多支持']],f.sort)}</select></div>
 <div class="fb-scope"><button data-toggle="week" aria-pressed="${!!f.week}">近 7 天有更新</button><button data-toggle="mine" aria-pressed="${!!f.mine}">我发布的</button><span>共 ${total} 条</span></div>
 ${posts.length?posts.map(item).join(''):`<div class="fb-empty">${bubble}<h3>${stats.total?'没有符合条件的反馈':'还没有人发帖'}</h3><p>${stats.total?'换个关键词，或清除筛选再查看。':'看到漏写的条件，或想多看一道例题？'}</p>${stats.total?'<button class="link" data-reset-list>清除筛选</button>':newPost}</div>`}
 ${total>12?`<div class="fb-pages"><button data-shift="-12" ${f.offset?'':'disabled'}>上一页</button><span>${f.offset/12+1} / ${Math.ceil(total/12)}</span><button data-shift="12" ${f.offset+12>=total?'disabled':''}>下一页</button></div>`:''}
 </section>
 <aside><section class="panel fb-side"><h2>${admin?'每周维护':'处理进度'}</h2>
 <p>${admin?'打开帖子即可回复和更新状态。近 7 天的列表也包含收到新回复的旧帖。':'作者每周集中查看反馈。点击数字所在行，查看对应讨论。'}</p>
 ${[['week','近 7 天有更新',stats.week],['open','待处理',stats.pending],['done','已解决',stats.done]].map(([k,t,n])=>`<button data-bucket="${k}">${t}<b>${n}</b></button>`).join('')}
 </section><section class="panel fb-side"><h2>发帖小提示</h2><p>从讲义右上角点「反馈」，课程和小节会自动填好。已有相同建议时，点数字支持或跟帖补充。</p><p>${note}</p>${data.signed?'':signin()}</section></aside></div>`
}
function detail(data){
 const {thread:p,comments,admin}=data
 return `<div class="fb-detail">
 <article class="panel"><div class="fb-meta">${statusTag(p)}<strong>${clean(p.category)}</strong>${linked(p)}</div>
 <h1>${clean(p.title)}</h1><div class="fb-meta">${who(p)} · ${date(p.created)} 发布</div>
 <p class="fb-body">${clean(p.body)}</p><div class="fb-head"><div class="fb-support">${vote(p)}${p.voted?'已支持':'我也有这个建议'}</div><a class="link" href="#feedback">返回广场</a></div>
 ${admin?`<div class="fb-admin"><b>维护者</b>${Object.entries(statuses).map(([v,t])=>`<button data-change="${v}" aria-pressed="${v===p.status}">${t}</button>`).join('')}<button data-hide="0">撤下帖子</button></div>`:''}
 </article>
 <section class="panel"><h2>回复 · ${comments.length}</h2>
 ${comments.map(c=>`<div class="fb-reply"><div class="fb-meta"><strong>${who(c)}</strong>${date(c.created)}${admin?`<button data-hide="${c.id}">撤下回复</button>`:''}</div><p class="fb-body">${clean(c.body)}</p></div>`).join('')}
 ${data.signed?`<form id="fb-reply" class="fb-form"><label>参与讨论<textarea name="body" rows="3" maxlength="1200" required placeholder="补充你的想法或例子…"></textarea></label>${formEnd('发布回复')}</form>`:signin()}
 </section></div>`
}
let seq=0
export function wireFeedback(c,l){
 const mount=document.querySelector('#fb-result')
 const topic=Number(location.hash.split('/')[1])||0
 let signed,rev=++seq
 if(!mount){
  document.querySelectorAll('[data-compose]').forEach(btn=>btn.onclick=()=>edit(c,l))
  return
 }
 let busy=false
 async function refresh(scroll=false){
  const serial=rev=++seq
  mount.setAttribute('aria-busy','true')
  try{
   const data=await api(topic?new URLSearchParams({topic}):new URLSearchParams(filters))
   if(serial!==rev||!mount.isConnected)return
   signed=data.signed
   if(!topic&&filters.offset&&data.posts.length===0){filters.offset=0;return refresh()}
   mount.innerHTML=topic?detail(data):list(data)
   if(scroll)mount.scrollIntoView({block:'start'})
  }catch(e){
   if(serial===rev)mount.innerHTML=`<div class="panel">${clean(errorText(e))}　<button class="link" data-retry>重新加载</button>　<a href="#feedback">返回广场</a></div>`
  }finally{if(serial===rev)mount.removeAttribute('aria-busy')}
 }
 function filter(change){Object.assign(filters,{offset:0},change);refresh()}
 mount.onchange=e=>{if(e.target.dataset.filter)filter({[e.target.dataset.filter]:e.target.value})}
 mount.onsubmit=e=>{
  e.preventDefault()
  const form=e.target
  if(form.id==='fb-search')filter({q:form.elements.q.value.trim()})
  if(form.id==='fb-reply')submit(form,'reply',{topic},()=>refresh())
 }
 mount.closest('main').onclick=async e=>{
  const b=e.target.closest('button')
  if(!b||busy)return
  const d=b.dataset
  if('compose' in d)return edit(subject(filters.course),null,signed)
  if('retry' in d)return refresh()
  if('status' in d)return filter({status:d.status})
  if('toggle' in d)return filter({[d.toggle]:filters[d.toggle]?0:1})
  if('resetList' in d)return filter(empty())
  if(d.bucket)return filter({...empty(),...(d.bucket==='week'?{week:1}:{status:d.bucket})})
  if(d.shift){filters.offset+=Number(d.shift);return refresh(true)}
  const draft=mount.querySelector('textarea')?.value
  let payload
  if(d.vote)payload={op:'vote',topic:Number(d.vote),on:b.getAttribute('aria-pressed')!=='true'}
  if(d.change)payload={op:'status',topic,status:d.change}
  if('hide' in d&&confirm(d.hide==='0'?'撤下后，这条反馈和回复将从广场隐藏。确定撤下？':'确定从讨论中撤下这条回复？'))payload={op:d.hide==='0'?'hide':'hideReply',topic,reply:Number(d.hide)}
  if(!payload)return
  if(!signed){b.parentElement.insertAdjacentHTML('beforeend',signin());return}
  busy=true
  b.disabled=true
  try{
   await api('',payload)
   if(!mount.isConnected)return
   if(payload.op==='hide'){location.hash='feedback';return}
   if(payload.op==='vote'){
    const n=b.querySelector('span')
    n.textContent=Number(n.textContent)+(payload.on?1:-1)
    b.setAttribute('aria-pressed',payload.on)
    b.setAttribute('aria-label',(payload.on?'取消支持':'支持这条建议')+'，'+n.textContent+' 人支持')
    if(topic)b.nextSibling.textContent=payload.on?'已支持':'我也有这个建议'
   }else{
    await refresh()
    if(draft&&mount.querySelector('textarea'))mount.querySelector('textarea').value=draft
   }
  }catch(err){alert(errorText(err))}finally{busy=false;b.disabled=false}
 }
 refresh()
}
export { postForm }
