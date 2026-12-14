type Config = { DB:D1Database; FORUM_OWNER_EMAIL?:string }
const send=(data:unknown,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"private, no-store"}})
const fail=(error:string,status=400)=>send({error},status)
const states=['open','planned','done']
const subjects=['','analysis','algebra','real','complex','prob','stats','space','geo','fa','pde','abstract','ode','model','topology','measure','numeric','process','galois','fourier','number','intuitive','manifold','globalgeo','riemann','foundations','sets','algtopics','opt','coding','teaching']
const kinds=['纠错','内容建议','使用问题','其他']
const num=(x:unknown)=>Number.isSafeInteger(Number(x))&&Number(x)>0?Number(x):0
const str=(x:unknown)=>typeof x==='string'?x.trim():''
const day=86400000
const projection='f.id,f.course,f.lesson,f.title,f.body,f.category,f.status,f.created,f.updated,f.staff,'+
  '(f.author=?) AS mine,'+
  '(SELECT COUNT(*) FROM feedback_votes WHERE topic=f.id) AS votes,'+
  'EXISTS(SELECT 1 FROM feedback_votes WHERE topic=f.id AND author=?) AS voted,'+
  '(SELECT COUNT(*) FROM feedback_comments WHERE topic=f.id AND hidden=0) AS replies'

