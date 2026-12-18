/* ================= 逐步執行的畫面 =================
   JV.mount(容器, {src, key, lang:()=>'zh'|'en', hl, input, files})
   左邊：程式碼（亮起來的是剛執行的那一行），右邊：說明、類別（設計圖）、Stack、Heap（箭頭是參考）、輸出。
   同一個 key 的步數和改過的程式會記住，換語言重畫不會跑掉。 */
(function(){
'use strict';
const PAL=['#0d7680','#990f3d','#6a4fc2','#b25600','#2e7d32','#a3367a','#33689e','#7c6a00'];
const NEUTRAL='#6e5e58';
const UI={
zh:{reset:'重來',prev:'上一步',next:'下一步',play:'自動',pause:'暫停',end:'到最後',edit:'改改看',run:'▶ 執行',revert:'還原成原本的程式',cancel:'取消',
  stack:'Stack：方法與變數',heap:'Heap：物件',cls:'類別（設計圖）',out:'輸出',inp:'輸入（鍵盤打的）',noOut:'（還沒有輸出）',
  step:(k,n)=>`第 ${k} / ${n} 步`,len:'length',size:'size',gc:'沒有任何變數指向它了，Java 會自動回收',cerr:'編譯錯誤',line:n=>`第 ${n} 行`,
  ctor:'建構子',none:'（沒有變數）',empty:'（還沒有物件）',noField:'（沒有欄位）',inst:'物件',editHint:'直接改程式，按「執行」重新追蹤。改壞了可以按「還原」。',
  limit:'步數太多，只錄到這裡',fixIt:'把錯誤改掉，再按「執行」',reRun:'用新的輸入重新執行',inEdit:'改輸入',noIn:'（沒有輸入）',keys:'鍵盤 ← → 也可以前後一步',
  rest:'剩下的'},
en:{reset:'Restart',prev:'Back',next:'Next',play:'Play',pause:'Pause',end:'To end',edit:'Edit',run:'▶ Run',revert:'Restore the original',cancel:'Cancel',
  stack:'Stack: methods and variables',heap:'Heap: objects',cls:'Classes (blueprints)',out:'Output',inp:'Input (typed on the keyboard)',noOut:'(no output yet)',
  step:(k,n)=>`Step ${k} of ${n}`,len:'length',size:'size',gc:'Nothing refers to it any more, so Java will reclaim it',cerr:'Compile error',line:n=>`Line ${n}`,
  ctor:'constructor',none:'(no variables)',empty:'(no objects yet)',noField:'(no fields)',inst:'Objects',editHint:'Edit the program, then press Run to trace it again. Restore brings back the original.',
  limit:'Too many steps; recorded up to here',fixIt:'Fix the error, then press Run',reRun:'Run with this input',inEdit:'Edit input',noIn:'(no input)',keys:'The ← → keys also step back and forward',
  rest:'rest'}};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const STATE=new Map(),RUNS=new Map();
function runCached(src,input,files){const k=src+'\u0000'+(input||'');if(!RUNS.has(k)){if(RUNS.size>60)RUNS.clear();RUNS.set(k,window.JInterp.run(src,{input,files}))}return RUNS.get(k)}

/* 把上色過的 HTML 依行切開，跨行的 <span>（例如多行註解）在下一行重新打開 */
function splitLines(html){const lines=html.split('\n'),out=[];let open=[];
  for(const l of lines){const pre=open.join('');const tags=l.match(/<span[^>]*>|<\/span>/g)||[];
    for(const t of tags){if(t==='</span>')open.pop();else open.push(t)}
    out.push(pre+l+'</span>'.repeat(open.length))}
  return out}

function mount(el,o){
  const key=o.key||o.src;
  const st=STATE.get(key)||{k:0,src:o.src,input:o.input||'',editing:false};
  if(o.start)st.k=o.start;
  STATE.set(key,st);
  let timer=null;
  const L=()=>UI[o.lang&&o.lang()==='en'?'en':'zh'];
  const lg=()=>o.lang&&o.lang()==='en'?'en':'zh';
  const hl=o.hl||(s=>esc(s));
  el.classList.add('jv');
  el.innerHTML=`<div class="jv-bar"></div><div class="jv-body"><div class="jv-codebox"><div class="jv-code" tabindex="0"></div><textarea class="jv-ta" spellcheck="false" hidden></textarea></div>
    <div class="jv-side"><div class="jv-note" aria-live="polite"></div><div class="jv-mem"><svg class="jv-svg" aria-hidden="true"></svg><div class="jv-cls"></div><div class="jv-sh"><div class="jv-stack"></div><div class="jv-heap"></div></div></div>
    <div class="jv-io"><div class="jv-inbox" hidden><h5></h5><pre class="jv-inv"></pre><textarea class="jv-in" spellcheck="false" rows="3" hidden></textarea><button class="jv-rerun"></button></div><div class="jv-outbox"><h5></h5><pre class="jv-out"></pre></div></div></div></div>`;
  const $=s=>el.querySelector(s);
  const res=()=>runCached(st.src,st.input,o.files);
  // 額外說明：o.tips 以「行號」或「行號#第幾次停在這行」為鍵；改過程式就不顯示
  const tipFor=(R,k,z)=>{if(!o.tips||st.src!==o.src)return'';const ln=R.steps[k].line;let n=0;for(let j=0;j<=k;j++)if(R.steps[j].line===ln)n++;
    const x=o.tips[ln+'#'+n]||o.tips[ln];return x?`<div class="jv-tipx">${x[z]||x.zh}</div>`:''};
  const stop=()=>{if(timer){clearInterval(timer);timer=null}};
  const go=k=>{const R=res();const n=R.steps.length;st.k=Math.max(0,Math.min(n-1,k));render()};

  function bar(){const U=L(),R=res(),n=R.steps.length;
    if(st.editing)return`<button class="pri" data-a="run">${U.run}</button><button data-a="cancel">${U.cancel}</button><button data-a="revert"${st.src===o.src?' disabled':''}>${U.revert}</button><span class="jv-pos">${U.editHint}</span>`;
    if(R.cerr)return`<button class="pri" data-a="edit">${U.edit}</button>${st.src!==o.src?`<button data-a="revert">${U.revert}</button>`:''}<span class="jv-pos">${U.fixIt}</span>`;
    return`<button data-a="reset" title="${U.reset}">⏮ <span>${U.reset}</span></button><button data-a="prev"${st.k===0?' disabled':''}>◀ <span>${U.prev}</span></button><button class="pri" data-a="next"${st.k>=n-1?' disabled':''}><span>${U.next}</span> ▶</button><button data-a="play">${timer?'⏸ '+U.pause:'⏵ '+U.play}</button><button data-a="end"${st.k>=n-1?' disabled':''}>⏭ <span>${U.end}</span></button>
      <input type="range" class="jv-rng" min="0" max="${n-1}" value="${st.k}" aria-label="${U.step(st.k,n-1)}"><span class="jv-pos">${U.step(st.k,n-1)}</span><button data-a="edit" class="jv-edbtn">${U.edit}</button>`}

  function code(line,errLine){
    const ls=splitLines(hl(st.src));
    return ls.map((h,i)=>`<div class="jv-l${i+1===line?' on':''}${i+1===errLine?' bad':''}"><i>${i+1}</i><span>${h||' '}</span></div>`).join('')}

  function val(v,cls){if(v.r!=null)return`<span class="jv-ref" data-ref="${v.r}" style="--c:${cls(v.r)}"><b class="jv-dot"></b>#${v.r}</span>`;
    return`<span class="jv-p${v.u?' jv-u':''}${v.p==='null'?' jv-null':''}">${esc(v.p)}</span>`}
  const vk=v=>v.r!=null?'r'+v.r:'p'+v.p;

  function render(){
    const U=L(),R=res(),z=lg();
    stopIfEnd();
    $('.jv-bar').innerHTML=bar();
    const ta=$('.jv-ta'),cd=$('.jv-code');
    ta.hidden=!st.editing;cd.hidden=st.editing;
    el.classList.toggle('editing',st.editing);
    const hasIn=/System\s*\.\s*in\b/.test(st.src);
    $('.jv-inbox').hidden=!hasIn;
    $('.jv-inbox h5').textContent=U.inp;$('.jv-outbox h5').textContent=U.out;
    $('.jv-rerun').textContent=st.inEdit?U.reRun:U.inEdit;$('.jv-in').hidden=!st.inEdit;$('.jv-inv').hidden=!!st.inEdit;
    if(st.editing){$('.jv-note').innerHTML='';$('.jv-note').className='jv-note';$('.jv-cls').innerHTML='';$('.jv-stack').innerHTML='';$('.jv-heap').innerHTML='';$('.jv-out').textContent='';$('.jv-svg').innerHTML='';return}
    if(R.cerr){
      cd.innerHTML=code(-1,R.cerr.line);
      $('.jv-note').className='jv-note bad';
      $('.jv-note').innerHTML=`<b>${U.cerr}${R.cerr.line>0?'（'+U.line(R.cerr.line)+'）':''}</b>：${R.cerr.msg[z]}`;
      $('.jv-cls').innerHTML='';$('.jv-stack').innerHTML='';$('.jv-heap').innerHTML='';$('.jv-out').textContent='';$('.jv-svg').innerHTML='';
      scrollTo(R.cerr.line);return}
    const S=R.steps[st.k],P=st.k>0?R.steps[st.k-1]:null;
    cd.innerHTML=code(S.line);
    scrollTo(S.line);
    $('.jv-note').className='jv-note'+(S.err?' bad':'');
    $('.jv-note').innerHTML=S.note[z]+tipFor(R,st.k,z);
    // 顏色：同一個類別的物件和設計圖同色
    const cc=new Map();R.classes.forEach((c,i)=>cc.set(c.name,PAL[i%PAL.length]));
    const byId=new Map(S.heap.map(h=>[h.id,h]));
    const col=id=>{const h=byId.get(id);if(!h)return NEUTRAL;if(h.k==='obj'){if(!cc.has(h.type))cc.set(h.type,PAL[cc.size%PAL.length]);return cc.get(h.type)}return NEUTRAL};
    // 上一步的值，用來標出這一步改變的地方
    const prev=new Map();
    if(P){P.frames.forEach((f,i)=>f.vars.forEach(v=>prev.set(`f${i}|${v.n}`,vk(v.v))));
      P.heap.forEach(h=>{(h.f||[]).forEach(f=>prev.set(`h${h.id}|${f.cls}.${f.n}`,vk(f.v)));(h.a||[]).forEach((a,i)=>prev.set(`h${h.id}|${i}`,vk(a)))});
      P.statics.forEach(s=>s.f.forEach(f=>prev.set(`s${s.cls}|${f.n}`,vk(f.v))))}
    const chg=(k,v)=>P&&prev.get(k)!==vk(v)?' chg':'';
    // 類別（設計圖）
    const stat=new Map(S.statics.map(s=>[s.cls,s.f]));
    $('.jv-cls').innerHTML=R.classes.length?`<h5>${U.cls}</h5><div class="jv-ks">${R.classes.map(c=>{
      const ids=S.heap.filter(h=>h.k==='obj'&&h.type===c.name&&h.reach).map(h=>'#'+h.id);
      const sv=stat.get(c.name)||[];
      return`<div class="jv-k" style="--c:${cc.get(c.name)}"><div class="jv-kh">${c.iface?'<small>«interface»</small>':c.abstract?'<small>«abstract»</small>':''}<b${c.abstract?' class="it"':''}>${c.name}</b>${c.sup?`<small>extends ${c.sup}</small>`:''}${c.ifs.length?`<small>implements ${c.ifs.join(', ')}</small>`:''}</div>
        ${c.fields.length?`<div class="jv-kp">${c.fields.map(f=>{const s=f.static&&sv.find(x=>x.n===f.n);return`<div class="${f.static?'us':''}${s?chg(`s${c.name}|${f.n}`,s.v):''}">${f.priv?'−':f.prot?'#':'+'} ${f.n} : ${esc(f.type)}${s?` = ${s.v.r!=null?'#'+s.v.r:esc(s.v.p)}`:''}</div>`}).join('')}</div>`:''}
        ${c.ctors.length+c.methods.length?`<div class="jv-kp">${[...c.ctors.map(m=>`<div>${m.priv?'−':m.prot?'#':'+'} ${esc(m.sig)}</div>`),...c.methods.map(m=>`<div class="${m.static?'us':''}${m.abstract?' it':''}">${m.priv?'−':m.prot?'#':'+'} ${esc(m.sig)}</div>`)].join('')}</div>`:''}
        ${c.iface||c.abstract?'':`<div class="jv-ki">${U.inst}：${ids.length?ids.join(' '):'—'}</div>`}</div>`}).join('')}</div>`:'';
    // Stack
    $('.jv-stack').innerHTML=`<h5>${U.stack}</h5>`+(S.frames.length?S.frames.map((f,i)=>`<div class="jv-fr${i===S.frames.length-1?' cur':''}"><div class="jv-fh"><b>${esc(f.label)}</b><small>${f.tag==='ctor'?U.ctor:esc(f.tag)}</small></div>${f.vars.length?f.vars.map(v=>`<div class="jv-var${chg(`f${i}|${v.n}`,v.v)}"><span class="jv-n">${esc(v.n)}<small>${esc(v.type)}</small></span>${val(v.v,col)}</div>`).join(''):`<div class="jv-e">${U.none}</div>`}</div>`).join(''):`<div class="jv-e">${U.none}</div>`);
    // Heap：二維陣列若每一列只被它自己指到，就畫成表格
    const inc=new Map();const bump=id=>inc.set(id,(inc.get(id)||0)+1);
    S.frames.forEach(f=>f.vars.forEach(v=>{if(v.v.r!=null)bump(v.v.r)}));S.statics.forEach(s=>s.f.forEach(f=>{if(f.v.r!=null)bump(f.v.r)}));
    S.heap.forEach(h=>{(h.f||[]).forEach(f=>{if(f.v.r!=null)bump(f.v.r)});(h.a||[]).forEach(a=>{if(a.r!=null)bump(a.r)})});
    const inner=new Set();
    S.heap.forEach(h=>{if(h.k==='arr'&&/\[\]\[\]$/.test(h.type)&&h.a.length&&h.a.every(a=>a.r!=null&&byId.get(a.r)&&byId.get(a.r).k==='arr'&&inc.get(a.r)===1)){h.grid=true;h.a.forEach(a=>inner.add(a.r))}});
    const cells=(h,owner)=>`<div class="jv-cells">${h.a.map((a,i)=>`<div class="jv-c${chg(`h${h.id}|${i}`,a)}">${val(a,col)}<i>${i}</i></div>`).join('')||`<div class="jv-e">{ }</div>`}</div>`;
    const objHTML=h=>{
      const c=h.k==='obj'?col(h.id):NEUTRAL;
      const head=h.k==='obj'?`<b>${esc(h.type)}</b><span>#${h.id}</span>`:`<b>${esc(h.type)}</b><span>#${h.id} · ${h.k==='list'?U.size:U.len} ${h.a.length}</span>`;
      let body;
      if(h.k==='obj')body=h.f.length?h.f.map(f=>`<div class="jv-var${chg(`h${h.id}|${f.cls}.${f.n}`,f.v)}"><span class="jv-n">${esc(h.type==='Scanner'&&f.n==='rest'?U.rest:f.n)}<small>${esc(f.type)}</small></span>${val(f.v,col)}</div>`).join(''):`<div class="jv-e">${U.noField}</div>`;
      else if(h.grid)body=`<div class="jv-grid">${h.a.map((a,r)=>{const row=byId.get(a.r);return`<div class="jv-row"><em>${r}</em>${row.a.map((x,cI)=>`<div class="jv-c${chg(`h${row.id}|${cI}`,x)}">${val(x,col)}${r===0?`<i>${cI}</i>`:''}</div>`).join('')}</div>`}).join('')}</div>`;
      else body=cells(h);
      return`<div class="jv-o${h.reach?'':' gc'}${h.k!=='obj'?' jv-arr':''}" data-obj="${h.id}" style="--c:${c}"><div class="jv-oh">${head}</div>${body}${h.reach?'':`<div class="jv-gcn">${U.gc}</div>`}</div>`};
    const shown=S.heap.filter(h=>!inner.has(h.id));
    $('.jv-heap').innerHTML=`<h5>${U.heap}</h5>`+(shown.length?shown.map(objHTML).join(''):`<div class="jv-e">${U.empty}</div>`);
    // 輸出與輸入
    $('.jv-out').textContent=S.out||U.noOut;$('.jv-out').classList.toggle('none',!S.out);
    if(hasIn){const used=S.inPos||0,t=st.input;
      $('.jv-inv').innerHTML=t?`<span class="used">${esc(t.slice(0,used))}</span>${esc(t.slice(used))}`:`<span class="used">${U.noIn}</span>`}
    $('.jv-rng')&&$('.jv-rng').addEventListener('input',e=>{stop();go(+e.target.value)});
    requestAnimationFrame(arrows);
  }
  function stopIfEnd(){const R=res();if(timer&&st.k>=R.steps.length-1)stop()}
  function scrollTo(line){const cd=$('.jv-code');const l=cd.querySelector(`.jv-l:nth-child(${line})`);if(!l||line<1)return;
    const top=l.offsetTop,h=cd.clientHeight;if(top<cd.scrollTop+20||top>cd.scrollTop+h-40)cd.scrollTop=Math.max(0,top-h/3)}

  /* 箭頭：從變數的小圓點畫到物件 */
  function arrows(){
    const mem=$('.jv-mem'),svg=$('.jv-svg');if(!mem||!svg)return;
    const mr=mem.getBoundingClientRect();const W=mem.scrollWidth,H=mem.scrollHeight;
    svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
    const used=new Map();let d='';
    mem.querySelectorAll('.jv-ref[data-ref]').forEach(r=>{
      const t=mem.querySelector(`[data-obj="${r.dataset.ref}"]`);if(!t)return;
      if(r.closest('[data-obj]')===t)return;
      const dot=r.querySelector('.jv-dot').getBoundingClientRect(),tr=t.getBoundingClientRect();
      if(!dot.width)return;
      const x1=dot.left+dot.width/2-mr.left,y1=dot.top+dot.height/2-mr.top;
      const c=getComputedStyle(r).getPropertyValue('--c').trim()||NEUTRAL;
      if(!used.has(c))used.set(c,'jvm'+used.size+Math.random().toString(36).slice(2,6));
      const tl=tr.left-mr.left,tt=tr.top-mr.top,trr=tr.right-mr.left;
      const fromHeap=!!r.closest('.jv-heap');
      let p;
      if(!fromHeap&&tl>x1+12){const x2=tl-1,y2=Math.min(Math.max(y1,tt+12),tt+26),dx=Math.max(20,(x2-x1)/2);p=`M${x1},${y1} C${x1+dx},${y1} ${x2-dx},${y2} ${x2},${y2}`}
      else if(!fromHeap&&tt>y1+10){const x2=Math.min(Math.max(x1,tl+24),trr-24),y2=tt-1;p=`M${x1},${y1} C${x1+30},${y1+10} ${x2},${y2-30} ${x2},${y2}`}
      else{const x2=trr+1,y2=tt+14,bx=Math.min(W-4,Math.max(x1,x2)+34);p=`M${x1},${y1} C${bx},${y1} ${bx},${y2} ${x2},${y2}`}
      d+=`<path d="${p}" stroke="${c}" marker-end="url(#${used.get(c)})"/>`});
    svg.innerHTML=`<defs>${[...used].map(([c,id])=>`<marker id="${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`).join('')}</defs>${d}`}

  el.addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;const a=b.dataset.a;const R=res();
    if(a!=='play')stop();
    if(a==='next')go(st.k+1);else if(a==='prev')go(st.k-1);else if(a==='reset')go(0);else if(a==='end')go(R.steps.length-1);
    else if(a==='play'){if(timer){stop();render()}else{if(st.k>=R.steps.length-1)st.k=0;timer=setInterval(()=>{const n=res().steps.length;if(st.k>=n-1){stop();render();return}go(st.k+1)},900);render()}}
    else if(a==='edit'){st.editing=true;$('.jv-ta').value=st.src;render();$('.jv-ta').focus()}
    else if(a==='cancel'){st.editing=false;render()}
    else if(a==='run'){st.src=$('.jv-ta').value;st.k=0;st.editing=false;render()}
    else if(a==='revert'){st.src=o.src;st.k=0;st.editing=false;render()}});
  $('.jv-rerun').addEventListener('click',()=>{stop();if(st.inEdit){st.input=$('.jv-in').value;st.inEdit=false;st.k=0}else{st.inEdit=true;$('.jv-in').value=st.input}render();if(st.inEdit)$('.jv-in').focus()});
  el.addEventListener('keydown',e=>{if(e.target.closest('textarea,input'))return;
    if(e.key==='ArrowRight'){e.preventDefault();stop();go(st.k+1)}else if(e.key==='ArrowLeft'){e.preventDefault();stop();go(st.k-1)}});
  $('.jv-ta').addEventListener('keydown',e=>{if(e.key==='Tab'){e.preventDefault();const t=e.target,s=t.selectionStart;t.setRangeText('    ',s,t.selectionEnd,'end')}});
  if(window.ResizeObserver)new ResizeObserver(()=>requestAnimationFrame(arrows)).observe($('.jv-mem'));
  render();
  return{render,stop}
}
function check(src,opts){const r=window.JInterp.run(src,opts||{});return!r.cerr}
window.JV={mount,check,run:runCached};
})();
