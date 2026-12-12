(function(){
const D=window.DECK_DATA, $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const params=new URLSearchParams(location.search), PRINT=params.get('print')==='1';
const stage=$('#stage'), slides=$$('#stage > .slide'), N=slides.length;
let cur=0;
const pad=n=>String(n).padStart(2,'0');
function h(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}

/* ---------- scale ---------- */
function fit(){if(PRINT)return;const s=Math.min(innerWidth/1600,innerHeight/900);stage.style.transform=`scale(${s})`}
addEventListener('resize',fit);fit();

/* ---------- navigation ---------- */
function go(i,instant){
  i=Math.max(0,Math.min(N-1,i));
  slides.forEach((s,k)=>{s.classList.toggle('active',k===i);s.classList.toggle('past',k<i);s.setAttribute('aria-hidden',k!==i)});
  cur=i;$('#count').textContent=`${pad(i+1)} / ${pad(N)}`;
  $('#progress').style.width=((i+1)/N*100)+'%';
  if(history.replaceState)history.replaceState(null,'',location.pathname+location.search+'#'+(i+1));
  $$('.ov').forEach((o,k)=>o.classList.toggle('cur',k===i));
  if(slides[i].classList.contains('s-lim'))countUp();onEnter(slides[i]);updChap(i);
}
const next=()=>go(cur+1),prev=()=>go(cur-1);
const isField=t=>t&&(t.closest('input,textarea,select,[contenteditable]'));
addEventListener('keydown',e=>{
  if(isField(e.target))return;
  const ov=$('#overview').classList.contains('open');
  if(e.key==='Escape'){toggleOv(false);return}
  if(e.key==='g'||e.key==='G'){toggleOv();return}
  if(ov)return;
  if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();next()}
  else if(e.key===' '){ if(e.target.closest&&e.target.closest('button'))return; e.preventDefault();e.shiftKey?prev():next()}
  else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();prev()}
  else if(e.key==='Home'){go(0)}else if(e.key==='End'){go(N-1)}
});
// buttons should not keep focus (Space would re-click); blur after mouse click
document.addEventListener('mouseup',e=>{const b=e.target.closest('button');if(b)setTimeout(()=>b.blur(),0)});
let tx=null,ty=null;
stage.addEventListener('touchstart',e=>{if(e.target.closest('button,a,.out,.screen')){tx=null;return}tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
stage.addEventListener('touchend',e=>{if(tx==null)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))dx<0?next():prev();tx=null});
$('#hudNext').onclick=next;$('#hudPrev').onclick=prev;$('#hudGrid').onclick=()=>toggleOv();

/* ---------- overview ---------- */
function buildOv(){
  const g=$('#ovgrid');
  let lastCh='';
  slides.forEach((s,k)=>{
    if(s.dataset.ch!==lastCh){lastCh=s.dataset.ch;g.appendChild(h('div','chap',lastCh))}
    const b=h('button','ov');const f=h('div','frame');const c=s.cloneNode(true);
    c.classList.add('active');c.classList.remove('past');$$('[id]',c).forEach(x=>x.removeAttribute('id'));c.removeAttribute('id');
    f.appendChild(c);b.appendChild(f);b.appendChild(h('div','cap',`<span>${pad(k+1)}</span>${s.dataset.title||''}`));
    b.onclick=()=>{go(k);toggleOv(false)};g.appendChild(b);
  });
}
function sizeOv(){$$('.ov .frame').forEach(f=>f.style.setProperty('--s',f.clientWidth/1600))}
function toggleOv(force){const o=$('#overview');const open=force===undefined?!o.classList.contains('open'):force;
  if(open&&!$('#ovgrid').children.length){buildOv()}
  o.classList.toggle('open',open);if(open){sizeOv();$$('.ov').forEach((x,k)=>x.classList.toggle('cur',k===cur))}}
addEventListener('resize',()=>{if($('#overview').classList.contains('open'))sizeOv()});

