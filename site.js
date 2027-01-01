// What stands between //[ and //] only goes into the pages that have the words after //[ (page() in build_site.py)
{
const T=new Date();T.setHours(0,0,0,0);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const D=s=>{if(!s)return null;const[a,b,c]=s.split('-');return new Date(a,b-1,c)},W='일월화수목금토';
const n=d=>Math.round((d-T)/864e5),nb=s=>s.replace(/ /g,'\u00a0'),md=d=>nb(`${d.getMonth()+1}월 ${d.getDate()}일(${W[d.getDay()]})`),dt=d=>(d.getFullYear()!==T.getFullYear()?d.getFullYear()+'년\u00a0':'')+md(d);
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,ymd=d=>`${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()}`,mi=d=>d.getFullYear()*12+d.getMonth();
const dd=k=>k===0?'오늘':k===1?'내일':`D-${k}`,dl=k=>k<=1?`${dd(k)}<u> 마감</u>`:`D-${k}`;
const again=(d,per)=>{const x=new Date(d);while(x<T)x.setFullYear(x.getFullYear()+per);return x};
const nextEvery=(e,T)=>{const out=[],s=e.swap||{};
 for(const w of e.weekday||[]){const x=new Date(T);x.setDate(x.getDate()+((w-x.getDay())+7)%7);while(e.month&&!e.month.includes(x.getMonth()+1))x.setDate(x.getDate()+7);out.push(x)}
 for(const m of e.day||[])for(let k=-1;k<13;k++){let x=new Date(T.getFullYear(),T.getMonth()+k,m);if(x.getDate()!==m||e.month&&!e.month.includes(x.getMonth()+1))continue;if(s[iso(x)])x=D(s[iso(x)]);if(x>=T){out.push(x);break}}
 return out.sort((a,b)=>a-b)[0]};
// of a monthly lottery: its last day while one can apply (x), then what follows in the same month (x, t: hour, w: what happens), else nothing; turn() in build_site.py
const turn=(e,T,upcoming,closed)=>{if(!e.to||e.month&&!e.month.includes(T.getMonth()+1))return null;const at=d=>new Date(T.getFullYear(),T.getMonth(),d),o=at(e.day[0]);if(upcoming(D((e.swap||{})[iso(o)])||o))return null;if(!closed(at(e.to)))return{x:at(e.to),t:e.to_time};const s=(e.then||[]).find(x=>x[0]>=T.getDate());return s&&{x:at(s[0]),t:s[1],w:s[2]}};
// Read a Korean registration clock in Korea's calendar even on a device abroad.
const registrationDay=(s,ms)=>s.kst?D(new Date(ms+9*36e5).toISOString().slice(0,10)):T;
// Same rules as status() in build_site.py. c: state, big and sub: what the reader sees, d: the day it is about, g: group on the first page, same: about the day itself, not about applying, go: open to applications though nobody says until when. pending: event days without a confirmed application window
function st(s,nowMs=Date.now()){
 // Only explicit Korean registration times carry an absolute timestamp.
 // An untimed date remains inclusive through the end of the day.
 const kst=s.kst||{},T=registrationDay(s,nowMs),n=d=>Math.round((d-T)/864e5);
 const upcoming=d=>{if(!d)return false;const t=kst['o'+iso(d)];return t==null?d>T:nowMs<t};
 const closed=d=>{if(!d)return false;const t=kst['c'+iso(d)];return t==null?d<T:nowMs>=t};
 if(s.off){const x=D(s.off[0]),a=s.n||(s.d?[s.d]:[]);if(!a.length||x>=T&&!a.some(y=>D(y[1]||y[0])>=T))return{c:'past',big:s.off[1],sub:dt(x)+nb('에는 열리지 않아요'),d:x,g:'',hot:x>=T,off:x>=T}}      // called off
 if(s.areas&&s.n){
  const today=iso(T),end=r=>r[1]||r[0],now=s.n.filter(r=>r[0]<=today&&today<=end(r)),later=s.n.filter(r=>r[0]>today);
  const sub=[now.length&&'진행 중 '+now.length+'곳',later.length&&'예정 '+later.length+'곳'].filter(Boolean).join(' · ');
  return{c:now.length?'open':later.length?'next':'past',big:'지역별 일정 '+s.n.length+'개',sub:sub||'모든 지역 행사 종료',g:now.length?'A':later.length?'B':'',d:D(now.map(end).sort()[0]||later[0]?.[0]||s.n.map(end).sort().pop()),same:1}
 }
 if(s.n){const shut=x=>closed(D(x[3])),q=s.n.map(x=>({x,e:D(x[1]||x[0])})),f=q.find(z=>z.e>=T),{x}=f&&shut(f.x)&&q.find(z=>z.e>=T&&!shut(z.x)&&z.x.slice(2).some(Boolean))||f||q.sort((a,b)=>b.e-a.e||D(b.x[0])-D(a.x[0]))[0];s={...s,d:x,w:x[2]||x[3]||x[4]?[[x[2],x[3],'',x[4]]]:[]}}
 const en=s.en||'접수',on=s.on||'',go=nb(s.openLabel||en+' 시작'),stop=nb(en+' 마감'),tm=(f,d)=>{const t=(s.at||{})[f+iso(d)];return t?nb(t)+' ':''};
 if(s.every){const draw=x=>s.draw?(x.getMonth()+1)%12+1+'월 숙박분 ':'',q=turn(s.every,T,upcoming,closed);if(q){const k=n(q.x);return q.w?{c:'next',big:dd(k),sub:`${dt(q.x)} ${q.t?nb(q.t)+' ':''}${nb(q.w)}`,d:q.x,g:'B',hot:k<=1,w:nb(q.w)}:{c:'open',big:dl(k),sub:`${dt(q.x)} ${q.t?nb(q.t)+' ':''}${draw(q.x)}${stop}`,d:q.x,g:'A',hot:k<=1,w:draw(q.x)+stop}}
  const x=nextEvery(s.every,T),k=n(x),g=s.mon,m=x.getMonth(),was=(m+11)%12+1;return{c:'next',big:dd(k),sub:`${dt(x)} ${s.every.time?nb(s.every.time)+' ':''}${g?nb((m+g)%12+1+'월분')+' ':draw(x)}${go}`,d:x,g:'B',hot:k<=1,w:draw(x)+go,also:g&&(!s.every.month||s.every.month.includes(was))?nb((was-1+g)%12+1+'월분은 지금 예약 중'):''}}
 if(s.roll&&s.nx&&D(s.nx[0])>=T){const x=D(s.nx[0]);return{c:'past',big:`${x.getMonth()+1}월쯤`,sub:nb(s.nx[1]),d:x,g:n(x)<=62?'C':''}}
 if(s.roll){const w={1:'정해진 마감 없음',2:'거의 매주 열려요'}[s.roll]||s.roll;return{c:'always',big:/매주/.test(w)?'매주':'언제나',sub:nb(w)}}
 const w=(s.w||[]).map(([o,c,p,k])=>({o:D(o),c:D(c),p:p?` · ${p}`:'',k:k&&!c&&D(k)>=T})),day=D(s.d&&s.d[0]),end=D(s.d&&s.d[1])||day,per=s.per||1;
 const past=(p,sub,w)=>({c:'past',big:`${p.getMonth()+1}월쯤${w?'<i> '+w+'</i>':''}`,sub,d:p,g:n(p)<=62?'C':''});
 if(s.k==='event'){
  if(!day)return null;
  if(s.tentative?.includes(iso(day))&&end>=T)return{c:'next',big:'예정',sub:dt(day)+nb(' · 공식 안내 확인'),d:day<T?T:day,g:'B',same:1};
  if(day<=T&&end>=T)return{c:'open',big:end>day?'지금':'오늘',sub:end>day?`${dt(end)}까지`:dt(day),d:end,g:'A',hot:n(end)<=1,same:1};
  if(end>=T){const e=w[0]||{};
   if(s.f)return{c:'next',big:dd(n(day)),sub:dt(day)+(on?` ${nb(on)}`:'')+` · ${nb(s.f)}`,d:day,g:'',same:1};      // full, whatever was said about until when
   if(e.c&&!closed(e.c)&&!upcoming(e.o))return{c:'open',big:dl(n(e.c)),sub:`${dt(e.c)} ${tm('c',e.c)}${stop}`,d:e.c,g:'A',hot:n(e.c)<=1,w:stop};
   if(upcoming(e.o))return{c:'next',big:`<u>${en} </u>예정`,sub:`${dt(e.o)} ${tm('o',e.o)}${go}`,d:e.o,g:'B',w:go};
   if(e.k)return{c:'open',big:nb(en+' 중'),sub:`${dt(day)} ${nb(on||'개최')} · ${nb('마감일 안내 없음')}`,d:day,g:'A',same:1,go:1};
   return{c:'next',big:dd(n(day)),sub:dt(day)+(on?` ${nb(on)}`:'')+(closed(e.c)?` · ${nb(en+' 끝')}`:e.o&&!e.c?` · ${nb(`${e.o.getMonth()+1}월 ${e.o.getDate()}일부터 ${en}`)}`:s.pending?.includes(iso(day))?` · ${nb(en+'일 미확인')}`:''),d:day,g:'B',same:1}}
  const o=w[0]&&w[0].o,z=past(again(o||day,per),`지난번 ${ymd(o||day)}`,o?en:'')
  return s.n?{...z,big:nb('일정 미확인'),sub:`지난번 ${ymd(day)}`,same:true}:{...z,same:!o}}
 const now=w.filter(x=>x.c&&!closed(x.c)&&!upcoming(x.o)).sort((a,b)=>a.c-b.c)[0];
 if(now)return{c:'open',big:dl(n(now.c)),sub:`${dt(now.c)} ${tm('c',now.c)}마감${now.p}`,d:now.c,g:'A',hot:n(now.c)<=1,w:'마감'};
 const nx=w.filter(x=>upcoming(x.o)).sort((a,b)=>a.o-b.o)[0];
 if(nx)return{c:'next',big:`<u>${en} </u>예정`,sub:`${dt(nx.o)} ${tm('o',nx.o)}시작${nx.p}`,d:nx.o,g:'B',w:go};
 const on2=w.find(x=>x.k&&!upcoming(x.o));
 if(on2)return{c:'open',big:nb(en+' 중'),sub:(on2.o?`${dt(on2.o)}부터`:nb('마감일 안내 없음'))+on2.p,g:'A'};
 if(w.some(x=>x.c&&+x.c===+T&&closed(x.c)))return{c:'past',big:nb(en+' 끝'),sub:`${dt(T)} ${tm('c',T)}마감`,d:T,g:''};
 const b=w.filter(x=>x.o||x.c).map(x=>({x,p:again(x.o||x.c,per)})).sort((a,b)=>a.p-b.p)[0],xd=D((s.nx||[])[0]),ex=xd&&xd>=T;      // xd: expected on another day than a year later, and why
 if(b){const{o,c}=w.filter(x=>x.o||x.c).sort((a,b)=>(b.c||b.o)-(a.c||a.o)||(b.o||b.c)-(a.o||a.c))[0];return past(ex?xd:b.p,(ex?nb(s.nx[1])+' · ':'')+'지난번 '+nb(o&&c?`${ymd(o)}~${o.getFullYear()===c.getFullYear()?`${c.getMonth()+1}.${c.getDate()}`:ymd(c)}`:o?`${ymd(o)} 시작`:`${ymd(c)} 마감`))}
 if(ex)return past(xd,nb(s.nx[1]));
 const po=D(s.post);return po?past(again(po,per),`지난\u00a0공고 ${ymd(po)}`):w.length?{c:'always',big:nb(en+' 확인'),sub:nb('공식 안내를 보세요')}:null}
// first and last day of what is held: the round that comes next, else the latest one
const held=s=>{if(!s||s.k!=='event')return null;const x=s.n?s.n.find(x=>D(x[1]||x[0])>=T)||s.n[s.n.length-1]:s.d;return x?[x[0],x[1]||x[0]]:null};
const rank={open:0,next:1,past:2,always:3},key=r=>r?rank[r.c]*1e5+(r.go?5e4:0)+(r.d?n(r.d):r.c==='open'?9e4:0):4e5;
const thin=matchMedia('(max-width:900px)'),far=d=>d&&n(d)>330;
const states=()=>{const slim=thin.matches,ms=Date.now();for(const e of $$('[data-s]')){const r=e.r=st(e.s=JSON.parse(e.dataset.s),ms);if(!r)continue;
 e.classList.remove('open','next','past','always','hot','same');e.classList.add(r.c);e.classList.toggle('hot',!!r.hot);e.classList.toggle('same',!!r.same);
 const b=$('[data-b]',e),s=$('[data-u]',e),v=$('[data-v]',e);if(b)b.innerHTML=r.big;if(s)s.replaceChildren(...(slim&&e.matches('.row')?r.sub.replace(/(20\d\d)년\u00a0/,far(r.d)?'$1.':'').replace(/(\d+)월\u00a0(\d+)일/g,'$1.$2'):r.sub+(r.also&&!e.matches('.row')?' · '+r.also:'')).split(' · ').flatMap(x=>[el('span',{textContent:x}),' ']));if(v&&v.matches('small'))v.textContent=!e.s.areas&&r.d&&r.c!=='past'?(far(r.d)?dt:md)(r.d):r.sub}};
for(const t of $$('td[data-z]'))if(D(t.dataset.z)<T)t.prepend('지난번 ');
//[ role="dialog"
// Full-screen tools also need to work when the browser declines full screen.
for(const dialog of $$('[role="dialog"]')){
 dialog.setAttribute('aria-modal','true');
 const controls=()=>$$('button:enabled,a[href],input:enabled,[tabindex="0"]',dialog).filter(e=>e.getClientRects().length);
 const enter=()=>{
  if(!dialog.hidden&&!dialog.contains(document.activeElement))controls()[0]?.focus({preventScroll:true})
 };
 new MutationObserver(enter).observe(dialog,{attributes:true,attributeFilter:['hidden']});
 enter();
 document.addEventListener('keydown',e=>{
  if(dialog.hidden||e.key!=='Tab'||e.altKey||e.ctrlKey||e.metaKey)return;
  const buttons=controls(),i=buttons.indexOf(document.activeElement);
  if(i<0||(e.shiftKey?i===0:i===buttons.length-1)){
   e.preventDefault();buttons.at(e.shiftKey?-1:0)?.focus({preventScroll:true})
  }
 })
}
//]
const firstPaint=Date.now();
let redraw=()=>{},F=null,refind=()=>{};states();thin.onchange=()=>{states();redraw()};      // short dates on a narrow screen, also after turning the phone
const rows=$$('.row'),up=document.documentElement.dataset.up;
const sorted=a=>a.sort((x,y)=>key(x.r)-key(y.r));
const bySoon=r=>!r?4e5:(r.c==='open'?0:1e5)+(r.go?5e4:0)+(r.d?n(r.d):9e4);      // the next one first, also when only its month is known
const sortRows=()=>{for(const l of $$('[data-sort]'))l.append(...(l.dataset.sort?[...l.children].sort((x,y)=>bySoon(x.r)-bySoon(y.r)):sorted([...l.children])))};
sortRows();
for(const c of $$('.fq [aria-current]')){const b=c.parentNode;b.scrollLeft=c.offsetLeft-b.offsetLeft-(b.clientWidth-c.offsetWidth)/2}      // a row of names that is wider than the phone: show where we are
const link=e=>$('h3 a',e).getAttribute('href'),nick=e=>e.dataset.n;
// what is saved stays in this browser: "saved" is the list, "mine" says what the reader noted about some of it. a, z: first and last day of what they signed up for (1: no day of its own), w: the day they go, m: a note, r: how it went
const KEY=document.documentElement.dataset.key,read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
const savedKey='saved:'+KEY,mineKey='mine:'+KEY;
let saved=[],mine={},refreshSaved=()=>{},deferred=false;
const reloadSaved=()=>{
 const a=read(savedKey,[]),m=read(mineKey,{});
 saved=Array.isArray(a)?a.filter(i=>typeof i==='string'&&/^[-\w]+$/.test(i)):[];
 mine=typeof m==='object'&&!Array.isArray(m)?m:{}
};
reloadSaved();
// Read the latest contents of other tabs before changing just this item. Restore the old
// note if a new entry could not be added, and leave an incoming list open for retry.
const keep=update=>{
 const changed=[];
 try{
  const keys=[mineKey,savedKey],was=keys.map(k=>localStorage.getItem(k));
  reloadSaved();update();
  const now=[JSON.stringify(mine),JSON.stringify(saved)];
  for(const [i,k] of keys.entries()){
   if(now[i]===was[i]||was[i]===null&&now[i]===(i?'[]':'{}'))continue;
   localStorage.setItem(k,now[i]);changed.push([k,was[i]])
  }
  return true
 }catch{
  for(const [k,v] of changed)try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}
  reloadSaved();paint();toast('저장하지 못했어요. 브라우저 설정과 저장 공간을 확인하세요.',false);
  return false
 }
};
const signed=i=>saved.includes(i)&&(mine[i]||{}).a,goes=i=>{const m=mine[i]||{};return m.a&&m.a!==1&&m.z&&D(m.a)<=T&&D(m.z)>=T&&D(m.z)};      // goes: something of several days that has begun, and its last day
const mark=(i,o)=>{const m={...mine[i],...o};for(const k in m)if(!m[k])delete m[k];if(Object.keys(m).length)mine[i]=m;else delete mine[i]};
const note=(i,o)=>keep(()=>mark(i,o));
const terms=root=>JSON.parse((root.matches('button[data-id]')?root:$('button[data-id]',root))?.dataset.watch||'{}');
//[ href="../../tool/#needle=
{
 // Keep country-specific sizes as strings: UK 0, 00 and 000 are different.
 const panel=$('#row-search');
 if(panel)panel.needleLookup=q=>{
  const match=/^(일본|미국|영국|jp|us|uk)(?:호수|사이즈|no\.?|#)?(\d+(?:\.\d+)?(?:1⁄2)?)(?:호|mm)?$/.exec(q);
  if(!match)return null;
  const column={일본:1,jp:1,미국:2,us:2,영국:3,uk:3}[match[1]];
  const size=s=>s.replace(/(?:호|mm)$/,'').replace(/1⁄2$/,'.5');
  if(q.endsWith('mm'))return cells=>cells[column]===match[2]+'mm';
  return cells=>!cells[column].endsWith('mm')&&size(cells[column])===size(match[2])
 };
}
//]
//[ id="row-search"
{
 const panel=$('#row-search'),input=$('input',panel),info=$('p',panel),wrap=panel.nextElementSibling;
 const fold=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'');
 const rows=$$('tbody tr',wrap).map(row=>({row,cells:[...row.cells].map(c=>fold(c.textContent))}));
 const mm=$('th',wrap).textContent.includes('mm');
 const update=()=>{
  const q=fold(input.value),diameter=mm&&/^(\d+(?:\.\d+)?)mm$/.exec(q);
  const needle=panel.needleLookup?.(q),exact=q&&rows.some(x=>x.cells[0]===q);
  let n=0;
  for(const {row,cells} of rows){
   const match=!q||(needle?needle(cells):diameter?Number(cells[0].replace(/^레이스/,''))===Number(diameter[1]):
    exact?cells[0]===q:cells.some(t=>t.includes(q)));
   row.hidden=!match;
   if(panel.needleLookup)row.classList.toggle('needle-hit',!!q&&match);
   if(match)n++
  }
  wrap.hidden=n===0;info.hidden=!q;
  $('[role=status]',info).textContent=n?rows.length+'개 중 '+n+'개'+(needle?' · 굵기를 눌러 게이지 계산':''):'표에 없어요. 다른 말로 찾아보세요.';
 };
 const reset=()=>{input.value='';update();input.focus()};
 input.addEventListener('input',update);
 input.addEventListener('keydown',e=>{if(e.key==='Escape'&&input.value){e.preventDefault();reset()}});
 $('button',info).onclick=reset;
 addEventListener('pageshow',update);
 panel.hidden=false;update();
}
//]
//[ id="guide-search"
{
 const panel=$('#guide-search'),input=$('input',panel),topic=$('select',panel),info=$('p',panel);
 const normalize=t=>t.toLowerCase().replace(/[\s·,.!?()]/g,'');
 const groups=$$('ul.gs,ul.reg',panel.parentElement).map(ul=>{
  const h=ul.previousElementSibling?.matches('h2.gh')?ul.previousElementSibling:null;
  const name=h?.textContent||'';
  return {ul,h,name,items:[...ul.children].map(li=>[li,normalize(name+li.textContent)])}
 });
 const update=()=>{
  const words=input.value.trim().split(/\s+/).map(normalize).filter(Boolean);
  let found=0;
  for(const {ul,h,name,items} of groups){
   const selected=!topic.value||topic.value===name;
   let n=0;
   for(const [li,content] of items){
    li.hidden=!selected||!words.every(w=>content.includes(w));
    if(!li.hidden)n++
   }
   ul.hidden=!n;if(h)h.hidden=!n;found+=n
  }
  info.hidden=!topic.value&&!words.length;
  $('span',info).textContent=found?'안내 '+found+'개':'맞는 안내가 없어요';
  $('a',info).href='../find/?q='+encodeURIComponent(input.value.trim()||topic.value);
  $('a',info).hidden=!!found
 };
 $('button',info).onclick=()=>{input.value=topic.value='';update();input.focus()};
 input.oninput=topic.onchange=update;panel.hidden=false;update();addEventListener('pageshow',update)
}
//]
//[ id="camp-area"
{
 const select=$('#camp-area'),box=select.parentElement,links=$$('.band-links a');
 const filterPrices=()=>{
  const option=select.selectedOptions[0],regions=option.dataset.in?.split(',')||[select.value];
  let places=0,other=0;
  for(const link of links){
   const group=$(link.hash);let count=0,general=0;
   for(const row of $$('tbody tr',group)){
    const region=$('[data-l="지역"]',row).textContent;
    row.hidden=!!select.value&&!regions.includes(region);
    if(!row.hidden){count++;if(region==='전국')general++}
   }
   group.hidden=link.hidden=!count;
   $('small',link).textContent=count;
   $('h2 span',group).textContent=count+(general?'건':'곳');
   places+=count-general;other+=general
  }
  $('span',box).textContent=places+'곳'+(other?' · 전국 공통 '+other+'건':'')
 };
 const url=new URL(location.href),area=url.searchParams.get('area');
 if([...select.options].some(o=>o.value===area))select.value=area;
 select.onchange=()=>{
  filterPrices();url.hash='';
  if(select.value)url.searchParams.set('area',select.value);else url.searchParams.delete('area');
  try{history.replaceState(null,'',url)}catch{}
 };
 box.hidden=false;filterPrices();addEventListener('pageshow',filterPrices)
}
//]
// the days of the visits: t today, b the one before, c how many days in all
const been=read('day:'+KEY,{});if(been.t!==iso(T)){been.b=been.t;been.t=iso(T);been.c=(been.c||0)+1;try{localStorage.setItem('day:'+KEY,JSON.stringify(been))}catch{}}
// what is saved opens without a connection as well
const stock=async(ids,articles=[])=>{
 if(!('caches'in window)||!navigator.serviceWorker||navigator.connection?.saveData||!ids.length&&!articles.length)return;
 if(!navigator.serviceWorker.controller&&location.protocol!=='https:')return;
 try{
  const {scope}=await navigator.serviceWorker.ready,c=await caches.open('pages-1');
  const paths=[...ids.filter(i=>/^[-\w]+$/.test(i)).map(i=>'c/'+i+'/'),...articles];
  for(const path of paths){
   const u=new URL(path,scope);
   if(!u.href.startsWith(scope)||!u.pathname.endsWith('/'))continue;
   try{if(!await c.match(u.href))await c.add(u.href)}catch{}
  }
 }catch{}
};
// Carry a chosen day into a new personal note only after the visitor marks it booked.
const stay=location.hash.match(/^#stay=(20\d\d-\d\d-\d\d)$/)?.[1];
if(stay&&['camping','practice'].includes(KEY)&&D(stay)>=T&&iso(D(stay))===stay){
 const b=$('.side button[data-did]'),box=$('.side .stbox');
 if(b&&box&&!signed(b.dataset.did)&&!mine[b.dataset.did]?.w){
  b.dataset.stay=stay;
  box.append(el('small',{textContent:`선택한 날은 ${dt(D(stay))}이에요. ‘예약했어요’를 누르면 이 날짜를 내 목록에 적어요.`}))
 }
}
// Reading bookmarks are local only. Never put them in shared lists, dates or calendar downloads.
const pinKey='pins:'+KEY;
const pins=()=>{const a=read(pinKey,[]);return Array.isArray(a)?a.filter(x=>Array.isArray(x)&&typeof x[0]==='string'&&/^[gt]\/[-\w]+\/$/.test(x[0])&&typeof x[1]==='string'):[]};
const badge=()=>{const count=saved.length+pins().length;$$('[data-saved]').forEach(e=>{e.textContent=count;e.hidden=!count})};
const paint=()=>{$$('button[data-id]').forEach(b=>{const y=saved.includes(b.dataset.id);b.setAttribute('aria-pressed',y);const t=$('span',b);if(t)t.textContent=y?'저장했어요':'저장'});$$('button[data-did]').forEach(b=>b.setAttribute('aria-pressed',!!signed(b.dataset.did)));badge()};
paint();
const list=$('.ib a[href$="my/"]'),toast=(t,link=true)=>{$('.toast')?.remove();if(link&&($('#my')||!list))return;const p=el('p',{className:'toast'},el('span',{textContent:t}));if(link)p.append(el('a',{href:list.getAttribute('href'),textContent:'보기'}));p.setAttribute('role','status');document.body.append(p);setTimeout(()=>p.remove(),4000)};
const pinPage=$('[data-pin]'),shelf=$('.o-pins');
const eventDates=$('#event-dates');
if(eventDates){
 for(const row of $$('[data-end]',eventDates))row.hidden=row.dataset.end<iso(T);
 const more=$('details',eventDates);
 if(more)more.hidden=!$('[data-end]:not([hidden])',more);
 eventDates.hidden=!$('[data-end]:not([hidden])',eventDates)
}
const showPins=()=>{
 badge();
 if(!pinPage&&!shelf)return;
 const items=pins();
 if(pinPage){
  const on=items.some(([p])=>p===pinPage.dataset.pin);
  pinPage.hidden=false;pinPage.setAttribute('aria-pressed',on);
  $('span',pinPage).textContent=(eventDates&&!eventDates.hidden?'글 ':'')+(on?'저장됨':'저장');
 }
 if(shelf){
  const home=!!shelf.closest('#own'),all=$('ul',shelf);
  all.replaceChildren(...items.slice(0,home?3:items.length).map(([p,title],i)=>{
   const li=el('li',{},el('a',{href:up+p},el('span',{textContent:title})));
   if(!home){
    const b=el('button',{type:'button',textContent:'삭제'});
    b.setAttribute('aria-label',title+' 저장 삭제');
    b.onclick=()=>{if(changePin(p)){
     const next=all.children[i]||all.lastElementChild;
     (next?$('button',next):$('#mynone a')||list)?.focus({preventScroll:true});
    }};
    li.append(b)
   }
   return li
  }));
  shelf.hidden=!items.length;
  const box=shelf.closest('.own');box.hidden=!$(':scope > div:not([hidden])',box);
 }
};
// Notify the optional counter only after a real addition. No title, URL or ID leaves this handler.
const savedAction=(event,kind='save')=>{if(event?.isTrusted)document.dispatchEvent(new Event('hobby:'+kind))};
//[ data-sif-options=
{
 const box=$('[data-sif-options]'),info=JSON.parse(box.dataset.sifOptions),buttons=$$('[data-sif-save]',box);
 const purposes=()=>saved.includes('sif')&&mine.sif?.roles?.edition===info.edition?mine.sif.roles:{};
 const row=box.closest('.row'),did=$('[data-did="sif"] span'),original=did?.textContent;
 const names={artist:'부스 일정',viewer:'관람권 일정'};
 refreshSaved=()=>{
  const roles=purposes();
  for(const b of buttons){
   const role=b.dataset.sifSave,on=!!roles[role];
   b.setAttribute('aria-pressed',on);
   b.textContent=names[role]+(on?' 저장 해제':' 저장');
   b.hidden=false
  }
  if(did)did.textContent=roles.artist&&!roles.viewer?'부스 신청했어요':roles.artist?'갈 거예요':original;
  if(row){
   const active=Object.keys(names).filter(k=>roles[k]);
   $('.gi:not([data-sif-options])',row).hidden=!!active.length;
   box.hidden=!active.length;
   box.replaceChildren(...active.map(k=>el('span',{textContent:info[k],className:'sif-line'})))
  }
 };
 refreshSaved();
 for(const b of buttons)b.addEventListener('click',event=>{
  const role=b.dataset.sifSave,on=b.getAttribute('aria-pressed')!=='true';
  let added=false;
  if(!keep(()=>{
   const selected=purposes(),roles={edition:info.edition,auto:!saved.includes('sif'),...selected,[role]:on};
   added=on&&!selected[role];
   if(!roles.artist&&!roles.viewer){
    mark('sif',{roles:null});
    if(roles.auto&&!signed('sif')){
     saved=saved.filter(i=>i!=='sif');
     mark('sif',{watch:null})
    }
   }else{
    if(!saved.includes('sif')){saved.push('sif');mark('sif',{watch:terms($('.side'))})}
    mark('sif',{roles})
   }
  }))return;
  if(added){savedAction(event);stock(['sif'])}
  paint();refreshSaved();
  toast(names[role]+(on?'을 저장했어요.':' 저장을 해제했어요.'),on)
 })
}
//]
function changePin(p,title,event){
 const before=pins(),old=before.find(([k])=>k===p),next=before.filter(([k])=>k!==p);
 if(title)next.unshift([p,title]);
 try{localStorage.setItem(pinKey,JSON.stringify(next))}catch{toast('이 기기에 저장할 수 없어요. 브라우저 설정과 저장 공간을 확인해 주세요.',false);return false}
 if(title&&!old)savedAction(event);
 if(title)stock([],[p]);
 if(title&&eventDates&&!eventDates.hidden){
  if(eventDates.matches('details'))eventDates.open=true;
  else if(!$(':scope > [data-end]:not([hidden])',eventDates)&&$('details',eventDates))$('details',eventDates).open=true
 }
 showPins();toast(title?'‘'+list.getAttribute('aria-label')+'’에 글을 저장했어요':'저장한 글에서 뺐어요',!!title);
 if(!title&&old){
  const undo=el('button',{type:'button',textContent:'되돌리기'});
  undo.onclick=()=>{if(changePin(p,old[1]))(pinPage||$('.o-pins button'))?.focus({preventScroll:true})};
  $('.toast').append(undo)
 }
 return true
}
if(pinPage)pinPage.onclick=e=>changePin(pinPage.dataset.pin,pinPage.getAttribute('aria-pressed')==='true'?'':$('main h1').textContent.trim(),e);
showPins();
const syncSaved=()=>{
 if(document.activeElement?.matches('#my .ctl input')){deferred=true;return}
 deferred=false;reloadSaved();paint();refreshSaved();if(F?.st==='saved')refind();redraw()
};
addEventListener('storage',e=>{
 if([savedKey,mineKey,null].includes(e.key))syncSaved();
 if(e.key===pinKey||e.key===null){showPins();if(F?.st==='saved')refind()}
 if(e.key==='left:'+KEY||e.key===null){syncLeft();syncToday()}
});
addEventListener('focusout',()=>{if(deferred)setTimeout(syncSaved,0)});
addEventListener('pageshow',e=>{if(e.persisted){syncSaved();showPins();syncLeft();syncToday()}});
document.addEventListener('click',e=>{const b=e.target.closest('button[data-id],button[data-did]');if(b){const i=b.dataset.id||b.dataset.did,to=list&&list.getAttribute('aria-label');
  const on=b.getAttribute('aria-pressed')!=='true';let added=false;
  if(!keep(()=>{
   added=on&&!(b.dataset.did?signed(i):saved.includes(i));
   if(on&&!saved.includes(i)){
    saved.push(i);
    mark(i,{watch:terms(b.closest('.row,.side')||b)})
   }
   if(b.dataset.did){
    const h=held((b.closest('[data-s]')||$('.stbox[data-s]')||{}).s);
    mark(i,on?{a:h?h[0]:1,z:h&&h[1]!==h[0]?h[1]:0,...(b.dataset.stay&&!mine[i]?.w?{w:b.dataset.stay}:{})}:{a:0,z:0})
   }else if(!on){saved=saved.filter(x=>x!==i);mark(i,{watch:null,roles:null})}
  }))return;
  if(added)savedAction(e,b.dataset.did?'did':'save');
  if(on){stock([i]);toast(`‘${to}’에 ${b.dataset.did?'표시해 뒀어요':'저장했어요'}`)}else $('.toast')?.remove();
  paint();refreshSaved();if(F&&F.st==='saved')refind();redraw(i);return}
 const s=e.target.closest('[data-share]');if(!s)return;
 const url=new URL(s.dataset.share||location.pathname,location.href).href;
 const copy=async()=>{
  try{await navigator.clipboard.writeText(url);toast('주소를 복사했어요.',false)}
  catch{window.prompt('주소를 복사해 주세요.',url)}
 };
 if(navigator.share)navigator.share({title:s.dataset.t||document.title,url}).catch(err=>{if(err.name!=='AbortError')copy()});
 else copy()
});
for(const button of $$('.pinbar [data-share]'))button.hidden=false;
// Select the old number on entry, but never refocus a field after the reader
// has moved on, or select the first digit they have just typed.
addEventListener('focusin',e=>{
 const x=e.target,before=x.value;
 if(before&&x.matches('.tool input[type=number],.tool input[inputmode],[data-all]')){
  setTimeout(()=>{if(document.activeElement===x&&x.value===before)x.select()},0)
 }
});
// a date that came in during the last two weeks
rows.forEach(e=>{if(e.dataset.new&&n(D(e.dataset.new))>-15&&e.r&&e.r.c!=='past')$('.tag',e)?.append(el('span',{className:'nu',textContent:'새 날짜'}))});
if($('#my'))stock(saved.slice(-30),pins().slice(0,30).map(x=>x[0]));
// first page
//[ data-feature-end=
for(const item of $$('[data-feature-end]')){
 const end=Date.parse(item.dataset.featureEnd);
 let timeout;
 const check=()=>{
  clearTimeout(timeout);
  const wait=end-Date.now();
  item.hidden=!(wait>0);
  if(wait>0)timeout=setTimeout(check,Math.min(wait,2147483647))
 };
 check();addEventListener('pageshow',check);document.addEventListener('visibilitychange',check)
}
//]
let opened,coming;
function countRows(){
opened=rows.filter(e=>e.r&&e.r.g==='A');coming=rows.filter(e=>e.r&&e.r.g==='B');
$$('[data-n-open]').forEach(e=>{e.textContent=opened.length;e.closest('.pill').hidden=!opened.length});$$('[data-n-next]').forEach(e=>{e.textContent=coming.length+(e.dataset.full||'').split(' ').filter(x=>x&&D(x)>T).length;e.closest('.pill').hidden=!coming.length});
$$('.cat[data-k]').forEach(c=>{const a=opened.filter(e=>e.dataset.k===c.dataset.k),k=a.length;$('p',c).innerHTML=k?`<b>${k}</b>${c.dataset.c} ${a.some(e=>['지금','오늘'].includes(e.r.big))?'열려 있어요':c.dataset.w}`:`<b>${c.dataset.a}</b>${c.dataset.c}`});
}
countRows();
// this week from today on, and what the reader saved
const sun=new Date(T);sun.setDate(T.getDate()+(7-T.getDay())%7);const week=$('[data-n-week]');if(week){const k=rows.filter(e=>{const h=held(e.s);return h&&D(h[0])<=sun&&D(h[1])>=T}).length;if(k)week.append(' ',el('b',{textContent:k+'개'}))}
// a box with a few links: [{l: way, t: words, w: at the end, d: before them, c: colour}]
const fill=(b,L)=>{$('ul',b).replaceChildren(...L.map(x=>el('li',{className:x.c||''},el('a',{href:x.l},el('span',{},...(x.d?[el('b',{textContent:x.d}),' ']:[]),x.t),el('em',{innerHTML:x.w})))));b.hidden=!L.length;const box=b.closest('.own');box.hidden=!$(':scope > div:not([hidden])',box)};
// what the tools left open: resume() in kit/calc/_lib.js
// The home screen may stay open while a sale starts. Keep the same Korean
// clock as the ticket tool, including when the tab wakes or another tab edits it.
let ticketWake, ticketDue=0;
const ticketRow=(list,today)=>{
 const now=Date.now(),active=list.filter(row=>row[0]>=today);
 const pending=active.filter(row=>row[4]>now).sort((a,b)=>a[4]-b[4]);
 clearTimeout(ticketWake);
 if(!active.length){ticketDue=0;return}
 // For the last hour, a second sale has priority over recording a previous result.
 const sale=pending[0]?.[4]||Infinity,soon=sale-now<=3600000;
 ticketDue=Math.min(Date.parse(today+'T00:00:00+09:00')+86400000,soon?sale:sale-3600000);
 ticketWake=setTimeout(syncLeft,Math.max(50,ticketDue-now+25));
 return soon?pending[0]:active.find(row=>row[0]===today&&row[4]&&row[4]<=now)||active[0]
};
const syncLeft=()=>$$('.o-go').forEach(b=>{const N=JSON.parse(b.dataset.t);fill(b,Object.entries(read('left:'+KEY,{})).map(([p,v])=>{const[x,at,to]=v||[];if(!N[p]||!D(at))return null;const o={l:up+p+(/^#[\w=&-]+$/.test(to)?to:''),w:N[p]},ticket=KEY==='fandom'&&p==='tool/ticket/',today=ticket?new Date(Date.now()+324e5).toISOString().slice(0,10):'',
 f=!Array.isArray(x)?null:ticket?ticketRow(x,today):x.find(y=>D(y[0])>=T);
 if(ticket&&f&&f[4]&&f[4]<=Date.now())return{...o,t:'예매 결과 적기',d:'',k:0};
 return typeof x==='string'?n(D(at))>-60?{...o,t:x,k:1e3-n(D(at))}:null:f?{...o,l:f[3]&&/^#[\w-]+$/.test(f[3])?up+p+f[3]:o.l,t:f[1],d:f[2]?'':dd(ticket?Math.round((D(f[0])-D(today))/864e5):n(D(f[0]))),k:f[2]?0:n(D(f[0]))}:null}).filter(Boolean).sort((x,y)=>x.k-y.k).slice(0,b.closest('#my')?9:3))});
if(KEY==='fandom'){
 const wakeTickets=()=>{if(ticketDue&&Date.now()>=ticketDue){ticketDue=0;syncLeft()}};
 addEventListener('pageshow',wakeTickets);document.addEventListener('visibilitychange',wakeTickets)
}
syncLeft();
const mybox=$('#own');if(mybox){const show=(q,L)=>fill($(q,mybox),L);
 refreshSaved=()=>{
 // dates that came in since the last visit
 const nw=been.b?rows.filter(e=>e.dataset.new>been.b&&e.r&&(e.r.c==='open'||e.r.c==='next')):[];if(nw.length)$('.o-nw h2',mybox).firstChild.textContent=`${md(D(been.b))} 뒤로 새로 나온 날짜 `;
 show('.o-nw',sorted(nw).slice(0,4).map(e=>({l:link(e),t:nick(e),w:e.r.w?`${dd(n(e.r.d))} ${e.r.w}`:e.r.big,c:(e.className.match(/\bc\d\b/)||[''])[0]})));
 show('.o-sv',saved.map(i=>{const e=$(`.row[data-id="${i}"],#past [data-id="${i}"]`),l=e?$('a',e):$(`.every a[href="c/${i}/"]`);if(!l)return null;const r=e&&e.r,m=!(r&&r.off)&&signed(i),d=m?D(m===1?(mine[i]||{}).w:m):r&&r.d,lk=!m&&r&&!r.off&&!r.w&&D((e.s||{}).lk);
  if(lk&&(r.c==='past'||r.c==='next'))return{l:l.getAttribute('href'),t:nick(e),c:(e.className.match(/\bc\d\b/)||[''])[0],k:Math.max(0,n(lk)),w:n(lk)>0?`${n(lk)>330?ymd(lk):nb(`${lk.getMonth()+1}월 ${lk.getDate()}일`)}부터 확인`:'지금 확인할 때',h:n(lk)<=0};
  return{l:l.getAttribute('href'),t:e?nick(e):l.textContent,c:((e||l.closest('[class^=c]')).className.match(/\bc\d\b/)||[''])[0],k:r&&r.off&&signed(i)?0:!d||!m&&r&&r.c==='past'?999:goes(i)?0:n(d)<0?998:n(d),w:m?(!d?'신청함':goes(i)?'지금':n(d)<0?ymd(d):dd(n(d))):!r?'':r.c==='past'||!r.w?r.big:`${dd(n(r.d))} ${r.w}`,h:!m&&r&&r.hot}}).filter(Boolean).sort((x,y)=>x.k-y.k).slice(0,5).map(x=>({...x,c:x.c+(x.h?' hot':x.k>=998?' past':'')})))};
 refreshSaved()}
// for who comes back: the home screen. Android asks through the browser, on an iPhone it is done by hand
const hs=$('#hs');if(hs){const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)&&/Safari\//.test(ua)&&!/CriOS|FxiOS|EdgiOS|NAVER|KAKAO|DaumApps|Instagram|FBA[NV]|Line\//i.test(ua),[put,shut]=$$('button',hs);let ask=null;
 const say=()=>{if(!read('hs:'+KEY,0)&&(been.c>1||mybox&&!mybox.hidden||$('#my')&&saved.length)&&matchMedia('(pointer:coarse)').matches&&!matchMedia('(display-mode:standalone),(display-mode:minimal-ui)').matches&&(ask||ios)){put.hidden=!ask;$('span',hs).textContent=ask?'인터넷이 끊겨도 열어 본 쪽은 볼 수 있어요.':'사파리 아래쪽 공유 버튼을 누르고 ‘홈 화면에 추가’를 고르세요.';hs.hidden=false}},no=()=>{hs.hidden=true;try{localStorage.setItem('hs:'+KEY,1)}catch{}};
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;say()});addEventListener('appinstalled',no);put.onclick=()=>{ask&&ask.prompt();no()};shut.onclick=no;say()}
// one thing a day
const dy=$('#today'),syncToday=()=>{if(!dy)return;const tools=JSON.parse($('.o-go')?.dataset.t||'{}'),L=JSON.parse($('script',dy).textContent),i=-n(D(dy.dataset.from)),x=L[(i%L.length+L.length)%L.length],[a,b]=$$('a',dy);$('strong',a).textContent=x[0];$('span',a).textContent=x[1];a.href=b.href=x[2];dy.hidden='once'in dy.dataset&&!L[i]||Object.entries(read('left:'+KEY,{})).some(([p,v])=>Object.prototype.hasOwnProperty.call(tools,p)&&x[2].startsWith(p)&&v&&Array.isArray(v[0])&&v[0].some(y=>y[0]===iso(T)&&!y[2]))};
syncToday();
function updateLists(){
const tick=$('.tick');if(tick){const now=r=>['지금','오늘'].includes(r.big),at=e=>now(e.r)?+T:+e.r.d;let a=sorted([...opened]).filter(e=>e.r.d&&!e.r.go&&n(e.r.d)<=31);const only=a.length>=5;if(!only)a=[...opened,...coming].filter(e=>e.r.d).sort((x,y)=>at(x)-at(y));a=a.slice(0,16);
 tick.hidden=a.length<5;
 if(a.length>=5){const one=()=>a.map(e=>{const l=el('a',{href:link(e)});const b=el('b');b.textContent=now(e.r)?e.r.big:dd(n(e.r.d))+(e.r.w&&!only?' '+e.r.w:'');l.append(b,nick(e));return el('li',{},l)});const u=$('ul',tick);u.replaceChildren(...one(),...one().map(x=>(x.setAttribute('aria-hidden',true),$('a',x).tabIndex=-1,x)));
  u.style.setProperty('--t',a.length*5+'s');$('strong',tick).textContent=only?tick.dataset.a:tick.dataset.b;$('button',tick).onclick=e=>{const off=tick.classList.toggle('off');e.currentTarget.setAttribute('aria-label',off?'흐르는 목록 움직이기':'흐르는 목록 멈추기');$('use',tick).setAttribute('href',off?'#i-play':'#i-pause')};tick.hidden=false}}
// which list an item belongs to depends on the day of the visit
const now=$('#now'),soon=$('#soon');if(now&&soon){const all=sorted([...now.children,...soon.children].filter(e=>e.r));for(const e of [...now.children,...soon.children])e.hidden=true;
 const rest='rest'in soon.dataset,put=(u,g)=>{const a=all.filter(e=>(rest&&e.r.g==='A'&&e.r.same&&!e.r.go?'B':e.r.g)===g&&(!u.dataset.only||e.r.w||e.r.go));a.forEach((e,i)=>{e.hidden=i>=(+u.dataset.most||12);u.append(e)});u.closest('section').hidden=!a.length};put(now,'A');put(soon,'B')}
const gone=$('#past');if(gone){const a=sorted([...gone.children].filter(e=>e.r&&e.r.g==='C')).slice(0,10);for(const e of gone.children)e.hidden=true;for(const e of a){e.hidden=false;gone.append(e)}gone.closest('section').hidden=a.length<3}
}
updateLists();
// what is on, week by week: the weeks that are over go, the first two get a name
const wk=$$('[data-week]');if(wk.length){const mon=new Date(sun),z=$('#wz'),wm=$('#wm');mon.setDate(sun.getDate()-6);let most=4;      // of the region chosen, and only four weekends until one asks for more
 const see=()=>{const o=z&&z.selectedOptions[0],at=o&&o.value?(o.dataset.in||o.value).split(','):0;let any=0,c=0;for(const w of wk){const k=Math.round((D(w.dataset.week)-mon)/6048e5),a=$$('.row',w);for(const e of a)e.hidden=e.r.c==='past'||at&&e.dataset.r!=='전국'&&!at.includes(e.dataset.r);const no=k<0||a.every(e=>e.hidden);any|=!k&&!no;w.hidden=no||++c>most;$('small',w).textContent=k===0?'이번 주말':k===1?'다음 주말':''}$('#noweek').hidden=!!any;wm.hidden=c<=most};
 if(z){const v=read('zone:'+KEY,'');if([...z.options].some(o=>o.value===v))z.value=v;z.onchange=()=>{most=4;try{localStorage.setItem('zone:'+KEY,JSON.stringify(z.value))}catch{}see()}}wm.onclick=()=>{most=99;see()};see()}
// similar items: the open ones first when this one is closed
$$('[data-nth]').forEach(p=>{const[w,ns]=p.dataset.nth.split('|').map(x=>x.split(',').map(Number)),L=[];for(let x=new Date(T);L.length<3;x=new Date(x.getFullYear(),x.getMonth(),x.getDate()+1)){const l=new Date(x.getFullYear(),x.getMonth(),x.getDate()+7).getMonth()!==x.getMonth();if(x.getDay()===w[0]&&(ns.includes(Math.ceil(x.getDate()/7))||l&&ns.includes(-1)))L.push(n(x)?md(x):'오늘')}$('b',p).textContent=L.join(', ')});
function similar(){
const sim=$('#sim');if(sim){const me=($('.stbox')||{}).r,shut=!me||me.c==='past'||me.same&&/끝/.test(me.sub),a=[...sim.children],op=a.filter(e=>e.r&&e.r.c==='open'&&e.dataset.k===sim.dataset.k),all=shut?[...op,...a.filter(e=>!op.includes(e))]:a,h=$('h2',sim.closest('section'));all.forEach((e,i)=>{e.hidden=i>3;sim.append(e)});h.textContent=shut&&op.length?h.dataset.a:h.dataset.b;const go=$('.alt');if(go)go.hidden=!(shut&&op.length)}
}
similar();
//[ class="flt"
// find
const J='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',ha=k=>String.fromCharCode(44032+k);
// what sounds alike is the same: ㅐ ㅔ, ㅚ ㅙ ㅞ, after ㅈ ㅉ ㅊ also ㅕ ㅓ, and 벗꽃 벚꽃. A letter for a letter, so that places in a text stay where they are
const VO={1:5,3:7,10:15,11:15},VJ={2:0,3:5,6:4,7:5,12:8,17:13},FI={2:1,24:1,26:17,7:19,20:19,22:19,23:19,25:19,27:19};
const flat=s=>s.toLowerCase().replace(/[가-힣]/g,c=>{const k=c.charCodeAt(0)-44032,i=k/588|0,v=(k/28|0)%21,f=k%28;return ha(i*588+((i>11&&i<15?VJ[v]:null)??VO[v]??v)*28+(FI[f]??f))});
let order=()=>{},asked=null,res=null,ex=null,seen=Object.create(null);const flt=$('.flt'),xt=$('#xt');
// words that mean the same (kit/seo.json, "same"; a|b: either) and the names of towns: 대전 is not in 휴대전화
const dict=entries=>Object.assign(Object.create(null),Object.fromEntries(entries));
const[SAME,TOWN,PLAIN]=(a=>[dict(Object.entries(a[0]).map(([k,v])=>[flat(k),v])),new Set(a[1].map(flat)),new Set((a[2]||[]).map(flat))])(flt?JSON.parse($('#words').textContent):[{},[]]),zones=dict((flt?$$('option[data-in]',flt):[]).map(o=>[o.value,o.dataset.in.split(',')]));
// what is typed may be only the first consonants or not finished yet: ㅊㅊ and 춘처 both find 춘천
const rx=(t,gap='')=>new RegExp((/^\d/.test(t)?'(?:^|[^\\d.])':TOWN.has(t)||t.length<2&&J.indexOf(t)<0?'(?:^|[^가-힣])':'')+[...t].map((c,i,a)=>{const j=J.indexOf(c),k=c.charCodeAt(0)-44032;return j>=0?`[${c}${ha(j*588)}-${ha(j*588+587)}]`:i===a.length-1&&k>=0&&k<11172&&k%28===0?`[${c}-${ha(k+27)}]`:c.replace(/[^\w가-힣]/g,'\\$&')}).join(gap));
// words that say little: they count for the order, not for what is found
const MAYBE=/^(?:20\d\d년?|일정|일정표|시험일정|대회일정|날짜|언제|기간|정보|모음|추천|종류|방법|하는법|가격|비용|신청|접수|예약|예매|사이트|후기|순위|올해|내년|이번주|이번|이번달|주말|하기|보기|도안|표|쓰는|쓰는법|뜨는|만드는|보는법|읽는법|되는법|법|곳|때|것)$/,CITY=/^(서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|제주)(?:특별자치도|특별자치시|특별시|광역시|시|도)$/;
// where a word is found, as written and else with spaces between its letters: in the items (rows), in what else there is (find/more.json) by name, near (with the line under it) or far (in all it says)
const test=raw=>{const x=flat(raw);if(seen[x])return seen[x];const m=/^\d\d?월$/.test(x)?[parseInt(x)]:{__proto__:null,봄:[3,4,5],여름:[6,7,8],가을:[9,10,11],겨울:[12,1,2]}[raw],first=/[ㄱ-ㅎ]/.test(x),thin=first||x.length<2,X=ex||[],
 go=r=>{const o={raw,r,rows:rows.map(e=>!!(m&&m.some(k=>`,${e.dataset.m},`.includes(`,${k},`))||zones[raw]&&zones[raw].includes(e.dataset.r)||r.test(first?e.nr??=flat(`${e.dataset.n} ${e.dataset.r}`):e.tx??=flat(e.dataset.t)))),name:X.map(y=>r.test(y.n)),near:X.map(y=>r.test(thin?y.n:y.a)),far:X.map(y=>!thin&&r.test(y.z))};o.any=[o.rows,o.near,o.far].some(a=>a.includes(true));return o};
 const all=g=>new RegExp(x.split('|').map(y=>rx(y,g).source).join('|'));      // 수필|에세이 is one word, written either way
 let o=go(all(''));if(!o.any&&x.length>2)o=go(all('[\\s·/,&-]*'));return seen[x]=o};
const both=p=>{const[a,b]=p.map(test);return a.rows.some((v,i)=>v&&b.rows[i])||a.near.some((v,i)=>(v||a.far[i])&&(b.near[i]||b.far[i]))};
// the words of a question: [those that must be there, the others]. One that nobody knows is taken apart: 두부요리 is 두부 and 요리
const parts=q=>{const as=x=>SAME[flat(x)]||(y=>y===x&&/..[시군구]$/.test(x)&&TOWN.has(flat(x.slice(0,-1)))?x.slice(0,-1):y)(x.replace(CITY,'$1')),all=SAME[flat(q.replace(/\s+/g,''))];let a=(all||q.trim().split(/\s+/).map(as).join(' ')).split(' ').filter(Boolean);
 a=a.flatMap(x=>{if(x.length<3||x.length>36||/[ㄱ-ㅎ|]/.test(x)||MAYBE.test(x)||test(x).any)return[x];let b=null;for(let i=1;i<x.length;i++){const p=[x.slice(0,i),x.slice(i)].map(as),w=Math.min(i,x.length-i),y=p.filter(z=>!MAYBE.test(z));if((!b||w>b.w)&&y.length&&y.every(z=>test(z).any)&&(y.length<2||both(y)))b={w,p}}return b?b.p.flatMap(z=>z.split(' ')):[x]});
 const two=f=>{const m=a.filter(x=>!f(x));return m.length?[m,a.filter(f)]:null};return two(x=>MAYBE.test(x)||PLAIN.has(flat(x)))||two(x=>MAYBE.test(x))||[a,[]]};      // PLAIN: what all of the site is about (마라톤), it says no more than they do
// Each result can tell us its best partial match. Avoid trying every subset of a pasted sentence.
// Keep ties in query order, as before: most words, most letters, earliest combination.
function partial(M){
 let best=[],letters=0;
 const consider=matched=>{
  if(!matched.length||matched.length<best.length)return;
  const size=matched.reduce((n,o)=>n+o.raw.length,0);
  if(matched.length===best.length){
   if(size<letters)return;
   if(size===letters){
    const i=matched.findIndex((o,k)=>o!==best[k]);
    if(i<0||M.indexOf(matched[i])>M.indexOf(best[i]))return
   }
  }
  best=matched;letters=size
 };
 rows.forEach((_,i)=>consider(M.filter(o=>o.rows[i])));
 (ex||[]).forEach((y,j)=>{
  const possible=M.filter(o=>o.near[j]||o.far[j]);
  if(!possible.length||possible.length<best.length)return;
  const near=possible.filter(o=>o.near[j]);
  consider(near);
  if(possible.length>near.length)for(const line of y.w.split('\n')){
   const s=flat(line);
   consider(possible.filter(o=>o.near[j]||o.r.test(s)))
  }
 });
 return best
}
// everything that has all these words; for the longer texts in one line of them
const pick=S=>{const r=rows.map((e,i)=>S.every(o=>o.rows[i])),m=(ex||[]).map((y,j)=>{if(S.every(o=>o.name[j]))return[3];if(S.every(o=>o.near[j]))return[2];if(!S.every(o=>o.near[j]||o.far[j]))return 0;const l=y.w.split('\n').find(l=>{const f=flat(l);return S.some(o=>o.r.test(f))&&S.every(o=>o.near[j]||o.r.test(f))});return l?[1,l]:0});return{S,r,m,n:r.includes(true)||m.some(Boolean)}};
let campSearch;
//]
//[ data-camp=
// The price bands use the same lowest listed overnight rate as t/price/ (moneys in build_site.py).
// A city in the name of a section or an operator is not the location of a campsite.
const campCost=t=>Math.min(...Array.from(t.matchAll(/(\d+)만\s?(\d{1,2},\d{3}|\d{4})?|(\d{1,3},\d{3})/g),
 ([,a,b,c])=>+(a||0)*10000+Number((b||c||'0').replace(',',''))));
const campNight=(v,s,d)=>{const date=iso(d),md=date.slice(5),[a,b]=v.season||[];
 if(v.paused||v.until>=date||v.closedDates?.includes(date)||v.closed?.includes(d.getDay()))return false;
 if(a)return a<=b?md>=a&&md<=b:md>=a||md<=b;
 // For a recurring booking season, the announcement month precedes the month of the stay.
 return !(s?.mon&&s.every?.month)||s.every.month.includes((d.getMonth()+12-s.mon)%12+1)
};
if(KEY==='camping'&&flt&&$('[data-camp]'))campSearch=()=>{
 const cheap=/저가|저렴(?:한|하게)?|(?<!비)싼(?:곳)?|가성비|가격순|요금순/;
 const amount=/(\d+)\s*만(?:\s*(\d,?\d{3}|\d천))?\s*원|(\d{1,3},\d{3}|\d{4,})\s*원/;
 const pet=/반려견|반려동물|애견|강아지|애완견/;
 const when=/(?:(20\d\d)\s*년\s*)?(\d{1,2})\s*월(?:\s*(\d{1,2})\s*일)?/;
 let q=F.q.trim().replace(/(20\d\d)-(\d\d)-(\d\d)/,'$1년 $2월 $3일').replace(/서울\s*근교/,'수도권')
  .replace(/([가-힣]+)에서(?=\s|$)/g,(s,w)=>TOWN.has(flat(w))||zones[w]?w:s);
 const price=amount.exec(q),low=cheap.test(q),dog=pet.test(q)||F.x==='dog';
 const date=when.exec(q)||(F.m&&when.exec(F.m+'월'));
 const area=/^[가-힣]{2,7}\s*(?:캠핑장?|야영장)$/.test(q);
 if(!price&&!low&&!dog&&!date&&!area)return null;
 if(/박람회|고카프/.test(q))return null;
 let min=0,max=Infinity;
 if(price){
  const [,a,b,c]=price,v=+(a||0)*10000+Number((b||c||'0').replace(',','').replace('천','000'));
  const op=q.slice(price.index+price[0].length).match(/^\s*(대|이하|미만|아래|이상|초과|까지|부터)/)?.[1];
  if(op==='대'){min=v;max=v+9999}
  else if(op==='이하'||op==='까지')max=v;
  else if(op==='미만'||op==='아래')max=v-1;
  else if(op==='이상'||op==='부터')min=v;
  else if(op==='초과')min=v+1;
  else min=max=v;
  q=q.slice(0,price.index)+' '+q.slice(price.index+price[0].length).trimStart().slice(op?.length||0);
 }
 let day=null;
 if(date){
  const [,y,m,d]=date;
  day=new Date(+y||T.getFullYear(),m-1,+d||1);
  if(!y&&(d?day<T:mi(day)<mi(T)))day.setFullYear(day.getFullYear()+1);
  if(day.getMonth()+1!==+m||d&&day.getDate()!==+d)return null;
  q=q.replace(when,' ');
 }
 q=q.replace(cheap,' ').replace(pet,' ').replace(/(동반|함께|가능한?|1박|숙박|휴무|야영장|캠핑장?)(?=\s|$)/g,' ');
 const [words]=parts(q),regions=words.filter(x=>Object.hasOwn(zones,x)||rows.some(e=>e.dataset.r===x));
 if(!dog&&!price&&!low&&!regions.length&&!date?.[3])return null;
 const checks=words.filter(x=>!regions.includes(x)&&!MAYBE.test(x)&&!PLAIN.has(flat(x))).map(test);
 const days=!day?[]:date[3]?[day]:Array.from({length:new Date(day.getFullYear(),day.getMonth()+1,0).getDate()},(_,j)=>new Date(day.getFullYear(),day.getMonth(),j+1));
 const own=new Map(rows.map(e=>[e,0])),off=[],r=rows.map((e,i)=>{
  const {dataset:b}=e,v=e.camp??=JSON.parse(b.camp||'{}');
  if(b.k==='fair'||regions.length&&!regions.some(x=>(zones[x]||[x]).includes(b.r)))return false;
  if(dog&&!b.x?.split(' ').includes('dog')||!checks.every(x=>x.rows[i]))return false;
  if(price||low){
   const cost=campCost(dog&&v.dogFee||v.fee||'');
   if(!Number.isFinite(cost)||cost<min||cost>max)return false;
   own.set(e,-cost)
  }
  if(day&&!days.some(d=>campNight(v,e.s,d))){if(date[3]&&v.closedDates?.includes(iso(day)))off.push(b.n);return false}
  return true
 });
 return {camp:true,dog,price:!!(price||low),day,month:day&&!date[3],off,r,own}
};
//]
//[ class="flt"
// A typed or pasted title should still work when one of its words is a filter or a synonym.
const titleKey=t=>t.toLowerCase().normalize('NFC').replace(/\s+/g,'');
const namedItem=(e,terms)=>terms.every(o=>o.r.test(e.nm??=flat(e.dataset.n+' '+(e.dataset.alias||''))))
const ask=()=>{
 if(!F.q.trim())return null;
 const title=titleKey(F.q),exact=ex?.some(y=>y.title===title);
 if(!exact){const c=campSearch?.();if(c)return c}
 const[M,O]=parts(F.q).map(a=>a.map(test));let R=pick(M);
 if(exact)ex.forEach((y,j)=>{if(y.title===title){R.m[j]=[4];R.n=true}});
 if(!R.n&&M.length>1){const hit=partial(M);if(hit.length)R={...pick(hit),part:1}}
 // one word that is nowhere: what begins like it, else what ends like it (감자탕: 감자, 탕수육: 수육)
 if(!R.n)for(const{raw:x}of M){if(x.length<3||x.length>36||/[ㄱ-ㅎ|\w]/.test(x))continue;let g;for(let i=x.length-1;i>1&&!g;i--)g=[x.slice(0,i),x.slice(-i)].map(test).find(o=>o.any);if(g){R={...pick([g]),part:1};break}}
 const at=[...R.S,...O].map(o=>o.raw).filter(x=>rows.some(e=>e.dataset.r===x));R.O=O;R.own=new Map(rows.map((e,i)=>[e,R.r[i]?(at.length&&!at.includes(e.dataset.r)?-3:0)+(namedItem(e,R.S)?4:R.S.every(o=>o.r.test(e.hd??=flat(e.dataset.t.split('‖')[0])))?2:0)+O.filter(o=>o.rows[i]).length/2:0]));return R};
// what the site has besides the items: guides, tools, themes, dishes, books (find/more.json, read when something is typed)
let moreState='idle',moreNote;
function retryMore(){
 if(moreState!=='failed')return;
 moreState='idle';show()
}
async function loadMore(){
 moreState='loading';
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),15000);
 try{
  const r=await fetch('more.json',{signal:controller.signal});
  if(!r.ok)throw Error('Search data unavailable');
  const groups=await r.json();
  ex=groups.flatMap(([g,u,L])=>L.map(([h,n,s,w,d,b,terms=''])=>({g,u,h,t:n,title:titleKey(n),s,w:w||'',d,b:b||0,n:flat(n),a:flat(n+' '+s+' '+terms),z:flat(w||'')})));
  moreState='ready';seen=Object.create(null);asked=null
 }catch{moreState='failed'}
 finally{clearTimeout(timeout)}
 show()
}
function moreStatus(active,count){
 const failed=moreState==='failed';
 if(!active||count&&!failed){if(moreNote)moreNote.hidden=true;return}
 if(!moreNote){
  const note=el('p');note.setAttribute('role','status');
  moreNote=el('div',{className:'pkg',id:'moreStatus'},note,
   el('button',{type:'button',className:'btn',textContent:'다시 불러오기',onclick:retryMore}));
  $('#part').before(moreNote)
 }
 moreNote.hidden=false;
 $('p',moreNote).textContent=failed?'안내와 도구를 불러오지 못해 일부만 검색했어요.':'안내와 도구도 찾고 있어요.';
 $('button',moreNote).hidden=!failed
}
if(xt)addEventListener('online',retryMore);
// Pinned articles live on the device. They must also be findable with no query or no network.
function savedArticles(){
 const q=flat(F.q.trim()),articles=pins(),filtered=F.x||F.y||F.s||F.m||F.r;
 const match=([path,title])=>!q||flat(title).includes(q)||
   (res?.S?.length&&res.S.every(term=>term.r.test(flat(title))));
 const hits=filtered?[]:articles.filter(match);
 if(F.o==='name')hits.sort((a,b)=>a[1].localeCompare(b[1],'ko'));
 xt.replaceChildren();xt.hidden=!hits.length;
 if(hits.length)xt.append(el('h2',{className:'gh'},'저장한 글 ',el('small',{textContent:hits.length+'개'})),
   el('ul',{},...hits.map(([path,title])=>el('li',{},el('a',{href:up+path,textContent:title})))));
 return hits.length
}
function wide(){if(!xt||!res){if(xt)xt.hidden=true;return 0}
 if(!ex){xt.hidden=true;if(moreState==='idle')loadMore();return 0}
 if(res.camp){xt.hidden=true;return 0}
 const{S,m,O}=res,at=f=>Math.min(.9,Math.max(0,Math.min(...S.map(o=>{const p=f.search(o.r);return p<0?99:p})))/50),cut=s=>{const p=S.map(o=>flat(s).search(o.r)).filter(p=>p>=0),i=p.length?Math.min(...p):0;return s.length<80?s:(i>24?'…'+s.slice(i-24,i+56):s.slice(0,80))+'…'},by={};
 m.forEach((v,j)=>{if(!v)return;const y=ex[j],[k,l]=v;(by[y.g]=by[y.g]||[]).push([k===4?100:y.b+(k===3?3-at(y.n):k===2?2:y.d===0?1-at(flat(l)):1),O.filter(o=>o.near[j]).length,y,k===1&&y.d!==0?cut(l.split('|').map((c,i)=>c&&(i&&y.d&&y.d[i]?y.d[i]+' '+c:c)).filter(Boolean).join(' · ')):y.s])});
 // Break a tie in favour of a matching phrase at the start of the title.
 const prefix=titleKey(F.q),w=x=>x[0]+x[1]*.4
 const rank=(a,b)=>w(b)-w(a)||Number(b[2].title.startsWith(prefix))-Number(a[2].title.startsWith(prefix))
 const G=Object.entries(by).map(([g,L])=>[g,L.sort(rank)]).sort((a,b)=>rank(a[1][0],b[1][0]));
 xt.replaceChildren(...G.flatMap(([g,L])=>{const li=L.map(([,,y,s],i)=>el('li',{hidden:i>3&&L.length>5},el('a',{href:y.u+y.h,textContent:y.t}),el('small',{textContent:s})));
  return[el('h2',{className:'gh'},g+' ',el('small',{textContent:L.length+'개'})),el('ul',{},...li),...(L.length>5?[el('button',{type:'button',className:'btn',textContent:L.length-4+'개 더 보기',onclick(){li.forEach(x=>x.hidden=false);this.remove()}})]:[])]}));xt.hidden=!G.length;return G.length?1:0}
function revealFilters(){
 for(const button of $$('.opts button[aria-pressed=true]',flt)){
  const row=button.parentNode
  if(row.scrollWidth<=row.clientWidth)continue
  const r=row.getBoundingClientRect(),b=button.getBoundingClientRect()
  if(b.left<r.left+8||b.right>r.right-8)row.scrollLeft+=(b.left+b.right-r.left-r.right)/2
 }
}
function show(){const z=F.r&&$$('select[data-f="r"] option',flt).find(o=>o.value===F.r),zone=z&&z.dataset.in?z.dataset.in.split(','):[F.r],set=['s','m','r','st','x','y'].some(k=>F[k]);let c=0;if(asked!==F.q||campSearch&&F.q){asked=F.q;res=ask();order()}
//]
//[ data-camp=
 if(campSearch){
 const note=$('#camp-note')||el('p',{id:'camp-note',className:'sub'});
 if(!note.parentNode)$('#part').before(note);
 const dog=res?.dog||F.x==='dog'
 note.hidden=!(dog||res?.price||res?.day);
 note.replaceChildren();
 if(dog)note.append(el('a',{href:'../t/dog/',className:'lk',textContent:'반려견 크기와 구역 조건 비교'}),' · 캠핑장마다 달라요. ');
 $('.srt button').textContent=res?.price?'낮은 요금순':'날짜순';
 if(res?.camp){
  const {day,month,off,price}=res;
  if(price)note.append(el('a',{href:'../t/price/',className:'lk',textContent:'1박 최저 요금'}),' 기준이에요. 요일과 자리에 따라 달라요. ');
  if(day)note.append((month?day.getMonth()+1+'월':dt(day))+(off.length?' '+off.join(', ')+' 휴무. ':' 숙박 · '),
   el('a',{href:'../tool/'+(month?'':'#'+iso(day)),className:'lk',textContent:'예약일 확인'}),' · 빈자리는 예약처에서 확인하세요.');
 }
 for(const e of rows)if(e.dataset.camp&&(e.camp??=JSON.parse(e.dataset.camp)).dogFee){
  const slot=$$('.fx > *',e).find(x=>x.textContent.startsWith('요금 '));
  if(slot){slot.base??=slot.textContent;slot.textContent=res?.dog||F.x==='dog'?'요금 '+e.camp.dogFee:slot.base}
 }
 }
//]
//[ class="flt"
 rows.forEach((e,i)=>{const s=e.r?e.r.c:'always',ok=(!res||res.r[i])&&(!F.x||` ${e.dataset.x} `.includes(` ${F.x} `))&&(!F.y||` ${e.dataset.y} `.includes(` ${F.y} `))&&(!F.s||e.dataset.k===F.s)&&(!F.m||`,${e.dataset.m},`.includes(`,${F.m},`)||!!(e.r&&e.r.d&&e.s.k!=='event'&&e.r.d.getMonth()+1===+F.m&&e.r.c!=='past'))&&(!F.r||zone.includes(e.dataset.r))&&(!F.st||(F.st==='saved'?saved.includes(e.dataset.id):s===F.st));e.hidden=!ok;if(ok)c++});
 const kept=F.st==='saved',extra=kept?savedArticles():0,bar=$('.res');
 const lone=!kept&&wide()&&!c&&!set;bar.hidden=$('#list').hidden=lone;$('#part').hidden=!(res&&res.part&&(c||lone));
 // A mention in a long article should not come before the event itself.
 const list=$('#list')
 const named=!kept&&!xt.hidden&&c>0&&c<=4&&!res.part&&!res.m.some(v=>v&&v[0]>=3)&&
  rows.some(e=>!e.hidden&&namedItem(e,res.S))
 const after=named?list:kept?bar:null
 if(after){if(xt.previousElementSibling!==after)after.after(xt)}
 else if(xt.nextElementSibling!==bar)bar.before(xt)
 $('.srt',bar).hidden=kept&&!c;
 const count=$('#n'),unit=count.nextSibling;
 const partialData=!!(xt&&!kept&&res&&!ex);
 moreStatus(partialData,c);
 count.parentElement.hidden=partialData&&!c;
 if(unit?.nodeType===3){count.dataset.unit??=unit.nodeValue;unit.nodeValue=extra?'개':count.dataset.unit}
 count.textContent=c+extra;$('#rst').hidden=!F.q&&!set;$('#none').hidden=c+extra>0||lone||partialData;$('#none').textContent=kept&&!saved.length&&!pins().length?'아직 저장한 것이 없어요. 목록에서 책갈피를 누르면 여기에 모여요.':res&&!set?'찾은 것이 없어요. 낱말을 줄이거나 바꿔 보세요.':'조건에 맞는 것이 없어요. 조건을 하나씩 풀어 보세요.';
 $('#q').value!==F.q&&($('#q').value=F.q);$$('[data-f]',flt).forEach(b=>b.setAttribute('aria-pressed',(F[b.dataset.f]||'')===b.dataset.v));$$('select[data-f]',flt).forEach(x=>x.value=F[x.dataset.f]||'');
 revealFilters()
 $$('.srt button').forEach(b=>b.setAttribute('aria-pressed',(F.o||'')===b.dataset.v));
 $$('.tabs a').forEach(a=>a.dataset.t===(F.st==='saved'?'my':'find')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const p=new URLSearchParams();for(const k in F)if(F[k])p.set(k,F[k]);try{history.replaceState(null,'',location.pathname+(p+''?'?'+p:''))}catch{}}
if(flt){const p=new URLSearchParams(location.search);F={};for(const k of['q','x','y','s','m','r','st','o'])F[k]=p.get(k)||'';const u=$('#list'),own=e=>res?res.own.get(e):0;let idle=0;order=()=>{const day=e=>{const h=held(e.s);return h&&D(h[1])>=T?n(D(h[0])):1e5};u.append(...(F.o==='day'?[...rows].sort((a,b)=>day(a)-day(b)||key(a.r)-key(b.r)):F.o==='name'?[...rows].sort((a,b)=>nick(a).localeCompare(nick(b),'ko')):sorted([...rows]).sort((a,b)=>own(b)-own(a))))};
 const toggle=$('#all-filters')
 toggle.hidden=false
 toggle.onclick=()=>{
  const open=flt.classList.toggle('expanded')
  toggle.setAttribute('aria-expanded',open)
  toggle.firstChild.textContent=open?'조건 접기':'조건 펼치기'
  if(!open)revealFilters()
 }
 addEventListener('resize',revealFilters)
 $('.srch',flt).addEventListener('submit',e=>{
  e.preventDefault()
  // Enter can arrive before the delayed search. Only move focus on an explicit submission.
  clearTimeout(idle)
  F.q=$('#q').value
  if(moreState==='failed')moreState='idle'
  show()
  const results=$('#results')
  results.focus({preventScroll:true})
  if(thin.matches||results.getBoundingClientRect().top<80)results.scrollIntoView({block:'start'})
 })
 $('#q').addEventListener('input',e=>{clearTimeout(idle);const q=e.target.value;idle=setTimeout(()=>{F.q=q;show()},ex?120:0)});
 flt.addEventListener('click',e=>{const b=e.target.closest('button[data-f]');if(b){F[b.dataset.f]=b.dataset.v;show()}});flt.addEventListener('change',e=>{if(e.target.matches('select')){F[e.target.dataset.f]=e.target.value;show()}});
 $$('.srt button').forEach(b=>b.onclick=()=>{F.o=b.dataset.v;order();show()});$('#rst').onclick=()=>{for(const k in F)if(k!=='o')F[k]='';show()};show();if(p.has('find'))$('#q').focus();refind=()=>{order();show()}}
//]
//[ id="my"
// the reader's own list (my/): what to do, what is signed up for, what will come round again, what is over
const my=$('#my');if(my){const pool=$('#pool'),by={},say=$('.mt p'),got=$('#got');for(const e of rows)by[e.dataset.id]=e;
 // Prefer the first value the reader saved. Older saved lists start on their first visit here.
 const changes=$('#changes',my),changeList=$('ul',changes);
 const differences=()=>{
  const seed=saved.filter(i=>by[i]&&!mine[i]?.watch);
  if(seed.length)keep(()=>{for(const i of seed)if(saved.includes(i)&&!mine[i]?.watch)mark(i,{watch:terms(by[i])})});
  changeList.replaceChildren();
  for(const i of saved){
   const row=by[i],was=mine[i]?.watch;
   if(!row||!was||typeof was!=='object')continue;
   const now=terms(row),lines=el('div');
   for(const name of new Set([...Object.keys(was),...Object.keys(now)])){
    if(was[name]===now[name])continue;
    lines.append(el('p',{},el('b',{textContent:name+' '}),el('del',{textContent:was[name]||'정보 없음'}),' → ',el('strong',{textContent:now[name]||'확인 필요'})))
   }
   if(!lines.childElementCount)continue;
   const confirm=el('button',{type:'button',className:'lk',textContent:'확인했어요'});
   confirm.onclick=()=>{
    if(!note(i,{watch:now}))return;
    differences();
    ($('button',changes)||$('[data-go=cal]',my))?.focus({preventScroll:true})
   };
   const li=el('li',{},el('a',{href:link(row),textContent:nick(row)}),lines);
   if(row.hasAttribute('data-i'))li.append(el('a',{href:'../c/'+i+'/'+i+'.ics',download:i+'.ics',textContent:'새 달력 받기'}));
   li.append(confirm);changeList.append(li)
  }
  changes.hidden=!changeList.childElementCount
 };
 const hash=()=>((location.hash.match(/^#l=([\w.*-]+)$/)||[])[1]||'').split('.').filter(x=>by[x.replace('*','')]);let sent=hash();
 const field=(i,k,p)=>{const x=el('input',{value:(mine[i]||{})[k]||'',maxLength:90,...p});x.setAttribute('aria-label',p.placeholder||'가는 날');x.dataset.field=k;
  const store=()=>{const ok=note(i,{[k]:x.value.trim()});x.toggleAttribute('data-unsaved',!ok);if(ok&&k==='w')redraw()};
  x.addEventListener(k==='w'?'change':'input',store);return x};
 const more=(e,i)=>{if($('.ctl',e)){
  for(const x of $$('.ctl [data-field]',e))if(document.activeElement!==x&&!x.hasAttribute('data-unsaved'))x.value=mine[i]?.[x.dataset.field]||'';
  return
 }const d=$('.did',e),c=el('div',{className:'ctl'});d.before(c);c.append(d,field(i,'w',{type:'date',className:'when'}),field(i,'r',{className:'rec',placeholder:my.dataset.rec+(my.dataset.eg?` (예: ${my.dataset.eg})`:'')}),field(i,'m',{className:'memo',placeholder:'메모'}))};
 redraw=()=>{states();const p={todo:[],done:[],wait:[],past:[]},when={};$$('.got .rows',my).forEach(u=>pool.append(...u.children));$$('[data-g] .rows',my).forEach(u=>pool.append(...u.children));
  for(const i of saved){const e=by[i];if(!e)continue;more(e,i);const m=mine[i]||{},b=$('.st b',e),u=$('.st span',e)||b.after(' ',el('span'))||$('.st span',e);if(!e.r){b.textContent=e.was??=b.textContent;u.textContent=''}let g='todo',a=m.a&&m.a!==1?m.a:'',z=m.z||a;
   if(a){const l=(e.s||{}).n||((e.s||{}).d?[e.s.d]:[]),x=!l.some(x=>x[0]===a)&&l.find(x=>Math.abs(D(x[0])-D(a))<40*864e5);if(x){when[i]=`${md(D(a))}에서 날짜가 바뀌었어요`;a=x[0];z=x[1]||a;note(i,{a,z:z!==a?z:0})}}      // moved since it was noted
   const w=a||(m.a?m.w:'');
   if(e.r&&e.r.off)g=m.a?'todo':'wait';
   else if(m.a){g=w&&D(a?z:w)<T?'past':'done';e.classList.remove('open','next','past','always','hot','same');e.classList.add(g==='past'?'past':'next',...(w?['same']:[]));if(w&&g==='done'&&n(D(w))<=1)e.classList.add('hot');b.textContent=!w?$('.did span',e).textContent:g==='past'?'지남':a&&goes(i)&&D(w)<T?'지금':D(w)<=T?'오늘':dd(n(D(w)));u.replaceChildren(el('span',{textContent:when[i]||(a&&goes(i)?`${dt(goes(i))}까지`:w?dt(D(w)):'가는 날을 적어 두세요')}))}
   else if(e.r&&e.r.c==='past')g='wait';
   const lk=!m.a&&e.r&&!e.r.w&&!e.r.off&&D((e.s||{}).lk);if(lk&&(g==='wait'||e.r.c==='next'))u.append(' ',el('span',{className:'lk2',textContent:n(lk)>0?`${md(lk)}부터 확인`:'지금 확인할 때'}));
   $('.when',e).hidden=!!a||g==='todo'||g==='wait'||e.dataset.e==='day';const rd=$('.rd',e);if(rd)rd.hidden=g!=='done';p[g].push([w?+D(w):e.r&&e.r.d?+e.r.d:9e15,e])}
  for(const g in p){const s=$(`[data-g=${g}]`,my);s.hidden=!p[g].length;$('h2 small',s).textContent=p[g].length;$('.rows',s).append(...p[g].sort((x,y)=>g==='past'?y[0]-x[0]:g==='todo'?key(x[1].r)-key(y[1].r):x[0]-y[0]).map(x=>x[1]))}
  const new_=sent.map(x=>x.replace('*','')).filter(i=>!saved.includes(i));got.hidden=!new_.length;if(new_.length){$('p',got).textContent=`보내온 목록에 ${new_.length}개가 있어요.`;$('.rows',got).append(...new_.map(i=>by[i]))}
  differences();
  const k=saved.filter(i=>by[i]).length;$('#mynone').hidden=k>0||new_.length>0;$('#mt').hidden=!k};
 const clear=()=>{sent=[];try{history.replaceState(null,'',location.pathname)}catch{}redraw()};addEventListener('hashchange',()=>{sent=hash();redraw()});
 const[add,shut]=$$('button',got).filter(b=>!b.closest('.row'));add.onclick=e=>{
  let added=false;
  if(!keep(()=>{for(const x of sent){
   const i=x.replace('*','');if(saved.includes(i))continue;
   saved.push(i);mark(i,{watch:terms(by[i])});added=true;if(x!==i){const h=held(by[i].s);mark(i,{a:h?h[0]:1,z:h&&h[1]!==h[0]?h[1]:0})}
  }}))return;
  if(added)savedAction(e);
  paint();clear()
 };shut.onclick=clear;
 $('[data-go=send]').onclick=()=>{const u=location.href.split('#')[0]+'#l='+saved.filter(i=>by[i]).map(i=>i+(signed(i)?'*':'')).join('.');if(navigator.share)navigator.share({title:document.title,url:u}).catch(()=>{});else navigator.clipboard?.writeText(u).then(()=>say.textContent='목록 주소를 복사했어요. 나에게 보내 두거나 친구에게 주세요.')};
 // the files of the items, put together: they carry the reminders. What is signed up for needs only its day
 $('[data-go=cal]').onclick=async()=>{const a=saved.filter(i=>by[i]&&'i'in by[i].dataset),t=(await Promise.all(a.map(i=>fetch(`../c/${i}/${i}.ics`).then(r=>r.ok?r.text():'').catch(()=>'')))).flatMap((t,k)=>(t.match(/BEGIN:VEVENT[^]*?END:VEVENT/g)||[]).filter(v=>!signed(a[k])||/UID:.*-day-/.test(v)));
  if(!t.length){say.textContent='아직 넣을 날짜가 없어요. 날짜가 나오면 다시 눌러 주세요.';return}
  el('a',{href:URL.createObjectURL(new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//gadeul//KO','CALSCALE:GREGORIAN',...t,'END:VCALENDAR',''].join('\r\n')],{type:'text/calendar'})),download:'my.ics'}).click();const k=t.filter(v=>/UID:.*-look-/.test(v)).length,q=t.length-k;say.textContent=`${[q&&`날짜 ${q}개`,k&&`‘열렸는지 보는 날’ ${k}개`].filter(Boolean).join('와 ')}를 파일로 만들었어요. 파일을 열면 캘린더에 알림과 함께 들어가요.`};
 redraw()}
//]
$$('.yt li').forEach(x=>+x.dataset.m===T.getMonth()+1&&x.classList.add('now'));
// one item: put today on the line of dates
const tl=$('.tl[data-now]');if(tl){const li=$$('li',tl);li.forEach(x=>D(x.dataset.d)<T&&x.classList.add('was'));
 if(!li.some(x=>n(D(x.dataset.d))===0)){const at=li.find(x=>D(x.dataset.d)>T);if(at&&at!==li[0])at.before(el('li',{className:'today'},'오늘',el('b',{textContent:dt(T)})))}}
//[ id="cal"
// calendar
const cal=$('#cal');if(cal){const ev=JSON.parse(cal.textContent).map(([a,b,t,h,c,w])=>({a:D(a),b:D(b),t,h,c,w})),rep=JSON.parse($('#rep').textContent),g=$('.g7.d'),ag=$('.agenda ul');let c='',y=T.getFullYear(),m=T.getMonth();
 const reset=$('#cal-reset'),title=$('.agenda h2');
 const groups=$$('.cb [data-group]');
 const locate=(date='')=>{
  const topic=groups.find(b=>b.dataset.v===c)?.dataset.group;
  const hash=(date||y+'-'+String(m+1).padStart(2,'0'))+(topic?':'+topic:'');
  try{history.replaceState(history.state,'','#'+hash)}catch{}
 };
 const lo=Math.min(mi(T),...ev.map(e=>mi(e.a))),hi=Math.max(mi(T)+11,...ev.map(e=>mi(e.b||e.a))),on=(e,d)=>+e.a===+d||e.b&&d>e.a&&d<=e.b&&(e.b-e.a<4.5*864e5||+d===+e.b),nth=(e,d)=>+d===+e.a?e.w:+d===+e.b?'마지막 날':`${Math.round((d-e.a)/864e5)+1}일째`;
 const of=(y,m)=>{const a=new Date(y,m,1),z=new Date(y,m+1,0),out=ev.filter(e=>(e.b||e.a)>=a&&e.a<=z);
  if(z>=T)for(const r of rep)for(let d=1;d<=z.getDate();d++){const x=new Date(y,m,d),s=r.every.swap||{};if(x>=T&&(Object.values(s).includes(iso(x))||!s[iso(x)]&&((r.every.day||[]).includes(d)||(r.every.weekday||[]).includes(x.getDay()))&&(!r.every.month||r.every.month.includes(m+1))))out.push({a:x,t:r.t,h:r.h,c:r.c,w:`${r.every.time?r.every.time+' ':''}${r.en} 시작`});if(x>=T&&(!r.every.month||r.every.month.includes(m+1)))for(const[k,t,w]of[...(r.every.to?[[r.every.to,r.every.to_time||'',r.en+' 마감']]:[]),...(r.every.then||[])])if(k===d)out.push({a:x,t:r.t,h:r.h,c:r.c,w:`${t?t+' ':''}${w}`})}
  return out.filter(e=>c===''||e.c===+c).sort((p,q)=>p.a-q.a)};
 const old=$('.agenda details'),lis=a=>a.map(e=>el('li',{className:'c'+e.c},(()=>{const l=el('a',{href:e.h});l.append(el('time',{textContent:(e.a.getFullYear()===y?'':e.a.getFullYear()+'년 ')+`${e.a.getMonth()+1}월 ${e.a.getDate()}일(${W[e.a.getDay()]})${e.b&&e.b>e.a?`~${e.b.getMonth()!==e.a.getMonth()?e.b.getMonth()+1+'월 ':''}${e.b.getDate()}일`:''}`}),el('b',{textContent:e.t}),el('span',{textContent:e.w}));return l})()));
 const list=(a,head)=>{const now=y*12+m===mi(T)&&a.some(e=>(e.b||e.a)>=T),p=now?a.filter(e=>(e.b||e.a)<T):[];$('.agenda .h2').textContent=head;ag.replaceChildren(...lis(a.filter(e=>!p.includes(e))));old.hidden=!p.length;old.open=false;$('summary',old).textContent=`지난 일정 ${p.length}개`;$('ul',old).replaceChildren(...lis(p))};
 const ahead=()=>{const out=[];for(let i=1;i<13&&out.length<6;i++){const k=y*12+m+i,x=Math.floor(k/12),z=k%12;out.push(...of(x,z).filter(e=>e.a>=new Date(x,z,1)))}return out.slice(0,6)};
 const jump=()=>{title.focus({preventScroll:true});title.scrollIntoView({block:'start'})};
 const draw=(day='')=>{const a=of(y,m),s=new Date(y,m,1),z=new Date(y,m+1,0);$('.cb h2').textContent=`${y}년 ${m+1}월`;const fut=a.filter(e=>(e.b||e.a)>=T).length;$('.cb p').innerHTML=z<T?`지난 일정 <b>${a.length}</b>개`:`남은 일정 <b>${fut}</b>개${a.length-fut?` · 지난 ${a.length-fut}개`:''}`;
  const[p,q]=$$('.cb .btn');p.disabled=y*12+m<=lo;q.disabled=y*12+m>=hi;$('span',p).textContent=`${(m+11)%12+1}월`;$('span',q).textContent=`${(m+1)%12+1}월`;
  let selected;const cells=[];for(let i=-s.getDay();i<z.getDate()+(6-z.getDay());i++){const d=new Date(y,m,i+1),o=d.getMonth()!==m,t=o?[]:a.filter(e=>on(e,d)),x=el('div',{className:'day'+(o?' out':d<T?' gone':'')+(+d===+T?' now':'')+(t.length?' has':'')},el('b',{textContent:o&&d.getDate()===1?`${d.getMonth()+1}월 1일`:d.getDate()}));
   const l=o?[]:a.filter(e=>e.b&&d>e.a&&d<e.b&&!t.includes(e));if(l.length&&!t.length)x.classList.add('has');
   if(t.length||l.length){x.append(el('span',{className:'n',textContent:t.length+l.length}),...t.slice(0,3).map(e=>el('a',{href:e.h,className:'c'+e.c},el('span',{},e.t,el('small',{textContent:nth(e,d)})))));if(t.length>3)x.append(el('small',{textContent:`+${t.length-3}개 더`}));if(l.length)x.append(el('small',{className:'on',textContent:`이어지는 것 ${l.length}개`}));const pick=el('button',{className:'cal-pick',type:'button'});
    const when=(y===T.getFullYear()?'':y+'년 ')+`${m+1}월 ${d.getDate()}일(${W[d.getDay()]})`;
    pick.setAttribute('aria-label',when+' 일정 '+(t.length+l.length)+'개 보기');
    pick.setAttribute('aria-controls','cal-list');pick.setAttribute('aria-pressed','false');
    if(+d===+T)pick.setAttribute('aria-current','date');
    const select=()=>{
     $$('.cal-pick[aria-pressed=true]',g).forEach(b=>b.setAttribute('aria-pressed','false'));
     pick.setAttribute('aria-pressed','true');list([...t,...l],when);
     reset.hidden=false;reset.textContent=(m+1)+'월 목록 보기';
     locate(iso(d));jump()
    };
    pick.onclick=select;x.append(pick);if(day===iso(d))selected=select
   }cells.push(x)}
  g.replaceChildren(...cells);const nx=y*12+m===mi(T)&&!fut?ahead():[];list(nx.length?[...a,...nx]:a,nx.length?'다음 일정':y*12+m===mi(T)&&fut?`${m+1}월에 남은 일정`:`${m+1}월 일정`);
  const ly=a.length||nx.length||z<T?[]:of(y-1,m);$('#calnone').hidden=a.length>0||nx.length>0;if(!a.length&&!nx.length){$('#calnone').textContent=ly.length?'이달 일정은 아직 확인하지 못했어요. 아래는 작년 이맘때 일정이에요.':'이 달에는 정리된 날짜가 없어요.';if(ly.length)list(ly,`${y-1}년 ${m+1}월에는`)}
  $$('.cb [data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===c));reset.hidden=true;
  if(selected)selected();else locate()
 };
 reset.onclick=()=>{draw();jump()};
 const openMonth=()=>{
  const h=location.hash.match(/^#(\d{4})-(0[1-9]|1[012])(?:-(\d{2}))?(?::([\w-]+))?$/);
  c=groups.find(b=>b.dataset.group===h?.[4])?.dataset.v||'';
  y=h?+h[1]:T.getFullYear();m=h?+h[2]-1:T.getMonth();
  draw(h?.[3]?h[0].slice(1,11):'')
 };
 addEventListener('hashchange',()=>{if(!location.hash||/^#\d{4}-/.test(location.hash))openMonth()});
 const[p,q]=$$('.cb .btn');const mv=k=>{const i=y*12+m+k;y=Math.floor(i/12);m=i%12;draw()};p.onclick=()=>mv(-1);q.onclick=()=>mv(1);$('.cb .more').onclick=()=>{y=T.getFullYear();m=T.getMonth();draw()};$$('.cb [data-v]').forEach(b=>b.onclick=()=>{c=b.dataset.v;draw()});openMonth()}
//]
// Recheck only at a published opening/closing instant, including a tab restored
// from the background. Do not reload the document or disturb an unfinished note.
const deadlines=$$('[data-s]').flatMap(e=>Object.values(e.s?.kst||{})).filter(ms=>ms>firstPaint).sort((a,b)=>a-b);
if(deadlines.length){
 let timer;
 const check=()=>{
  clearTimeout(timer);
  const ms=Date.now();
  if(deadlines[0]<=ms){
   while(deadlines[0]<=ms)deadlines.shift();
   T.setTime(ms);T.setHours(0,0,0,0);
   if($('#my'))syncSaved();
   else{
    states();sortRows();countRows();updateLists();refreshSaved();similar();
    if(F&&$('#q').value===F.q)refind()
   }
  }
  if(deadlines.length)timer=setTimeout(check,Math.min(2147483647,Math.max(1,deadlines[0]-Date.now())))
 };
 addEventListener('pageshow',check);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
 check()
}
// pages that were opened once open again without a connection (kit/sw.js); offline/ lists them
if('serviceWorker'in navigator&&location.protocol==='https:'&&!$('#kept'))addEventListener('load',()=>navigator.serviceWorker.register(document.documentElement.dataset.up+'sw.js').catch(()=>{}));
const kept=$('#kept');if(kept){$('#retry').onclick=()=>location.reload();
 // A network change during navigation must not interrupt the link just chosen.
 let retry;
 const cancel=()=>clearTimeout(retry);
 addEventListener('offline',cancel);
 addEventListener('pagehide',cancel);
 addEventListener('online',()=>{
  cancel();
  retry=setTimeout(()=>{if(navigator.onLine&&document.visibilityState==='visible')location.reload()},750)
 });
 (async()=>{const c=await caches.open('pages-1'),L=[];for(const q of (await c.keys()).reverse()){if(!q.url.endsWith('/')||q.url.includes('/offline/'))continue;const t=(await (await c.match(q)).text()).match(/<title>([^<]*)/);if(t)L.push([q.url,el('textarea',{innerHTML:t[1]}).value.replace(/ \| [^|]*$/,'')])}
 kept.append(...L.slice(0,40).map(([u,t])=>el('li',{},el('a',{href:u},el('b',{textContent:t})))))})().catch(()=>{})}
// opened from a folder instead of a server: a link to a folder has to name its index.html
if(location.protocol==='file:'){addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a&&a.protocol==='file:'&&a.pathname.endsWith('/'))a.pathname+='index.html'},true);$$('form[action$="/"]').forEach(f=>f.setAttribute('action',f.getAttribute('action')+'index.html'))}
// build_site.py --check opens pages with #check: which elements stick out of the screen?
if(location.hash==='#check'||window.name==='check')document.fonts.ready.then(()=>{const w=document.documentElement.clientWidth,bad=[];
 for(const e of $$('body *')){if(e.closest('.deco,.wrap,.opts,.fq,.line,.strip,.tick,.path,.scr,nav,.skip,.sr,svg,[hidden]')||getComputedStyle(e).position==='absolute'&&!e.textContent)continue;const r=e.getBoundingClientRect(),c=getComputedStyle(e);
  if(r.width&&(r.right>w+1||r.left<-1))bad.push(`${e.tagName.toLowerCase()}.${e.className} ${Math.round(r.right-w)}px: ${e.textContent.trim().slice(0,40)}`);
  else if(!e.children.length&&e.scrollWidth>e.clientWidth+2&&e.clientWidth&&c.overflowX==='visible'&&c.display!=='inline')bad.push(`inside ${e.tagName.toLowerCase()}.${e.className} +${e.scrollWidth-e.clientWidth}px: ${e.textContent.trim().slice(0,40)}`)}
 document.documentElement.dataset.bad=JSON.stringify(bad.slice(0,12))});
}
//[ data-show-through=
;(()=>{
 const refresh=()=>{
  const today=new Date(Date.now()+9*36e5).toISOString().slice(0,10)
  for(const el of document.querySelectorAll('[data-show-through]'))el.hidden=el.dataset.showThrough<today
  for(const list of document.querySelectorAll('[data-expiring-list]'))list.hidden=!list.querySelector('[data-show-through]:not([hidden])')
 }
 refresh()
 addEventListener('pageshow',refresh)
 document.addEventListener('visibilitychange',refresh)
})();
//]
//[ id="stay-filter"
;(()=>{
 const box=document.getElementById('stay-filter'),day=box.querySelector('#stay-day'),week=box.querySelector('#stay-week')
 const rows=document.querySelectorAll('#stay-prices tbody tr')
 const refresh=e=>{
  const sat=day.value==='토'
  week.parentElement.hidden=!sat
  if(!sat)week.value=''
  let count=0
  for(const row of rows){
   const weeks=row.dataset.saturdays
   row.hidden=!!(day.value&&weeks&&(!sat||!weeks.includes(week.value)))
   if(!row.hidden)count++
  }
  box.querySelector('[role=status]').textContent=count+'개 과정 · 빈방은 각 과정에서 확인하세요.'
  if(e.type==='change'&&e.isTrusted)document.dispatchEvent(new Event('hobby:tool'))
 }
 box.addEventListener('change',refresh)
 addEventListener('pageshow',refresh)
 refresh({});box.hidden=false
})();
//]
//[ href="../seosi/" aria-current="page"
;(()=>{
 const verse=document.querySelector('.vs.big li>p'),read=verse?.parentElement.querySelector('a[href$="&r"]');
 if(!read)return;
 const intro=document.createElement('div'),first=document.createElement('a');
 intro.id='line-start';intro.className='noprint';
 intro.textContent='시에서 원하는 줄을 누르면 그 줄부터 필사할 수 있어요.';
 first.href=read.href;first.textContent='첫 줄부터 필사하기';
 intro.append(first);verse.closest('.vs').before(intro);
 // Blank lines count in the sheet's position but not in its visible line number.
 let at=0,n=0;
 for(const node of [...verse.childNodes]){
  if(node.nodeName==='BR'){at++;continue}
  if(!node.textContent.trim())continue;
  const link=document.createElement('a');
  link.href=read.href+'&line='+at;link.className='poem-line';
  link.setAttribute('aria-label',(++n)+'번째 줄부터 필사 · '+node.textContent);
  node.replaceWith(link);link.append(node)
 }
})();
//]
//[ id="book-sheet"
;(()=>{
 const toolbar=document.getElementById('book-sheet'),paper=document.getElementById('book-paper'),choice=toolbar.querySelector('select');
 toolbar.hidden=false;
 const finish=()=>{document.body.classList.remove('printing-book');paper.hidden=true};
 addEventListener('afterprint',finish);
 toolbar.querySelector('button').onclick=()=>{
  const [title,writer]=paper.querySelectorAll('b');
  title.textContent=choice.value;writer.textContent=choice.selectedOptions[0]?.dataset.writer||'';
  paper.hidden=false;document.body.classList.add('printing-book');window.print()
 }
})();
//]

//[ id="season-cook"
;(()=>{
 const box=document.getElementById('season-cook'),m=new Date().getMonth()+1;
 if(!box)return;
 box.querySelector('h2 span').textContent=m+'월';
 for(const group of box.querySelectorAll('tbody'))group.hidden=+group.dataset.month!==m
})();
//]
//[ id="refunds"
;(()=>{
 const box=document.getElementById('refunds'),open=document.getElementById('refund-open'),past=document.getElementById('refund-past');
 if(!box||!open||!past)return;
 const filter=document.getElementById('refund-filter'),mine=document.getElementById('refund-saved');
 const rows=Array.from(box.querySelectorAll('tbody tr'),row=>({
  save:row.querySelector('button[data-id]'),
  row,times:[...row.querySelectorAll('time')],fees:[...row.cells[2].querySelectorAll('span:not(.nw)')]
 }));
 let timer;
 const refresh=()=>{
  const now=Date.now(),today=new Date(now+9*36e5),active=[],ended=[];
  for(const entry of rows){
   entry.row.hidden=mine.checked&&entry.save?.getAttribute('aria-pressed')!=='true';
   const left=entry.times.filter(t=>+t.dataset.deadline>now);
   entry.times.forEach((time,i)=>{
    const gone=+time.dataset.deadline<=now;
    time.querySelector('b').hidden=!gone;
    time.hidden=entry.fees[i].hidden=gone&&left.length>0
   });
   entry.cutoff=+(left[0]||entry.times.at(-1)).dataset.deadline;
   (left.length?active:ended).push(entry)
  }
  active.sort((a,b)=>a.cutoff-b.cutoff);
  ended.sort((a,b)=>b.cutoff-a.cutoff);
  for(const [panel,list] of [[open,active],[past,ended]]){
   const body=panel.querySelector('tbody');
   list.forEach(({row},i)=>{if(body.rows[i]!==row)body.insertBefore(row,body.rows[i]||null)});
   panel.hidden=!list.some(entry=>!entry.row.hidden)
  }
  const count=list=>list.filter(entry=>!entry.row.hidden).length;
  const left=count(active),done=count(ended),empty=document.getElementById('refund-empty');
  filter.querySelector('[role=status]').textContent=(mine.checked?'저장한 대회 중 ':'전체 대회 중 ')+'기한이 남은 '+left+'곳 · 마감이 빠른 순';
  empty.hidden=!!left;
  empty.textContent=mine.checked&&!done?'이 표에 저장한 대회가 없어요. 체크를 풀고 대회 이름 옆에서 저장하세요.':'환불 마감이 남은 대회가 없어요.';
  document.getElementById('refund-print').hidden=!left;
  box.dispatchEvent(new Event('refundchange'));
  document.getElementById('refund-asof').textContent='한국 시간 '+today.getUTCFullYear()+'년 '+(today.getUTCMonth()+1)+'월 '+today.getUTCDate()+'일 기준이에요. 마감 시각이 없으면 대회 공지를 확인하세요.';
  past.querySelector('summary span').textContent=done;
  clearTimeout(timer);
  timer=setTimeout(refresh,Math.min(864e5-(now+9*36e5)%864e5,active.length?active[0].cutoff-now:864e5)+10)
 };
 filter.hidden=false;
 for(const span of box.querySelectorAll('.refund-save'))span.hidden=false;
 mine.onchange=e=>{refresh();if(e.isTrusted)document.dispatchEvent(new Event('hobby:tool'))};
 // The shared save handler paints these controls before the filter runs.
 document.addEventListener('click',e=>{if(e.target.closest('#refunds button[data-id]'))refresh()});
 addEventListener('storage',e=>{if(e.key==='saved:running'||e.key===null)refresh()});
 refresh();
 addEventListener('pageshow',refresh);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
})();
//]
//[ data-plan-calendar
;(()=>{
 const scope=document.querySelector('[data-plan-calendar]');
 if(!scope)return;
 // Both reminders are deliberately set to 09:00 KST (= 00:00 UTC).
 // They never set the official deadline or upload the user's chosen date.
 const stamp=ms=>new Date(ms).toISOString().slice(0,10);
 const utc=day=>Date.parse(day+'T00:00:00Z');
 const literal=t=>t.replace(/[\\,;]/g,c=>'\\'+c).replace(/\r?\n/g,'\\n');
 const encoder=new TextEncoder();
 const fold=line=>{
  let out='',size=0;
  for(const ch of line){
   const n=encoder.encode(ch).length;
   if(size+n>75){out+='\r\n ';size=1}
   out+=ch;size+=n
  }
  return out
 };
 const setFile=(link,day,id)=>{
  if(link.dataset.ready===day)return;
  if(link.hasAttribute('href'))URL.revokeObjectURL(link.href);
  const d=day.replaceAll('-',''),title=literal(link.dataset.summary);
  const rows=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//gadeul//KO','CALSCALE:GREGORIAN',
   'BEGIN:VEVENT','UID:'+id+'-'+d+'@'+location.hostname,
   'DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+Z$/,'Z'),
   'DTSTART:'+d+'T000000Z','DTEND:'+d+'T001000Z','SUMMARY:'+title,
   'DESCRIPTION:'+literal(link.dataset.note),'TRANSP:TRANSPARENT',
   'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+title,'TRIGGER:PT0S','END:VALARM',
   'END:VEVENT','END:VCALENDAR',''];
  link.href=URL.createObjectURL(new Blob([rows.map(fold).join('\r\n')],{type:'text/calendar;charset=utf-8'}));
  link.dataset.ready=day
 };
 const alarms=[...scope.querySelectorAll('[data-remind]')],printButton=scope.querySelector('#refund-print');
 const help=()=>{scope.querySelector('#alarm-help').hidden=!alarms.some(link=>!link.closest('[hidden]'))};
 const input=scope.querySelector('input[type=date]'),download=scope.querySelector('#wh-download');
 if(printButton){printButton.onclick=()=>window.print();scope.addEventListener('refundchange',help)}
 let timer;
 const refresh=()=>{
  const now=Date.now();let until=864e5-now%864e5;
  alarms.forEach(link=>{
   const day=link.dataset.remind,left=utc(day)-now;
   link.hidden=left<=0;
   if(left>0){setFile(link,day,link.dataset.race);until=Math.min(until,left)}
  });
  if(printButton)help();
  if(input){
   input.min=stamp(now+864e5);
   const valid=/^\d{4}-\d{2}-\d{2}$/.test(input.value)&&input.validity.valid&&utc(input.value)>now;
   download.hidden=!valid;
   if(valid)setFile(download,input.value,'working-holiday');
   else if(download.hasAttribute('href')){
    URL.revokeObjectURL(download.href);
    download.removeAttribute('href');
    delete download.dataset.ready
   }
   scope.querySelector('#wh-warning').textContent=input.value&&!valid?'한국 시간으로 오전 9시가 지나지 않은 날짜를 골라 주세요.':''
  }
  clearTimeout(timer);timer=setTimeout(refresh,until+20)
 };
 if(input){
  input.closest('label').hidden=false;
  input.addEventListener('input',e=>{refresh();if(e.isTrusted)document.dispatchEvent(new Event('hobby:tool'))});
  input.addEventListener('change',refresh)
 }
 refresh();addEventListener('pageshow',refresh);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
})();
//]
//[ id="wh-ready"
;(()=>{
 const route=document.getElementById('wh-route');
 const switchRoute=e=>{
  const first=route.value==='first';
  document.getElementById('wh-first').hidden=!first;
  document.getElementById('wh-return').hidden=first;
  if(e?.type==='change'&&e.isTrusted)document.dispatchEvent(new Event('hobby:tool'))
 };
 route.addEventListener('change',switchRoute);
 addEventListener('pageshow',switchRoute);
 switchRoute();route.parentElement.hidden=false;
 const rows=[...document.querySelectorAll('#wh-ready input[type=checkbox]')];
 const msg=document.getElementById('wh-status'),key='wh-ready-417-v1';
 if(!msg)return;
 const show=()=>{msg.textContent=rows.filter(i=>i.checked).length+' / '+rows.length+'개 확인 · 체크만 이 기기에 저장돼요.'};
 const load=()=>{
  try{
   const checked=JSON.parse(localStorage.getItem(key)||'[]');
   for(const box of rows)box.checked=Array.isArray(checked)&&checked.includes(box.value);
   show()
  }catch{msg.textContent='이 기기에서 저장한 표시를 불러올 수 없어요.'}
 };
 rows.forEach(box=>box.addEventListener('change',e=>{
  if(e.isTrusted)document.dispatchEvent(new Event('hobby:tool'));
  try{
   localStorage.setItem(key,JSON.stringify(rows.filter(i=>i.checked).map(i=>i.value)));
   show();
   if(e.isTrusted&&box.checked)document.dispatchEvent(new Event('hobby:save'))
  }catch{msg.textContent='저장 공간을 쓸 수 없어 지금 화면에서만 체크돼요.'}
 }));
 load();addEventListener('storage',e=>{if(e.key===key||e.key===null)load()})
})();
//]

// How often pages are read, told to our own server and to nobody else (kit/SITE.md, 'Who reads the pages'). No cookie and no number for the reader:
// the day this device last opened the site stays here, only 'first time today' is sent. Whoever asks not to be tracked is not counted
{const h=document.documentElement,did={},ok=location.hostname.replace(/^www\./,'')==='yorisadeul.com'&&!navigator.webdriver&&navigator.doNotTrack!=='1'&&!navigator.globalPrivacyControl;
 const send=o=>{if(ok)try{fetch('https://stat.teamhyeok.com/s/'+h.dataset.key,{method:'POST',mode:'no-cors',credentials:'omit',keepalive:true,body:new URLSearchParams(o)}).catch(()=>{})}catch{}};
 const act=a=>{if(a&&!did[a]){did[a]=1;send({a})}};      // at most once of each kind for a page
 const view=()=>{const how=(performance.getEntriesByType('navigation')[0]||{}).type;if(!ok||how==='back_forward')return;
  let r='',f='',out=how!=='reload';try{r=new URL(document.referrer).hostname;if(r===location.hostname)out=false}catch{}
  try{const d=new Date().toDateString(),s=localStorage.getItem('seen');if(s!==d){localStorage.setItem('seen',d);f=s?'d':'dn'}}catch{}
  send({p:location.pathname,r:out?r:'',f:f+(out?'e':'')+(matchMedia('(pointer:coarse)').matches?'m':'')+(document.querySelector('base')?'x':'')})};
 document.prerendering?document.addEventListener('prerenderingchange',view,{once:true}):view();
 if(ok){
  // The writers know whether the change succeeded. These events have no data.
  for(const kind of ['save','did','tool'])document.addEventListener('hobby:'+kind,()=>act(kind));
  // Catch controls before a redraw detaches them. Ignore scripted clicks and restored fields.
  const on=(type,read)=>document.addEventListener(type,e=>{if(e.isTrusted)act(read(e.target))},true);
  on('click',target=>{
   const b=target.closest('a[href],button');if(!b)return;
   const is=s=>b.closest(s);
   if(is('[data-share],[data-go=send]'))return 'share';
   if(is('button[data-id],button[data-did],button[data-pin],#rless,#rmore'))return;
   if(is('.mp'))return 'map';
   if(is('a[download]'))return /\.ics$/i.test(b.download)||/\.ics$/i.test(b.pathname)?'cal':'';
   if(is('[data-go=cal],.cal-file,#ical,#ical2,#tocal,#co-alarm,.race-slots,#cancelCalendar')||b.protocol==='webcal:'||b.hostname==='calendar.google.com')return 'cal';
   if(is('button')&&is('.tool,.ck2'))return 'tool';
   if(is('.flt,.srt'))return 'find';
   if(is('main')&&!is('.sis,.kin')&&/^https?:$/.test(b.protocol)&&b.host!==location.host)return 'out'
  });
  const field=x=>x.closest('.tool')?'tool':x.closest('.flt,.srch,#guide-search,#row-search,#camp-area,#rfl')?'find':'';
  on('input',field);on('change',field);
  on('submit',x=>x.closest('.srch')?'find':'');
  // Embedded inside count.js only for a server supporting featureActions 1.
// No page path or field value is attached to an action. Never change views or the eight legacy counters.
{
 const path=location.pathname.replace(/index\.html$/,'');
 const steps=/^\/r\/[a-z0-9-]+-steps\/$/.test(path);
 const feature=steps||/^\/tool\/(checkout|race|compare|bag|doubles|cancel|school|submit|stay|topic|stitch)\/$/.test(path);
 const basic=h.dataset.key==='cooking'&&!steps&&/^\/r\/[a-z0-9-]+\/$/.test(path);
 const menu=h.dataset.key==='cooking'&&path==='/tool/menu/';
 if(basic||menu)document.addEventListener('hobby:portion',()=>act('portion'));
 if(feature||basic||menu){
  const start=()=>{if(feature)act('start')};
  const click=e=>{
   if(!e.isTrusted)return;
   const b=e.target.closest('button');
   if(!b||b.disabled||!b.closest('main')||b.closest('[data-share],[data-go],#co-alarm,.race-slots,#cancelCalendar'))return;
   if(b.matches('#pan-copy,#pan-missing,#rcp,#cp,#cart-copy,#msCopy,#fbCopy,#hxCopy,.psDocs button')){act('copy');return}
   if(b.matches('#prt,#submitPrint,#topicPrint,#hxPrint,#knPrint')){act('print');return}
   if(b.matches('[data-size]')){
    if(b.getAttribute('aria-pressed')!=='true'){start();act('portion')}
    return
   }
   if(b.matches('.ck2')){
    if(!b.classList.contains('k')){start();act('timer')}
    return
   }
   if(!feature||!b.closest('.tool'))return;
   start();
   if(b.id==='topicStart'&&b.textContent==='시간 재기')act('timer');
   if(b.id==='pan-next'&&!b.closest('[hidden]')&&document.querySelector('.pan-step:last-child:not([hidden])'))act('finish');
  };
  document.addEventListener('click',click,true);
  // The row is redrawn in the button's own handler. Read the progress as the click bubbles.
  if(path==='/tool/stitch/')document.addEventListener('click',e=>{
   if(!e.isTrusted||!e.target.closest('#knStep'))return;
   const meter=document.getElementById('knProgress');
   if(meter&&meter.value===meter.max)act('finish')
  });
  if(feature){
   const edit=e=>{
    const x=e.target;
    if(!e.isTrusted||!x.matches('input,select,textarea')||!x.closest('.tool'))return;
    start();
    if(e.type==='change'&&x.type==='checkbox'&&x.checked){
     const list=x.closest('#submitTasks,#race-list,#wh,.psDocs');
     if(list&&!list.querySelector('input[type=checkbox]:not(:checked)'))act('finish')
    }
   };
   document.addEventListener('input',edit,true);
   document.addEventListener('change',edit,true)
  }
 }
}

 }}