export async function handle(req:Request,config:Config){
 try{
  const db=config.DB
  const id=req.headers.get('oai-authenticated-user-id')?.trim()
  const email=req.headers.get('oai-authenticated-user-email')?.trim().toLowerCase()
  const admin=!!(id&&email&&config.FORUM_OWNER_EMAIL&&email===config.FORUM_OWNER_EMAIL.trim().toLowerCase())
  const author=id?Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('atlas-board:'+id)))).map(n=>n.toString(16).padStart(2,'0')).join(''):''
  const viewer={admin,signed:!!id}
  const q=(sql:string,...values:(string|number)[])=>values.length?db.prepare(sql).bind(...values):db.prepare(sql)
  const now=Date.now(),since=now-7*day
  if(req.method==='GET'){
    const params=new URL(req.url).searchParams
    const tid=num(params.get('topic'))
    if(tid){
      const thread=await q('SELECT '+projection+' FROM feedback f WHERE id=? AND hidden=0',author,author,tid).first()
      if(!thread)return fail('这条反馈已撤下或不存在。',404)
      const comments=(await q('SELECT id,body,staff,created,author=? AS mine,author=(SELECT author FROM feedback WHERE id=?) AS starter FROM feedback_comments WHERE topic=? AND hidden=0 ORDER BY id',author,tid,tid).all()).results
      return send({...viewer,thread,comments})
    }
    let where='f.hidden=0'
    const args:(string|number)[]=[]
    const status=params.get('status')||'',course=params.get('course')||'',term=str(params.get('q')).slice(0,80)
    if(states.includes(status)){where+=' AND f.status=?';args.push(status)}
    if(course==='general')where+=" AND f.course=''"
    else if(course&&subjects.includes(course)){where+=' AND f.course=?';args.push(course)}
    if(params.get('week')==='1'){where+=' AND f.updated>=?';args.push(since)}
    if(params.get('mine')==='1'){where+=' AND f.author=?';args.push(author)}
    if(term){where+=" AND instr(lower(f.title||' '||f.body||' '||f.category),lower(?))>0";args.push(term)}
    const sort=params.get('sort')==='votes'?'votes DESC, f.updated DESC':params.get('sort')==='new'?'f.created DESC':'f.updated DESC'
    const offset=Math.min(num(params.get('offset')),1000000)
    const [stats,count,posts]=await db.batch([
      q("SELECT count(*) AS total, count(CASE WHEN updated>=? THEN 1 END) AS week, count(CASE WHEN status='open' THEN 1 END) AS pending, count(CASE WHEN status='done' THEN 1 END) AS done FROM feedback WHERE hidden=0",since),
      q('SELECT COUNT(*) AS n FROM feedback f WHERE '+where,...args),
      q('SELECT '+projection+' FROM feedback f WHERE '+where+' ORDER BY '+sort+',f.id DESC LIMIT 12 OFFSET ?',author,author,...args,offset)
    ])
    return send({...viewer,stats:stats.results[0],total:(count.results[0] as {n:number}).n,posts:posts.results})
  }
  if(!id)return fail('请先登录网站再提交反馈。',401)
  const site=req.headers.get('sec-fetch-site')
  if((site&&site!=='same-origin')||req.headers.get('x-atlas-form')!=='feedback'||!req.headers.get('content-type')?.startsWith('application/json'))return fail('请从站内提交。',403)
  if(Number(req.headers.get('content-length'))>16000)return fail('提交的内容过长。',413)
  const data=await req.json().catch(()=>null) as Record<string,unknown>|null
  if(!data||typeof data!=='object')return fail('请检查提交内容。')
  const op=str(data.op),topic=num(data.topic),body=str(data.body)
  if(op==='post'||op==='reply'){
    if(!body||body.length>(op==='post'?2500:1200))return fail('请填写内容并检查字数。')
    const table=op==='post'?'feedback':'feedback_comments'
    const recent=await q('SELECT count(*) AS n FROM '+table+' WHERE author=? AND created>?',author,now-60000).first<{n:number}>()
    if(recent&&recent.n>=8)return fail('提交得太快了，请稍等一分钟再试。',429)
  }
  if(op==='post'){
    const title=str(data.title),category=str(data.category),course=str(data.course),lesson=str(data.lesson)
    if(!title||title.length>80||!kinds.includes(category)||!subjects.includes(course))return fail('请检查标题、类型和课程。')
    if(lesson&&(!course||!lesson.startsWith(course+'/')||!/^[a-z]+\/[a-z0-9-]{1,80}$/.test(lesson)))return fail('小节信息不正确，请重新选择。')
    const result=await q('INSERT INTO feedback(author,staff,course,lesson,category,title,body,created,updated) VALUES(?,?,?,?,?,?,?,?,?)',author,+admin,course,lesson,category,title,body,now,now).run()
    return send({id:result.meta.last_row_id},201)
  }
  if(!topic||!await q('SELECT id FROM feedback WHERE id=? AND hidden=0',topic).first())return fail('没有找到这条反馈。',404)
  if(op==='vote'){
    const sql=data.on===true?'INSERT OR IGNORE INTO feedback_votes(topic,author) VALUES(?,?)':'DELETE FROM feedback_votes WHERE topic=? AND author=?'
    await q(sql,topic,author).run()
    return send({ok:true})
  }
  if(op==='reply'){
    await db.batch([
      q('INSERT INTO feedback_comments(topic,author,staff,body,created) VALUES(?,?,?,?,?)',topic,author,+admin,body,now),
      q('UPDATE feedback SET updated=? WHERE id=?',now,topic)
    ])
    return send({ok:true},201)
  }
  if(!admin)return fail('仅维护者可以处理反馈。',403)
  if(op==='status'&&states.includes(str(data.status))){
    await q('UPDATE feedback SET status=?,updated=? WHERE id=?',str(data.status),now,topic).run()
  }else if(op==='hide'){
    await q('UPDATE feedback SET hidden=1 WHERE id=?',topic).run()
  }else if(op==='hideReply'&&num(data.reply)){
    await q('UPDATE feedback_comments SET hidden=1 WHERE id=? AND topic=?',num(data.reply),topic).run()
  }else return fail('该操作不可用。')
  return send({ok:true})
 }catch(e){
  console.error('Feedback request failed',e instanceof Error?e.name:'unknown')
  return fail('暂时无法访问反馈数据，请稍后重试。',503)
 }
}