/* ---------- M4a timeline ---------- */
(function(){
  const tr=$('#tlTrack');
  D.periods.forEach((p,i)=>{const b=h('button','seg',`<div class="n">${p.n}</div><div class="t">${p.t}</div><div class="m">50분</div>`);b.onclick=()=>sel(i);tr.appendChild(b)});
  function sel(i){const p=D.periods[i];$$('.seg',tr).forEach((b,k)=>b.classList.toggle('on',k===i));
    $('#tlGoal').textContent=p.goal;$('#tlOut').innerHTML=`가져갈 산출물 &nbsp;<b>${p.out}</b>`;
    $('#tlStack').innerHTML=p.steps.map(s=>`<div class="${s[2]?'main':''}" style="flex:${s[1]}">${s[1]}분</div>`).join('');
    $('#tlSteps').innerHTML=p.steps.map(s=>`<div class="st"><b style="${s[2]?'color:var(--acc)':''}">${s[1]}분</b><span>${s[0]}</span></div>`).join('');
    $('#tlTake').innerHTML=`${p.n}는 ${p.take}`;}
  sel(0);window.__tl=sel;
})();

/* ---------- M1 prompt builder ---------- */
(function(){
  const tags=['역할','맥락','과제','조건','검증'];let on=[1,1,1,1,1],preset=0,hl=-1;
  const P=$('#pbPresets'),E=$('#pbEls');
  D.presets.forEach((p,i)=>{const b=h('button','chip',p.k);b.onclick=()=>{preset=i;render()};P.appendChild(b)});
  D.els.forEach((el,i)=>{const b=h('button','el on',`<span class="i">${pad(i+1)}</span><span class="n">${el[0]}</span><span class="h">${el[1]}</span>`);
    b.onclick=()=>{on[i]=on[i]?0:1;hl=on[i]?i:-1;render()};b.onmouseenter=()=>{hl=i;paint()};b.onmouseleave=()=>{hl=-1;paint()};E.appendChild(b)});
  const lines=()=>{const p=D.presets[preset];return p.lines||D.baseLines(p.doc)};
  const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  function text(){const L=lines();return L.map((l,i)=>on[i]?`[${tags[i]}] ${l}`:null).filter(Boolean).join('\n')}
  function paint(){$$('.ln',$('#pbOut')).forEach(x=>x.classList.toggle('hl',+x.dataset.i===hl))}
  function render(){
    $$('.chip',P).forEach((b,k)=>b.classList.toggle('on',k===preset));
    $$('.el',E).forEach((b,k)=>b.classList.toggle('on',!!on[k]));
    const L=lines();const cnt=on.reduce((a,b)=>a+b,0);
    $('#pbOut').innerHTML=cnt?L.map((l,i)=>on[i]?`<span class="ln" data-i="${i}"><b>[${tags[i]}]</b> ${esc(l).replace(/\{[^}]+\}/g,m=>`<span class="ph">${m}</span>`)}</span>`:'').join(''):'<span class="empty">요소를 하나 이상 넣어 주세요.</span>';
    $('#pbMeter').innerHTML=[0,1,2,3,4].map(i=>`<i class="${on[i]?'on':''}"></i>`).join('')+`<span style="margin-left:8px">${cnt} / 5 요소</span>`;
    const p=D.presets[preset];$('#pbNote').textContent=p.note?p.note+' · { } 빈칸만 바꿔 다시 씁니다':'나만의 템플릿 기본형 · { } 빈칸만 바꿔 다시 씁니다';
    const c=$('#pbCopy');c.classList.remove('done');c.textContent='프롬프트 복사';paint();
  }
  $('#pbCopy').onclick=()=>{const t=text(),c=$('#pbCopy');
    const ok=()=>{c.classList.add('done');c.textContent='복사됨';setTimeout(()=>{c.classList.remove('done');c.textContent='프롬프트 복사'},1800)};
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(ok,fallback)}else fallback();
    function fallback(){const ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove();ok()}};
  render();window.__pb={set:(p,o,h2)=>{preset=p;on=o;render();hl=h2;paint()}};
})();

