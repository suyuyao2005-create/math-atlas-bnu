import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {handle} from './lib/feedback.ts'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('./drizzle/0000_feedback.sql','utf8'))
function stmt(sql,args=[]){
 const q=db.prepare(sql)
 return {bind:(...a)=>stmt(sql,a),first:()=>q.get(...args),all:()=>({results:q.all(...args)}),run:()=>({meta:{last_row_id:q.run(...args).lastInsertRowid}}),read:q.columns().length>0}
}
const config={DB:{prepare:stmt,batch:qs=>qs.map(q=>q.read?q.all():q.run())},FORUM_OWNER_EMAIL:'owner@example.test'}
async function call(name,op,code=200){
 const headers={'content-type':'application/json','x-atlas-form':'feedback','sec-fetch-site':'same-origin'}
 if(name)Object.assign(headers,{'oai-authenticated-user-id':'sub-'+name,'oai-authenticated-user-email':name+'@example.test'})
 const get=typeof op==='string'
 const req=new Request('https://example.test/api/feedback'+(get?'?'+op:''),{headers,method:get?'GET':'POST',body:get?undefined:JSON.stringify(op)})
 const r=await handle(req,config),data=await r.json()
 assert.equal(r.status,code,JSON.stringify(data));assert.doesNotMatch(JSON.stringify(data),/@example.test|sub-user|"author":/)
 return data
}
const post={op:'post',title:'换序',body:'补充边界说明',category:'内容建议',course:'analysis',lesson:'analysis/fubini'}
await call('',post,401)
await call('user',{...post,lesson:'javascript:alert()'},400)
await call('user',{...post,title:' '},400)
const {id:topic}=await call('user',post,201)
db.exec('UPDATE feedback SET updated=1')
assert.equal((await call('user','week=1')).total,0)
assert.equal((await call('reader','mine=1')).total,0)
assert.equal((await call('user','mine=1')).total,1)
assert.equal((await call('reader','q=换序&course=analysis')).total,1)
assert.equal((await call('reader','course=stats')).total,0)
await call('reader',{op:'reply',body:'我也是',topic},201)
for(let i=0;i<2;i++)await call('user',{op:'vote',topic,on:true})
let list=await call('owner','week=1&sort=votes')
assert.equal(list.admin,true);assert.equal(list.posts[0].votes,1);assert.equal(list.posts[0].replies,1)
await call('user',{op:'vote',topic,on:false})
await call('user',{op:'status',status:'done',topic,admin:true},403)
await call('owner',{op:'status',status:'planned',topic})
await call('owner',{op:'reply',body:'已补充',topic},201)
await call('owner',{op:'status',status:'done',topic})
let detail=await call('user','topic='+topic)
assert.equal(detail.admin,false);assert.equal(detail.thread.status,'done');assert.equal(detail.thread.votes,0);assert.equal(detail.comments[1].staff,1)
assert.equal((await call('owner','status=open')).total,0)
await call('user',{op:'hide',topic},403)
await call('reader',{op:'hideReply',topic,reply:1},403)
await call('owner',{op:'hideReply',topic,reply:1})
assert.equal((await call('user','topic='+topic)).comments.length,1)
await call('owner',{op:'hide',topic})
await call('user','topic='+topic,404)
assert.equal((await call('owner','')).total,0)
console.log('Feedback tests passed')
