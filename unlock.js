(() => {
  'use strict';
  const sessionKey = 'winter-passage-unlock-v1';
  const fragment = location.hash.slice(1);
  const incoming = fragment.startsWith('key=') ? fragment.slice(4) : null;
  let key = incoming;
  if (incoming !== null) history.replaceState(null,'',location.pathname+location.search+'#home');
  try { key ??= sessionStorage.getItem(sessionKey); } catch { /* Storage is optional. */ }
  if (!key) return;

  const status = document.querySelector('#lock-status');
  const decode = value => Uint8Array.from(atob(value.replace(/-/g,'+').replace(/_/g,'/')),ch=>ch.charCodeAt(0));

  async function unlock() {
    if (!/^[A-Za-z0-9_-]{43}$/.test(key)) throw new Error('Invalid link');
    status.textContent='กำลังเปิดแพลน…';
    const res = await fetch('plan.enc',{cache:'no-cache'});
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    const bytes = new Uint8Array(await res.arrayBuffer());
    const cryptoKey = await crypto.subtle.importKey('raw',decode(key),{name:'AES-GCM'},false,['decrypt']);
    const plaintext = await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12),additionalData:new TextEncoder().encode('winter-passage:v1')},cryptoKey,bytes.slice(12));
    const {body,script} = JSON.parse(new TextDecoder().decode(plaintext));
    document.body.classList.remove('locked');
    document.body.innerHTML=body;
    const js = document.createElement('script');
    js.src=URL.createObjectURL(new Blob([script],{type:'text/javascript'}));
    js.addEventListener('load',()=>URL.revokeObjectURL(js.src),{once:true});
    document.head.append(js);
    try { sessionStorage.setItem(sessionKey,key); } catch { /* The link can be reopened. */ }
  }
  unlock().catch(()=>{ status.textContent='เปิดแพลนไม่ได้ ลองเปิดลิงก์ส่วนตัวเดิมอีกครั้ง'; });
})();