/* ---------- M2 grounding simulator ---------- */
(function(){
  const Q=$('#gsQs'),Dd=$('#gsDocs');
  D.docs.forEach(d=>{const e=h('div','doc');e.dataset.id=d.id;e.innerHTML=`<h4><span class="cite">${d.id}</span>${d.name}<span class="src">${d.src}</span></h4>`+d.ps.map((p,i)=>`<p data-i="${i}">${p}</p>`).join('');Dd.appendChild(e)});
  D.qs.forEach((q,i)=>{const b=h('button','q',`<span class="qn">질문 ${pad(i+1)}</span>${q.q}`);b.onclick=()=>sel(i);Q.appendChild(b)});
  function mark(cs){$$('.doc',Dd).forEach(d=>{const id=+d.dataset.id;const hit=cs.filter(c=>c[0]===id);d.classList.toggle('on',hit.length>0);d.classList.toggle('dim',cs.length>0&&!hit.length);
      $$('p',d).forEach(p=>p.classList.toggle('hl',hit.some(c=>c[1]===+p.dataset.i)))})}
  function sel(i){const q=D.qs[i];$$('.q',Q).forEach((b,k)=>b.classList.toggle('on',k===i));
    const ids=[...new Set(q.c.map(c=>c[0]))];
    const A=$('#gsAns');A.classList.toggle('none',!!q.none);
    A.innerHTML=`<div class="who">${q.none?'노트북 답변 · 근거 없음':'노트북 답변 · 올린 자료 기준'}</div><p>${q.a}${ids.map(id=>`<span class="cite" data-id="${id}">${id}</span>`).join('')}</p>`;
    $$('.cite',A).forEach(c=>c.onclick=()=>mark(q.c.filter(x=>x[0]===+c.dataset.id)));
    mark(q.c);if(q.none)$$('.doc',Dd).forEach(d=>d.classList.add('dim'));}
  sel(0);window.__gs=sel;
})();

/* ---------- limits ---------- */
let plan='free';
function countUp(){const s=$('.s-lim');s.classList.toggle('pro',plan==='pro');
  $$('.k .v b',s).forEach(b=>{const to=+b.dataset[plan];if(PRINT||matchMedia('(prefers-reduced-motion: reduce)').matches){b.textContent=to;return}
    const from=+b.textContent||0,t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/700),e=1-Math.pow(1-k,3);b.textContent=Math.round(from+(to-from)*e);if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)})}
(function(){const K=$('#limK');D.limits.forEach(l=>{K.appendChild(h('div','k',`<div class="v num"><b data-free="${l[1]}" data-pro="${l[2]}">${l[1]}</b><small>${l[3].split(' / ')[0]}</small></div><div class="l">${l[0]}${l[3].includes('/')?' · '+l[3].split(' / ')[1]:''}</div>`))});
  $$('.s-lim .sw button').forEach(b=>b.onclick=()=>{plan=b.dataset.plan;$$('.s-lim .sw button').forEach(x=>x.classList.toggle('on',x===b));countUp()});
  window.__lim=p=>{plan=p;$$('.s-lim .sw button').forEach(x=>x.classList.toggle('on',x.dataset.plan===p));const s=$('.s-lim');s.classList.toggle('pro',p==='pro');$$('.k .v b',s).forEach(b=>b.textContent=b.dataset[p])};
})();

