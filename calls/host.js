/* Runs the planner outside claude.ai: saves calls in this browser, downloads files,
   and reaches Claude either by copy and paste (free) or with the owner's own API key. */
(() => {
const KEY='dcp-claude-key',MODEL='claude-sonnet-5-5';
const getKey=()=>{try{return localStorage.getItem(KEY)||''}catch(e){return''}};
const setKey=k=>{try{k?localStorage.setItem(KEY,k):localStorage.removeItem(KEY);return true}catch(e){return false}};
const store=(mode,f)=>new Promise((res,rej)=>{const q=indexedDB.open('dcp-calls',1);q.onupgradeneeded=()=>q.result.createObjectStore('c');q.onerror=()=>rej(q.error);
 q.onsuccess=()=>{const t=q.result.transaction('c',mode),r=f(t.objectStore('c'));t.oncomplete=()=>{res(r.result);q.result.close()};t.onerror=t.onabort=()=>rej(t.error)}});
const parse=s=>{s=String(s).trim();const f=s.match(/```(?:json)?\s*([\s\S]*?)```/);for(const c of [s,f&&f[1],s.slice(s.search(/[{[]/),Math.max(s.lastIndexOf('}'),s.lastIndexOf(']'))+1)]){if(!c)continue;try{const v=JSON.parse(c);if(v&&typeof v==='object')return v}catch(e){}}return null};

const css=document.createElement('style');css.textContent=`dialog.h{border:0;border-radius:8px;padding:24px;width:min(600px,calc(100vw - 32px));background:var(--bg);color:var(--ink);box-shadow:0 10px 50px #0006}
dialog.h::backdrop{background:#0008}dialog.h form,dialog.h .g{display:grid;gap:14px}dialog.h ol{margin:0;padding-left:22px;display:grid;gap:14px}dialog.h a.b{display:inline-grid;align-content:center;min-height:44px;padding:8px 16px;border:1px solid var(--line);border-radius:4px;color:inherit;text-decoration:none;font-weight:500}dialog.h .e{color:var(--red);font-weight:500}`;
document.head.append(css);
const dialog=html=>{const d=document.createElement('dialog');d.className='h';d.innerHTML=html;document.body.append(d);d.addEventListener('close',()=>d.remove());d.showModal();return d};

function byPaste(prompt,signal){return new Promise((res,rej)=>{
 const d=dialog(`<div class="g"><h2>Get the pain points from Claude</h2><ol>
 <li><div class="g"><div>Copy the transcript and instructions.</div><div><button class="go" id="hCopy">Copy for Claude</button></div></div></li>
 <li><div class="g"><div>Open a new Claude chat, paste, and send.</div><div><a class="b" href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude</a></div></div></li>
 <li><label for="hAns"><div>Copy Claude's whole answer and paste it here.</div><textarea id="hAns" rows="5"></textarea></label></li></ol>
 <div class="e" id="hErr" role="alert" hidden></div><div class="row"><button class="go" id="hOk">Show the plan</button><button id="hNo">Cancel</button></div></div>`);
 const $=i=>d.querySelector('#'+i);let done=false;const end=(f,v)=>{if(done)return;done=true;f(v);d.open&&d.close()};
 $('hCopy').onclick=async()=>{try{await navigator.clipboard.writeText(prompt);$('hCopy').textContent='Copied'}catch(e){$('hErr').textContent='Copying was blocked by the browser.';$('hErr').hidden=false}};
 const use=()=>{const v=parse($('hAns').value);if(v&&Array.isArray(v.pains))return end(res,v);$('hErr').textContent="That doesn't look like Claude's full answer. Copy all of it, from the first { to the last }.";$('hErr').hidden=false};
 $('hOk').onclick=use;$('hAns').onpaste=()=>setTimeout(()=>{const v=parse($('hAns').value);if(v&&Array.isArray(v.pains))end(res,v)},0);
 $('hNo').onclick=()=>d.close();d.addEventListener('close',()=>end(rej,{user:'The transcript is kept. Press "Analyze again" when you are ready.'}));
 signal?.addEventListener('abort',()=>end(rej,{code:'cancelled'}))})}

async function byKey(prompt,{signal,onText}={}){
 let r;try{r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',signal,headers:{'content-type':'application/json','x-api-key':getKey(),'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:MODEL,max_tokens:16000,stream:true,messages:[{role:'user',content:prompt}]})})}
 catch(e){throw signal?.aborted?{code:'cancelled'}:{user:'Could not reach Claude. Check your connection, then press "Analyze again".'}}
 if(!r.ok){let m='';try{m=(await r.json()).error.message}catch(e){}
  throw{user:r.status===401?'Claude did not accept your API key. Check it under "Claude connection".':r.status===429?'Your API key has reached its limit. Press "Analyze again" in a few minutes.':'Claude returned an error: '+(m||r.status)}}
 const rd=r.body.getReader(),dec=new TextDecoder();let buf='',text='';
 try{for(;;){const{done,value}=await rd.read();if(done)break;buf+=dec.decode(value,{stream:true});const L=buf.split('\n');buf=L.pop();
  for(const l of L){if(!l.startsWith('data:'))continue;let v;try{v=JSON.parse(l.slice(5))}catch(e){continue}
   if(v.type==='error')throw{code:'upstream_error'};const t=v.delta?.type==='text_delta'&&v.delta.text;if(t){text+=t;onText?.({text,delta:t})}}}}
 catch(e){throw signal?.aborted?{code:'cancelled'}:e.code?e:{code:'upstream_error'}}
 const v=parse(text);if(!v)throw{code:'invalid_json'};return v}

function settings(){
 const d=dialog(`<form class="g" method="dialog"><h2>Claude connection</h2>
 <p>Without a key, you copy the transcript into Claude and paste the answer back. That is free with your Claude account.</p>
 <p>With an Anthropic API key, the plan appears by itself. API use is billed separately from your Claude plan.</p>
 <label for="hKey"><div>Anthropic API key <span>(optional)</span></div><input id="hKey" type="password" autocomplete="off" placeholder="sk-ant-..."></label>
 <p class="mut" style="font-size:14px">The key is kept in this browser only and sent only to Anthropic. Don't save it on a shared computer.</p>
 <div class="row"><button class="go" id="hSave" type="button">Save</button><button id="hClear" type="button">Remove key</button><button>Close</button></div></form>`);
 const $=i=>d.querySelector('#'+i);$('hKey').value=getKey();$('hClear').hidden=!getKey();
 $('hSave').onclick=()=>{setKey($('hKey').value.trim());d.close()};$('hClear').onclick=()=>{setKey('');d.close()}}
const b=document.createElement('button');b.id='conn';b.textContent='Claude connection';b.onclick=settings;
const w=document.querySelector('header .w'),g=document.createElement('div');g.className='row';w.append(g);g.append(document.getElementById('saved'),b);

const id=p=>p.split('/').pop();
const caps={
 sample:{json:(p,o={})=>getKey()?byKey(p,o):byPaste(p,o.signal)},
 user:{id:async()=>'me'},
 db:{doc:p=>({set:v=>store('readwrite',s=>s.put(v,id(p))),delete:()=>store('readwrite',s=>s.delete(id(p)))}),
  collection:()=>({get:async()=>({docs:(await store('readonly',s=>s.getAll())).map(v=>({data:()=>v}))})})},
 downloads:{save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}}};
window.claude={use:async n=>caps[n]||null};
})();
