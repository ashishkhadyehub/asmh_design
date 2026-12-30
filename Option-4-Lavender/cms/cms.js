const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
function toast(s){const t=$('#toast');t.textContent=s;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,2600)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-soon]');if(b){e.preventDefault();toast('This screen will be part of the full admin panel.')}
 const y=e.target.closest('[data-say]');if(y)toast(y.dataset.say);
 if(e.target.closest('#sm'))$('#sb').classList.toggle('op');else if(!e.target.closest('#sb'))$('#sb').classList.remove('op')});
$('#sv')?.addEventListener('click',()=>toast('Design sample: nothing was saved.'));
$('#pv')?.addEventListener('click',()=>location.href='../event.html');
$('#gm')?.addEventListener('change',e=>$$('#gx input').forEach(i=>i.disabled=!e.target.checked));
const ed=$('#ed');if(ed){document.execCommand('defaultParagraphSeparator',false,'p');
 $('.rt-b').addEventListener('mousedown',e=>e.preventDefault());
 $('.rt-b').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=b.dataset.c;if(!ed.contains(getSelection().anchorNode))ed.focus();const now=document.queryCommandValue('formatBlock');
  if(c==='h2')document.execCommand('formatBlock',false,now==='h2'?'p':'h2');else if(c==='quote')document.execCommand('formatBlock',false,now==='blockquote'?'p':'blockquote');
  else if(c==='link'){if(getSelection().isCollapsed)toast('Select some text first.');else document.execCommand('createLink',false,'https://')}else document.execCommand(c)});
 const G=$('#ph'),add=$('.adp'),n=()=>$('#pc').textContent='('+$$('figure',G).length+')';n();let d;
 G.addEventListener('click',e=>{const b=e.target.closest('figure button');if(b){b.parentElement.remove();n()}});
 G.addEventListener('dragstart',e=>{d=e.target.closest('figure');d?.classList.add('mv')});G.addEventListener('dragend',()=>d?.classList.remove('mv'));
 G.addEventListener('dragover',e=>{e.preventDefault();const o=e.target.closest('figure');if(!d||!o||o===d)return;const a=[...G.children];a.indexOf(d)<a.indexOf(o)?o.after(d):o.before(d)});G.addEventListener('drop',e=>e.preventDefault());
 $('#up').addEventListener('change',e=>{for(const f of e.target.files){if(!f.type.startsWith('image/'))continue;const g=$('figure',G)?.cloneNode(true)||document.createElement('figure');g.className='';g.draggable=true;let i=$('img',g);if(!i){i=document.createElement('img');g.append(i)}i.src=URL.createObjectURL(f);add.before(g)}n();e.target.value=''})}

/* enquiries */
if($('#det')){const L=$$('.eqr'),f=()=>{let k=0;L.forEach(b=>{const ok=(!$('#ec').value||b.dataset.c===$('#ec').value)&&(!$('#es').value||b.dataset.s===$('#es').value);b.hidden=!ok;k+=ok});$('#eno').hidden=k>0};$('#ec').onchange=$('#es').onchange=f;
 L.forEach(b=>b.onclick=()=>{L.forEach(x=>x.setAttribute('aria-pressed',x===b));$('.emp')?.remove();$('#det>div').hidden=false;$('#dn').textContent=$('b',b).textContent;$('#dt').textContent=b.dataset.t;$('#dc').textContent=b.dataset.c;$('#dw').textContent=b.dataset.w;$('#dm').textContent=b.dataset.m;$('.nt textarea').value='';b.dataset.s='Seen';const s=$('.sts',b);s.textContent='Seen';s.classList.remove('nw');if(innerWidth<901)$('#det').scrollIntoView({block:'start'})})}
if($('#dq')){const f=()=>$$('.drow').forEach(r=>r.hidden=!(r.textContent.toLowerCase().includes($('#dq').value.trim().toLowerCase())&&(!$('#dcn').value||r.dataset.c===$('#dcn').value)));$('#dq').oninput=$('#dcn').onchange=f}
document.addEventListener('change',e=>{const s=e.target.closest('.drow .sw');if(s)$('span',s).textContent=e.target.checked?'Showing':'Hidden'});
if($('#n1')){$('#n1').oninput=e=>$('#p1').textContent=e.target.value||'Dr. Full Name';$('#n2').onchange=e=>$('#p2').textContent=e.target.value;$('#n3').onchange=e=>$('#p3').textContent=e.target.value;$('#n2').value='Cardiology';
 $('#dph').onchange=e=>{const f=e.target.files[0];if(!f||!f.type.startsWith('image/'))return;const i=document.createElement('img');i.alt='';i.src=URL.createObjectURL(f);$('#pim').replaceChildren(i);$('#phl span').textContent='Change photo'}}
if($('#tf')){$$('#tf .seg2 button').forEach(b=>b.onclick=()=>{$$('#tf .seg2 button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#tt').hidden=b.dataset.v!=='t';$('#tv').hidden=b.dataset.v!=='v'});$('#tf').onsubmit=e=>{e.preventDefault();toast('Design sample: nothing was saved.')}}
$$('[data-hl]').forEach(b=>b.onclick=()=>{$$('[data-hl]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-lang]').forEach(x=>x.hidden=x.dataset.lang!==b.dataset.hl)});