/* ---------- M3a tools filter ---------- */
(function(){const C=$('#tlCards');
  D.tools.forEach(t=>{const e=h('div','card'+(t.main?' main':''));
    e.innerHTML=`<div class="flags"><span class="${t.f.free?'y':''}">무료</span><span class="${t.f.web?'y':''}">웹</span><span class="${t.f.pc?'y':''}">PC</span></div><div class="mk">${t.mk}</div><h4>${t.n}</h4><dl><dt>한국 이용</dt><dd>${t.kr}</dd><dt>요금</dt><dd>${t.fee}</dd><dt>쓰는 곳</dt><dd>${t.where}</dd></dl><div class="role"><span>연수에서의 역할</span><span class="tag">${t.role}</span></div>`;C.appendChild(e)});
  const act=new Set();
  function apply(){const cards=$$('.card',C);let n=0;D.tools.forEach((t,i)=>{const ok=[...act].every(f=>t.f[f]);cards[i].classList.toggle('off',!ok);if(ok)n++});
    $$('#tlF .chip').forEach(b=>b.classList.toggle('on',b.dataset.f==='all'?act.size===0:act.has(b.dataset.f)));
    $$('#tlF .chip').forEach(b=>b.classList.toggle('acc',b.dataset.f!=='all'));
    $('#tlFn').textContent=act.size?`조건에 맞는 도구 ${n}개`:'다섯 도구 전체';}
  $$('#tlF .chip').forEach(b=>b.onclick=()=>{const f=b.dataset.f;if(f==='all')act.clear();else act.has(f)?act.delete(f):act.add(f);apply()});
  apply();window.__tools=fs=>{act.clear();fs.forEach(f=>act.add(f));apply()};
})();

