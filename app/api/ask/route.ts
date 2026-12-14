const reply=(text:string,status=200)=>Response.json({text},{status,headers:{"Cache-Control":"no-store"}})
export async function POST(req:Request){
 if(!req.headers.get('content-type')?.includes('application/json')||req.headers.get('sec-fetch-site')==='cross-site')return reply('请从研习室内提交问题。',403)
 try{
 const {key,question,context,history=[]}=await req.json() as {key:string,question:string,context:string,history:{role:string,content:string}[]}
 if(typeof key!=="string"||!/^sk-[A-Za-z0-9_-]{10,128}$/.test(key))return reply("请在设置中填写有效的 DeepSeek API Key。",400)
 if(!question||typeof question!=="string"||question.length>2200||typeof context!=="string"||context.length>6500||!Array.isArray(history)||history.length>8)return reply('请精简问题再试。',400)
 const messages=[{role:"system",content:"你是一名大学数学助教，用简体中文回答。先点出学生卡在哪一处，再由定义出发，核查条件，分步推导，并用具体例子验证。使用 $...$ 和 $$...$$ 书写数学，回答精炼。以下为学生阅读的参考内容："+context},...history.map(m=>({role:m.role==='assistant'?'assistant':'user',content:String(m.content).slice(0,3000)})),{role:"user",content:question}]
 const r=await fetch("https://api.deepseek.com/chat/completions",{method:"POST",headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({model:"deepseek-flash",thinking:{type:"disabled"},max_tokens:2400,messages}),signal:AbortSignal.timeout(55000),redirect:"error"})
 if(!r.ok)return reply(({401:'密钥无效，请在设置里更新。',402:'DeepSeek API 余额不足。',429:'请求较多，请稍后重试。'} as Record<number,string>)[r.status]||'DeepSeek 暂未能回答，可复制问题到网页版。',r.status)
 const result:any=await r.json()
 return result?.choices?.[0]?.message?.content?reply(result.choices[0].message.content):reply('本次未获得回复，请重试。',502)
 }catch{return reply("连接未完成，请稍后重试，或复制问题到网页版。",502)}
}
