let apiKey='',ready=false,chat={},waiting=new Set()
const store=async(mode,val)=>{
 let db=await new Promise((ok,no)=>{let r=indexedDB.open('math-local',1);r.onupgradeneeded=()=>r.result.createObjectStore('settings');r.onsuccess=()=>ok(r.result);r.onerror=no})
 try{return await new Promise((ok,no)=>{let t=db.transaction('settings',mode==='get'?'readonly':'readwrite'),s=t.objectStore('settings'),r=mode==='set'?s.put(val,1):s[mode](1);t.oncomplete=()=>ok(r.result);t.onabort=t.onerror=no})}finally{db.close()}
}
async function remember(key){
 let k=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']),iv=crypto.getRandomValues(new Uint8Array(12))
 let cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(key))
 await store('set',{k,iv,cipher})}
async function load(){
 if(ready)return
 ready=true
 try{let item=await store('get');if(item)apiKey=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:item.iv},item.k,item.cipher))}catch{}
}
export async function tutor(d,c,l,selection,icon,rich){
 await load()
 let id=l?.key||c?.id||'home',title=l?c.name+' · '+l.title:c?.name||'本科数学',convo=chat[id]??=[]
 let context=[title,l?.question,l?.body,l?.formula,l?.intuition,l?.steps?.flat().join(' '),l?.results?.map(r=>r.title+r.statement+r.steps.flat().join(' ')).join(' '),l?.example,l?.pitfall,l?.exercise].filter(Boolean).join('\n').slice(0,4900)
 if(selection)context+='\n着重解释这段选文：'+selection
 d.innerHTML='<div class="findbar">'+icon('ai')+'<b>AI 助教</b><button id="clear">清空对话</button><button class="icon" data-close aria-label="关闭">'+icon('x')+'</button></div><div class="chat"><strong id="where"></strong><details id="source"><summary>查看随问题发送的内容</summary><pre></pre></details><div id="messages"></div><div class="prompts"><button>为什么要引入这个概念？</button><button>请补全证明中的计算</button><button>举一个反例</button></div><textarea id="question" maxlength="2200" placeholder="写下你的疑问，Ctrl + Enter 发送" aria-label="问题"></textarea><div id="info" role="status"></div><div class="send"><button class="primary" id="ask">发送提问</button><button id="copy">复制完整问题</button></div><details id="settings"><summary>DeepSeek 设置</summary><p>使用个人 API Key，费用从个人 DeepSeek API 余额扣除。密钥经本站转发给 DeepSeek，服务端不保存。<a class="link" target="_blank" rel="noreferrer" href="https://platform.deepseek.com/api_keys">获取密钥</a></p><input id="key" type="password" placeholder="sk-…" autocomplete="off" aria-label="DeepSeek API Key"><label><input id="persist" type="checkbox"> 在此浏览器记住密钥（仅限私人设备）</label><p>同一浏览器内的其他使用者也可以调用已记住的密钥。</p><button class="primary" id="activate">使用密钥</button> <button id="forget">移除密钥</button></details><p class="fine">无需密钥也可复制问题，粘贴到 <a href="https://chatgpt.com/" rel="noreferrer" target="_blank">ChatGPT</a> 或 <a href="https://chat.deepseek.com/" rel="noreferrer" target="_blank">DeepSeek 网页版</a>。对话仅在本页保留，答案请对照讲义核验。</p></div>'
 const $=s=>d.querySelector('#'+s),say=s=>$('info').textContent=s
 $('where').textContent=title+(selection?' · 已引用选文':'')
 $('source').querySelector('pre').textContent=context
 const state=()=>{$('settings').querySelector('summary').textContent='DeepSeek 设置 · '+(apiKey?'已配置':'尚未配置密钥');$('ask').textContent=waiting.has(id)?'正在解答…':apiKey?'发送提问':'配置站内提问';$('ask').disabled=waiting.has(id)}
 function refresh(){
 $('messages').innerHTML=convo.map(m=>'<div class="msg '+m.role+'"><b>'+(m.role==='user'?'你':'AI 助教')+'</b><div>'+rich(m.content.replaceAll('\\(','$').replaceAll('\\)','$').replaceAll('\\[','$$$$').replaceAll('\\]','$$$$'))+'</div></div>').join('')
 state()}
 refresh()
 $('clear').onclick=()=>{if(!waiting.has(id)){convo.length=0;refresh();say('')}}
 $('activate').onclick=async()=>{let key=$('key').value.trim()
 if(!/^sk-[A-Za-z0-9_-]{10,128}$/.test(key)){say('请填写完整的 DeepSeek API Key。');return}
 apiKey=key
 try{if($('persist').checked)await remember(key);else await store('delete');say($('persist').checked?'本机已记住密钥，发送首个问题时验证。':'仅本页有效，发送首个问题时验证。')}catch{say('无法更新本地存储，当前密钥仅本页有效。')}
 $('key').value='';$('settings').open=false;state()}
 $('forget').onclick=async()=>{apiKey='';$('key').value='';$('persist').checked=false;state();try{await store('delete');say('已移除密钥。')}catch{say('本地存储不可用，请清除此站点的浏览器数据。')}}
 d.querySelectorAll('.prompts button').forEach(b=>b.onclick=()=>{$('question').value=b.textContent;$('question').focus()})
 $('copy').onclick=async()=>{let s='请用中文给数学系本科生分步解释下面的问题。\n'+context+'\n'+($('question').value||'请解释这里的核心思路和关键计算。')
 try{await navigator.clipboard.writeText(s);say('已复制。可以粘贴到常用 AI 对话中。')}catch{$('source').open=true;$('source').querySelector('pre').textContent=s;let r=document.createRange();r.selectNodeContents($('source').querySelector('pre'));getSelection().removeAllRanges();getSelection().addRange(r);say('浏览器未允许自动复制，请手动复制选中的内容。')}}
 $('question').onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))$('ask').click()}
 $('ask').onclick=async()=>{
 if(!apiKey){$('settings').open=true;$('key').focus();return}
 let question=$('question').value.trim();if(!question){say('请先写下问题。');return}
 waiting.add(id);state();say('正在联系 DeepSeek…')
 try{let response=await fetch('/api/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:apiKey,history:convo.slice(-8),question,context})})
 let {text}=await response.json();if(!response.ok)throw Error(text)
 convo.push({role:'user',content:question},{role:'assistant',content:text})
 if(d.dataset.ctx===id){$('question').value='';say('');refresh();$('messages').lastElementChild.scrollIntoView({block:'start'})}
 }catch(e){if(d.dataset.ctx===id)say(e instanceof SyntaxError?'服务暂时不可用，请复制问题到网页版。':e.message)}
 finally{waiting.delete(id);if(d.dataset.ctx===id)state()}}
 d.dataset.ctx=id;d.showModal();$('question').focus({preventScroll:true});d.scrollTop=0
}