/* ---------- M3b safe sequence ---------- */
(function(){
  const S=[
   {t:"권한 연결",d:"처음 한 번. 설정의 커넥터에서 구글 드라이브와 캘린더를 연결합니다.",nodes:['ndD','ndC'],lines:[]},
   {t:"지시 입력",d:"1교시 템플릿 틀로 지시문을 씁니다. \"표 먼저, 등록은 나중\" 조건을 넣습니다.",nodes:['ndT','ndA'],lines:['lnTA']},
   {t:"읽기와 보고",d:"에이전트가 폴더의 글을 읽기 전용으로 읽고, 일정 후보를 표로 보여 줍니다.",nodes:['ndA','ndD'],lines:['lnAD','lnAT']},
   {t:"대조와 승인",d:"표의 날짜와 근거 문장을 원문과 대조합니다. 틀린 행은 수정을 지시합니다.",nodes:['ndT'],lines:['lnAT']},
   {t:"등록",d:"승인한 행만 캘린더에 등록하게 합니다.",nodes:['ndA','ndC'],lines:['lnAC'],hot:'ndC'},
   {t:"확인",d:"캘린더를 열어 건수와 날짜를 직접 확인합니다.",nodes:['ndT','ndC'],lines:[]}
  ];
  let k=0;const St=$('#seqSteps');
  S.forEach((s,i)=>{const b=h('button','',`<span>STEP ${pad(i+1)}</span>${s.t}`);b.onclick=()=>set(i);St.appendChild(b)});
  const sk=w=>`<span class="sk" style="width:${w}%"></span>`;
  const rows=(mode)=>{const st=[['ok','일치'],['ok','일치'],['chk','확인 필요'],['ok','일치']];
    return `<table><tr><th>#</th><th>일정 이름</th><th>날짜</th><th>근거 문장</th><th>문서 이름</th><th>상태</th></tr>`+
     st.map((s,i)=>{let cls=s[0],lab=s[1];if(mode==='raw'){cls='';lab='보고됨'}
       if(mode==='reg'){if(i===2){cls='chk';lab='보류'}else{cls='reg';lab='등록'}}
       return `<tr class="${mode==='reg'&&i===2?'skip':''}"><td class="no">${i+1}</td><td>${sk(70)}</td><td>${sk(60)}</td><td>${sk(90)}</td><td>${sk(55)}</td><td class="st"><span class="pill ${cls}">${lab}</span></td></tr>`}).join('')+`</table>`};
  const cal=()=>`<div class="cal">${Array.from({length:21},(_,i)=>`<div class="${[3,9,16].includes(i)?'ev':''}">${i+1}</div>`).join('')}</div>`;
  const body=[
   ()=>`<div class="perm"><div><b>구글 드라이브</b><span>연수용 폴더</span><div class="sw"><i class="y">읽기</i><i>쓰기</i></div></div><div><b>구글 캘린더</b><span>내 캘린더</span><div class="sw"><i class="y">읽기</i><i class="y">쓰기</i></div></div></div><div class="say">비밀번호를 나눠 주지 않습니다. 연수가 끝나면 연결을 해제합니다.</div>`,
   ()=>`<div class="say" style="margin-top:0">[조건] 먼저 표로만 보여 줘: 일정 이름, 날짜, 시간, 담당자, 근거 문장, 문서 이름.<br><b>내가 "등록"이라고 말하기 전에는 캘린더에 아무것도 쓰지 마.</b></div><div class="say">[검증] 날짜가 글에 분명히 적혀 있지 않으면 추측하지 말고 "확인 필요"로 표시해 줘.</div>`,
   ()=>rows('raw'),
   ()=>rows('check')+`<div class="gate"><span class="pill chk">확인 필요</span> 3번은 날짜가 글에 분명하지 않아 보류합니다.</div>`,
   ()=>rows('reg')+`<div class="say">"1, 2, 4번만 {캘린더 이름} 캘린더에 등록해 줘. 설명란에 문서 이름을 적어 줘."</div>`,
   ()=>cal()+`<div class="gate" style="margin-top:14px"><span class="pill reg">3건</span> 승인한 행 수와 캘린더 일정 수가 같은지, 날짜가 맞는지 직접 확인합니다.</div>`
  ];
  function set(i){k=Math.max(0,Math.min(S.length-1,i));const s=S[k];
    $$('button',St).forEach((b,j)=>{b.classList.toggle('on',j===k);b.classList.toggle('done',j<k)});
    $('#seqScreen').innerHTML=`<h5>${pad(k+1)} · ${s.t}</h5><div class="d">${s.d}</div>`+body[k]();
    ['ndT','ndA','ndD','ndC'].forEach(n=>{const g=document.getElementById(n);g.classList.toggle('on',s.nodes.includes(n));g.classList.toggle('hot',s.hot===n||(k===5&&n==='ndC'))});
    ['lnTA','lnAD','lnAC','lnAT'].forEach(l=>{const p=document.getElementById(l);p.classList.toggle('on',s.lines.includes(l));});
    $('#seqLock').style.opacity=k>=4?0:1;
    $('#seqPrev').disabled=k===0;$('#seqNext').textContent=k===3?'"등록" 승인하기':(k===S.length-1?'처음으로':'다음 단계');
    $('#seqNext').classList.toggle('acc',k===3);
    $('#seqHint').textContent=k<4?'캘린더 쓰기 잠김 · 승인 전':'승인됨 · 승인한 행만 쓰기';}
  $('#seqNext').onclick=()=>set(k===S.length-1?0:k+1);$('#seqPrev').onclick=()=>set(k-1);
  set(0);window.__seq=set;
})();

/* ---------- M4b notebook vs agent ---------- */
(function(){const C=$('#vsCrit');
  D.crit.forEach((c,i)=>{const b=h('button','chip',c[0]);b.onclick=()=>sel(i);C.appendChild(b)});
  function sel(i){$$('.chip',C).forEach((b,k)=>b.classList.toggle('on',k===i));const c=D.crit[i];
    [['#vsNb',c[1]],['#vsAg',c[2]]].forEach(([s,v])=>{const e=$(s);e.style.opacity=0;setTimeout(()=>{e.textContent=v;e.style.opacity=1},PRINT?0:160)});
    if(PRINT){$('#vsNb').textContent=c[1];$('#vsAg').textContent=c[2];$('#vsNb').style.opacity=1;$('#vsAg').style.opacity=1}}
  sel(4);window.__vs=sel;
})();


/* ---------- chapter nav ---------- */
const CH=D.chapters, chStart={};slides.forEach((s,k)=>{if(!(s.dataset.ch in chStart))chStart[s.dataset.ch]=k});
const chnav=$('#chnav');CH.forEach(c=>{const b=h('button','',c);b.onclick=()=>go(chStart[c]);chnav.appendChild(b)});
function updChap(i){const c=slides[i].dataset.ch;$$('button',chnav).forEach(b=>b.classList.toggle('on',b.textContent===c))}

/* ---------- counters ---------- */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function onEnter(sl){$$('[data-count]',sl).forEach(e=>{const to=+e.dataset.count;if(PRINT||RM){e.textContent=to;return}
  const t0=performance.now()+350;const st=t=>{const k=Math.max(0,Math.min(1,(t-t0)/1100)),ez=1-Math.pow(1-k,4);e.textContent=Math.round(to*ez);if(k<1)requestAnimationFrame(st)};e.textContent='0';requestAnimationFrame(st)})}

/* ---------- svg draw lengths ---------- */
$$('.draw').forEach(p=>{try{const L=Math.ceil(p.getTotalLength());p.style.setProperty('--len',L)}catch(e){}});

/* ---------- tilt + sheen ---------- */
if(!PRINT&&!RM){$$('.tilt').forEach(el=>{
  el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    el.style.transform=`perspective(900px) rotateX(${(0.5-y)*6}deg) rotateY(${(x-0.5)*7}deg) translateZ(0)`;el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');el.classList.add('hov')});
  el.addEventListener('mouseleave',()=>{el.style.transform='';el.classList.remove('hov')})})}

/* ---------- parallax ---------- */
if(!PRINT&&!RM){stage.addEventListener('mousemove',e=>{const r=stage.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-0.5,y=(e.clientY-r.top)/r.height-0.5;
  const s=slides[cur];$$('.photo.px',s).forEach(p=>{p.style.setProperty('--px',(-x*18)+'px');p.style.setProperty('--py',(-y*12)+'px')})})}

/* ---------- before/after slider ---------- */
(function(){const ba=$('#ba');if(!ba)return;let drag=false;
  const set=v=>{v=Math.max(4,Math.min(96,v));ba.style.setProperty('--pos',v+'%')};
  const at=e=>{const r=ba.getBoundingClientRect();const cx=(e.touches?e.touches[0].clientX:e.clientX);return (cx-r.left)/r.width*100};
  ba.addEventListener('pointerdown',e=>{drag=true;ba.setPointerCapture(e.pointerId);set(at(e));e.stopPropagation()});
  ba.addEventListener('pointermove',e=>{if(drag)set(at(e))});
  ba.addEventListener('pointerup',()=>drag=false);
  ba.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});
  set(50);window.__ba=set;})();

/* ---------- slot inspector ---------- */
(function(){const pre=$('#slotPre');if(!pre)return;const S=D.slots;
  const sl=n=>{const i=S.findIndex(x=>x[0]===n);return `<span class="sl" data-i="${i}">{${n}}</span>`};
  pre.innerHTML=`<b>[역할]</b> 너는 초등학교 ${sl('학년')} 담임교사의 업무를 돕는 보조자야.\n<b>[맥락]</b> 대상: ${sl('대상')}. 상황: ${sl('상황')}.\n<b>[과제]</b> ${sl('문서 종류')} 초안을 써 줘.\n<b>[조건]</b> 분량 ${sl('분량')}, 어조 ${sl('어조')}. 반드시 포함: ${sl('항목')}.\n<b>[검증]</b> 내가 준 정보에 없는 내용은 지어내지 말고,\n       확인이 필요한 부분은 끝에 목록으로 표시해 줘.`;
  function sel(i){const s=S[i];$$('.sl',pre).forEach(x=>{const j=+x.dataset.i;x.classList.toggle('on',j===i);x.classList.toggle('rel',j!==i&&S[j][1]===s[1])});
    $('#slotInsp').innerHTML=`<div class="k">빈칸</div><div class="slot">{${s[0]}}</div><div class="el">요소 · ${s[1]}</div><div class="what">${s[1]}에는 ${s[2]}을(를) 넣습니다. 같은 요소의 빈칸은 함께 표시됩니다.</div><div class="val"><small>예시 값</small><p>${s[3]}</p></div>`}
  $$('.sl',pre).forEach(x=>x.onclick=()=>sel(+x.dataset.i));sel(3);window.__slot=sel;})();

/* ---------- risk flip cards ---------- */
(function(){const mk=(id,arr)=>{const G=$('#'+id);if(!G)return;arr.forEach((r,k)=>{const c=h('div','c tiltless');c.setAttribute('data-a','');c.style.setProperty('--i',k+2);
  c.innerHTML=`<div class="in"><div class="fc"><div class="n">위험 ${r[0]}</div><b>${r[1]}</b><small>근거</small><p>${r[2]}</p><div class="hint"><span>눌러서 대응 보기</span><span>→</span></div></div><div class="fc bk"><div class="n">위험 ${r[0]} · 연수에서의 대응</div><b>${r[1]}</b><small>대응</small><p>${r[3]}</p><div class="hint"><span>다시 누르면 근거</span><span>←</span></div></div></div>`;
  c.onclick=()=>c.classList.toggle('flip');G.appendChild(c)})};
  mk('risk1',D.risks.slice(0,4));mk('risk2',D.risks.slice(4));
  window.__risk=(id,idx)=>{$$('#'+id+' .c').forEach((c,k)=>c.classList.toggle('flip',idx.includes(k)))};})();

/* ---------- changes switcher ---------- */
(function(){const T=$('#chgTb');if(!T)return;const sec=T.closest('.slide');let mode='prop';
  function r(){T.innerHTML=D.changes.map((c,k)=>`<div class="r"><span class="i">${pad(k+1)}</span><span class="tx">${mode==='orig'?c[0]:c[1]}<span class="why">${c[2]}</span></span></div>`).join('');
    sec.classList.toggle('orig',mode==='orig');$$('#chgSw button').forEach(b=>b.classList.toggle('on',b.dataset.m===mode))}
  $$('#chgSw button').forEach(b=>b.onclick=()=>{mode=b.dataset.m;r()});r();window.__chg=m=>{mode=m;r()};})();

/* ---------- references & credits ---------- */
(function(){const all=[];D.refs.forEach(([t,l])=>l.forEach(x=>all.push([t,x])));
  // order: Gemini(5), agents(18), rules(3)
  const order=[...all.filter(a=>a[0].startsWith('Gemini')),...all.filter(a=>a[0]==='에이전트 도구'),...all.filter(a=>a[0]==='규정과 지침')];
  const li=(x,n)=>`<li value="${n}"><span class="no">${pad(n)}</span><a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a><span class="u">${x[1]}</span></li>`;
  const col=(items,start)=>{let html='',last='';items.forEach((it,k)=>{if(it[0]!==last){if(last)html+='</ol>';html+=`<h5>${it[0]}</h5><ol>`;last=it[0]}html+=li(it[1],start+k)});return '<div>'+html+'</ol></div>'};
  const c1=$('#refCols1');c1.innerHTML=col(order.slice(0,5),1)+col(order.slice(5,10),6)+col(order.slice(10,15),11);
  const c2=$('#refCols2');c2.innerHTML=col(order.slice(15,19),16)+col(order.slice(19,23),20)+col(order.slice(23,26),24);
  const C=$('#credG');D.creds.forEach(c=>C.appendChild(h('div','it',`<div class="th"><img src="assets/img/${c[0]}" alt="${c[1]}"></div><b>${c[1]}</b><span>${c[2]}<br>${c[3]}</span>`)));
})();

/* ---------- start ---------- */
if(PRINT){document.body.classList.add('print');slides.forEach(s=>s.classList.add('active'));window.__lim('free');}
else{const m=parseInt((location.hash||'').slice(1));go(isNaN(m)?0:m-1)}
window.__go=go;
})();
