// What stands between //[ and //] only goes into the pages that have the words after //[ (page() in build_site.py)
{
const T=new Date();T.setHours(0,0,0,0);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const D=s=>{if(!s)return null;const[a,b,c]=s.split('-');return new Date(a,b-1,c)},W='일월화수목금토';
const n=d=>Math.round((d-T)/864e5),nb=s=>s.replace(/ /g,'\u00a0'),md=d=>nb(`${d.getMonth()+1}월 ${d.getDate()}일(${W[d.getDay()]})`),dt=d=>(d.getFullYear()!==T.getFullYear()?d.getFullYear()+'년\u00a0':'')+md(d);
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,ymd=d=>`${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()}`,mi=d=>d.getFullYear()*12+d.getMonth();
const dd=k=>k===0?'오늘':k===1?'내일':`D-${k}`,dl=k=>k<=1?`${dd(k)}<u> 마감</u>`:`D-${k}`;
const again=(d,per)=>{const x=new Date(d);while(x<T)x.setFullYear(x.getFullYear()+per);return x};
const nextEvery=e=>{const out=[],s=e.swap||{};
 for(const w of e.weekday||[]){const x=new Date(T);x.setDate(x.getDate()+((w-x.getDay())+7)%7);while(e.month&&!e.month.includes(x.getMonth()+1))x.setDate(x.getDate()+7);out.push(x)}
 for(const m of e.day||[])for(let k=-1;k<13;k++){let x=new Date(T.getFullYear(),T.getMonth()+k,m);if(x.getDate()!==m||e.month&&!e.month.includes(x.getMonth()+1))continue;if(s[iso(x)])x=D(s[iso(x)]);if(x>=T){out.push(x);break}}
 return out.sort((a,b)=>a-b)[0]};
// of a monthly lottery: its last day while one can apply (x), then what follows in the same month (x, t: hour, w: what happens), else nothing; turn() in build_site.py
const turn=e=>{if(!e.to||e.month&&!e.month.includes(T.getMonth()+1))return null;const at=d=>new Date(T.getFullYear(),T.getMonth(),d),o=at(e.day[0]);if((D((e.swap||{})[iso(o)])||o)>T)return null;if(T.getDate()<=e.to)return{x:at(e.to)};const s=(e.then||[]).find(x=>x[0]>=T.getDate());return s&&{x:at(s[0]),t:s[1],w:s[2]}};
const near=d=>`${d.getMonth()+1}월 ${d.getDate()<11?'초':d.getDate()<21?'중순':'말'}쯤`;
// Same rules as status() in build_site.py. c: state, big and sub: what the reader sees, d: the day it is about, g: group on the first page, same: about the day itself, not about applying, go: open to applications though nobody says until when. x: when applying is likely to begin and to end
function st(s){
 if(s.off){const x=D(s.off[0]),a=s.n||(s.d?[s.d]:[]);if(!a.length||x>=T&&!a.some(y=>D(y[1]||y[0])>=T))return{c:'past',big:s.off[1],sub:dt(x)+nb('에는 열리지 않아요'),d:x,g:'',hot:x>=T,off:x>=T}}      // called off
 if(s.n){const shut=x=>x[3]&&D(x[3])<T,q=s.n.map(x=>({x,e:D(x[1]||x[0]),p:again(D(x[2]||x[0]),s.per||1)})),f=q.find(z=>z.e>=T),{x}=f&&shut(f.x)&&q.find(z=>z.e>=T&&!shut(z.x)&&z.x.slice(2).some(Boolean))||f||q.sort((a,b)=>a.p-b.p)[0];s={...s,d:x,w:x[2]||x[3]||x[4]?[[x[2],x[3],'',x[4]]]:[]}}
 const en=s.en||'접수',on=s.on||'',go=nb(en+' 시작'),stop=nb(en+' 마감'),tm=(f,d)=>{const t=(s.at||{})[f+iso(d)];return t?nb(t)+' ':''};
 if(s.every){const q=turn(s.every);if(q){const k=n(q.x);return q.w?{c:'next',big:dd(k),sub:`${dt(q.x)} ${q.t?nb(q.t)+' ':''}${nb(q.w)}`,d:q.x,g:'B',hot:k<=1,w:nb(q.w)}:{c:'open',big:dl(k),sub:`${dt(q.x)} ${stop}`,d:q.x,g:'A',hot:k<=1,w:stop}}
  const x=nextEvery(s.every),k=n(x),g=s.mon,m=x.getMonth(),was=(m+11)%12+1;return{c:'next',big:dd(k),sub:`${dt(x)} ${s.every.time?nb(s.every.time)+' ':''}${g?nb((m+g)%12+1+'월분')+' ':''}${go}`,d:x,g:'B',hot:k<=1,w:go,also:g&&(!s.every.month||s.every.month.includes(was))?nb((was-1+g)%12+1+'월분은 지금 예약 중'):''}}
 if(s.roll&&s.nx&&D(s.nx[0])>=T){const x=D(s.nx[0]);return{c:'past',big:`${x.getMonth()+1}월쯤`,sub:nb(s.nx[1]),d:x,g:n(x)<=62?'C':''}}
 if(s.roll){const w={1:'정해진 마감 없음',2:'거의 매주 열려요'}[s.roll]||s.roll;return{c:'always',big:/매주/.test(w)?'매주':'언제나',sub:nb(w)}}
 const w=(s.w||[]).map(([o,c,p,k])=>({o:D(o),c:D(c),p:p?` · ${p}`:'',k:k&&!c&&D(k)>=T})),day=D(s.d&&s.d[0]),end=D(s.d&&s.d[1])||day,per=s.per||1;
 const past=(p,sub,w)=>({c:'past',big:`${p.getMonth()+1}월쯤${w?'<i> '+w+'</i>':''}`,sub,d:p,g:n(p)<=62?'C':''});
 if(s.k==='event'){
  if(!day)return null;
  if(day<=T&&end>=T)return{c:'open',big:end>day?'지금':'오늘',sub:end>day?`${dt(end)}까지`:dt(day),d:end,g:'A',hot:n(end)<=1,same:1};
  if(end>=T){const e=w[0]||{};
   if(s.f)return{c:'next',big:dd(n(day)),sub:dt(day)+(on?` ${nb(on)}`:'')+` · ${nb(s.f)}`,d:day,g:'',same:1};      // full, whatever was said about until when
   if(e.c&&e.c>=T&&(!e.o||e.o<=T))return{c:'open',big:dl(n(e.c)),sub:`${dt(e.c)} ${tm('c',e.c)}${stop}`,d:e.c,g:'A',hot:n(e.c)<=1,w:stop};
   if(e.o&&e.o>T)return{c:'next',big:`<u>${en} </u>예정`,sub:`${dt(e.o)} ${tm('o',e.o)}${go}`,d:e.o,g:'B',w:go};
   if(e.k)return{c:'open',big:nb(en+' 중'),sub:`${dt(day)} ${nb(on||'개최')} · ${nb('마감일 안내 없음')}`,d:day,g:'A',same:1,go:1};
   const[a,z]=(s.x||[]).map(D),k=D(s.sn),yet=a&&a<=T&&!z&&k&&n(k)>=-14,q=a&&a>T?`${near(a)} 시작 예상`:z?z>=T?`${near(z)} 마감 예상`:'끝났을 수 있어요':a?'열렸을 수 있어요':'';
   return{c:'next',big:dd(n(day)),sub:dt(day)+(on?` ${nb(on)}`:'')+(e.c&&e.c<T?` · ${nb(en+' 끝')}`:e.o&&!e.c?` · ${nb(`${e.o.getMonth()+1}월 ${e.o.getDate()}일부터 ${en}`)}`:yet?` · ${nb(`아직 ${en} 전 (${k.getMonth()+1}월 ${k.getDate()}일 확인)`)}`:q?` · ${nb((s.xw&&a>T?s.xw+' ':'')+en+' '+q)}`:''),d:day,g:'B',same:1}}
  const o=w[0]&&w[0].o;return{...past(again(o||day,per),`지난번 ${ymd(o||day)}`,o?en:''),same:!o}}
 const now=w.filter(x=>x.c&&x.c>=T&&(!x.o||x.o<=T)).sort((a,b)=>a.c-b.c)[0];
 if(now)return{c:'open',big:dl(n(now.c)),sub:`${dt(now.c)} ${tm('c',now.c)}마감${now.p}`,d:now.c,g:'A',hot:n(now.c)<=1,w:'마감'};
 const nx=w.filter(x=>x.o&&x.o>T).sort((a,b)=>a.o-b.o)[0];
 if(nx)return{c:'next',big:`<u>${en} </u>예정`,sub:`${dt(nx.o)} ${tm('o',nx.o)}시작${nx.p}`,d:nx.o,g:'B',w:go};
 const on2=w.filter(x=>x.k&&(!x.o||x.o<=T))[0];
 if(on2)return{c:'open',big:nb(en+' 중'),sub:(on2.o?`${dt(on2.o)}부터`:nb('마감일 안내 없음'))+on2.p,g:'A'};
 const b=w.filter(x=>x.o||x.c).map(x=>({x,p:again(x.o||x.c,per)})).sort((a,b)=>a.p-b.p)[0],xd=D((s.nx||[])[0]),ex=xd&&xd>=T;      // xd: expected on another day than a year later, and why
 if(b){const{o,c}=b.x;return past(ex?xd:b.p,(ex?nb(s.nx[1])+' · ':'')+'지난번 '+nb(o&&c?`${ymd(o)}~${o.getFullYear()===c.getFullYear()?`${c.getMonth()+1}.${c.getDate()}`:ymd(c)}`:o?`${ymd(o)} 시작`:`${ymd(c)} 마감`))}
 if(ex)return past(xd,nb(s.nx[1]));
 const po=D(s.post);return po?past(again(po,per),`지난\u00a0공고 ${ymd(po)}`):w.length?{c:'always',big:nb(en+' 확인'),sub:nb('공식 안내를 보세요')}:null}
// first and last day of what is held: the round that comes next, else the latest one
const held=s=>{if(!s||s.k!=='event')return null;const x=s.n?s.n.find(x=>D(x[1]||x[0])>=T)||s.n[s.n.length-1]:s.d;return x?[x[0],x[1]||x[0]]:null};
const rank={open:0,next:1,past:2,always:3},key=r=>r?rank[r.c]*1e5+(r.go?5e4:0)+(r.d?n(r.d):r.c==='open'?9e4:0):4e5;
const thin=matchMedia('(max-width:900px)'),far=d=>d&&n(d)>330;
const states=()=>{const slim=thin.matches;for(const e of $$('[data-s]')){const r=e.r=st(e.s=JSON.parse(e.dataset.s));if(!r)continue;
 e.classList.remove('open','next','past','always','hot','same');e.classList.add(r.c);e.classList.toggle('hot',!!r.hot);e.classList.toggle('same',!!r.same);
 const b=$('[data-b]',e),s=$('[data-u]',e),v=$('[data-v]',e);if(b)b.innerHTML=r.big;if(s)s.replaceChildren(...(slim&&e.matches('.row')?r.sub.replace(/(20\d\d)년\u00a0/,far(r.d)?'$1.':'').replace(/(\d+)월\u00a0(\d+)일/g,'$1.$2'):r.sub+(r.also&&!e.matches('.row')?' · '+r.also:'')).split(' · ').flatMap(x=>[el('span',{textContent:x}),' ']));if(v&&v.matches('small'))v.textContent=r.d&&r.c!=='past'?(far(r.d)?dt:md)(r.d):r.sub}};
for(const t of $$('td[data-z]'))if(D(t.dataset.z)<T)t.prepend('지난번 ');
let redraw=()=>{},F=null,refind=()=>{};states();thin.onchange=()=>{states();redraw()};      // short dates on a narrow screen, also after turning the phone
const rows=$$('.row'),up=document.documentElement.dataset.up;
const sorted=a=>a.sort((x,y)=>key(x.r)-key(y.r));
const bySoon=r=>!r?4e5:(r.c==='open'?0:1e5)+(r.go?5e4:0)+(r.d?n(r.d):9e4);      // the next one first, also when only its month is known
for(const l of $$('[data-sort]'))l.append(...(l.dataset.sort?[...l.children].sort((x,y)=>bySoon(x.r)-bySoon(y.r)):sorted([...l.children])));
for(const c of $$('.fq [aria-current]')){const b=c.parentNode;b.scrollLeft=c.offsetLeft-b.offsetLeft-(b.clientWidth-c.offsetWidth)/2}      // a row of names that is wider than the phone: show where we are
const link=e=>$('h3 a',e).getAttribute('href'),nick=e=>e.dataset.n;
// what is saved stays in this browser: "saved" is the list, "mine" says what the reader noted about some of it. a, z: first and last day of what they signed up for (1: no day of its own), w: the day they go, m: a note, r: how it went
const KEY=document.documentElement.dataset.key,read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};let saved=read('saved:'+KEY,[]),mine=read('mine:'+KEY,{});
const keep=()=>{try{localStorage.setItem('saved:'+KEY,JSON.stringify(saved));localStorage.setItem('mine:'+KEY,JSON.stringify(mine))}catch{}},signed=i=>saved.includes(i)&&(mine[i]||{}).a,goes=i=>{const m=mine[i]||{};return m.a&&m.a!==1&&m.z&&D(m.a)<=T&&D(m.z)>=T&&D(m.z)};      // goes: something of several days that has begun, and its last day
const note=(i,o)=>{const m={...mine[i],...o};for(const k in m)if(!m[k])delete m[k];if(Object.keys(m).length)mine[i]=m;else delete mine[i];keep()};
// the days of the visits: t today, b the one before, c how many days in all
const been=read('day:'+KEY,{});if(been.t!==iso(T)){been.b=been.t;been.t=iso(T);been.c=(been.c||0)+1;try{localStorage.setItem('day:'+KEY,JSON.stringify(been))}catch{}}
// what is saved opens without a connection as well
const stock=L=>{if('caches'in window&&navigator.serviceWorker?.controller&&!navigator.connection?.saveData)caches.open('pages-1').then(async c=>{for(const i of L){const u=new URL(`${document.documentElement.dataset.up}c/${i}/`,location.href).href;try{if(!await c.match(u))await c.add(u)}catch{}}}).catch(()=>{})};
const paint=()=>{$$('button[data-id]').forEach(b=>{const y=saved.includes(b.dataset.id);b.setAttribute('aria-pressed',y);const t=$('span',b);if(t)t.textContent=y?'저장했어요':'저장'});$$('button[data-did]').forEach(b=>b.setAttribute('aria-pressed',!!signed(b.dataset.did)));$$('[data-saved]').forEach(e=>{e.textContent=saved.length;e.hidden=!saved.length})};
paint();
const list=$('.ib a[href$="my/"]'),toast=t=>{$('.toast')?.remove();if($('#my')||!list)return;const p=el('p',{className:'toast'},el('span',{textContent:t}),el('a',{href:list.getAttribute('href'),textContent:'보기'}));p.setAttribute('role','status');document.body.append(p);setTimeout(()=>p.remove(),4000)};
document.addEventListener('click',e=>{const b=e.target.closest('button[data-id],button[data-did]');if(b){const i=b.dataset.id||b.dataset.did,to=list&&list.getAttribute('aria-label');
  if(b.dataset.did){const on=!signed(i),h=held((b.closest('[data-s]')||$('.stbox[data-s]')||{}).s);if(on&&!saved.includes(i))saved=[...saved,i];note(i,on?{a:h?h[0]:1,z:h&&h[1]!==h[0]?h[1]:0}:{a:0,z:0});if(on)toast(`‘${to}’에 표시해 뒀어요`)}
  else{const on=!saved.includes(i);saved=on?[...saved,i]:saved.filter(x=>x!==i);keep();if(on)stock([i]);if(on)toast(`‘${to}’에 저장했어요`);else $('.toast')?.remove()}
  paint();if(F&&F.st==='saved')refind();redraw(i);return}
 const s=e.target.closest('[data-share]');if(s){const o={title:s.dataset.t||document.title,url:new URL(s.dataset.share||'',location.href.split('#')[0]).href};if(navigator.share)navigator.share(o).catch(()=>{});else navigator.clipboard?.writeText(o.url).then(()=>{const t=$('span',s);if(t){const was=t.textContent;t.textContent='주소를 복사했어요';setTimeout(()=>t.textContent=was,1800)}})}});
addEventListener('focusin',e=>{const x=e.target;if(x.value&&x.matches('.tool input[type=number],.tool input[inputmode],[data-all]'))setTimeout(()=>x.select(),0)});      // what one types replaces the number that was there
// a date that came in during the last two weeks
rows.forEach(e=>{if(e.dataset.new&&n(D(e.dataset.new))>-15&&e.r&&e.r.c!=='past')$('.tag',e)?.append(el('span',{className:'nu',textContent:'새 날짜'}))});
if($('#my'))stock(saved.slice(-30));
// first page
const opened=rows.filter(e=>e.r&&e.r.g==='A'),coming=rows.filter(e=>e.r&&e.r.g==='B');
$$('[data-n-open]').forEach(e=>{e.textContent=opened.length;e.closest('.pill').hidden=!opened.length});$$('[data-n-next]').forEach(e=>{e.textContent=coming.length+(e.dataset.full||'').split(' ').filter(x=>x&&D(x)>T).length;e.closest('.pill').hidden=!coming.length});
$$('.cat[data-k]').forEach(c=>{const a=opened.filter(e=>e.dataset.k===c.dataset.k),k=a.length;$('p',c).innerHTML=k?`<b>${k}</b>${c.dataset.c} ${a.some(e=>['지금','오늘'].includes(e.r.big))?'열려 있어요':c.dataset.w}`:`<b>${c.dataset.a}</b>${c.dataset.c}`});
// this week from today on, and what the reader saved
const sun=new Date(T);sun.setDate(T.getDate()+(7-T.getDay())%7);const week=$('[data-n-week]');if(week){const k=rows.filter(e=>{const h=held(e.s);return h&&D(h[0])<=sun&&D(h[1])>=T}).length;if(k)week.append(' ',el('b',{textContent:k+'개'}))}
// a box with a few links: [{l: way, t: words, w: at the end, d: before them, c: colour}]
const fill=(b,L)=>{$('ul',b).append(...L.map(x=>el('li',{className:x.c||''},el('a',{href:x.l},el('span',{},...(x.d?[el('b',{textContent:x.d}),' ']:[]),x.t),el('em',{innerHTML:x.w})))));b.hidden=!L.length;if(L.length)b.closest('.own').hidden=false};
// what the tools left open: resume() in kit/calc/_lib.js
$$('.o-go').forEach(b=>{const N=JSON.parse(b.dataset.t);fill(b,Object.entries(read('left:'+KEY,{})).map(([p,v])=>{const[x,at,to]=v||[];if(!N[p]||!D(at))return null;const o={l:up+p+(/^#[\w=&-]+$/.test(to)?to:''),w:N[p]},f=typeof x==='string'?null:x.find(y=>D(y[0])>=T);
 return typeof x==='string'?n(D(at))>-60?{...o,t:x,k:1e3-n(D(at))}:null:f?{...o,t:f[1],d:f[2]?'':dd(n(D(f[0]))),k:f[2]?0:n(D(f[0]))}:null}).filter(Boolean).sort((x,y)=>x.k-y.k).slice(0,b.closest('#my')?9:3))});
const mybox=$('#own');if(mybox){const show=(q,L)=>fill($(q,mybox),L);
 // dates that came in since the last visit
 const nw=been.b?rows.filter(e=>e.dataset.new>been.b&&e.r&&(e.r.c==='open'||e.r.c==='next')):[];if(nw.length)$('.o-nw h2',mybox).firstChild.textContent=`${md(D(been.b))} 뒤로 새로 나온 날짜 `;
 show('.o-nw',sorted(nw).slice(0,4).map(e=>({l:link(e),t:nick(e),w:e.r.w?`${dd(n(e.r.d))} ${e.r.w}`:e.r.big,c:(e.className.match(/\bc\d\b/)||[''])[0]})));
 show('.o-sv',saved.map(i=>{const e=$(`.row[data-id="${i}"],#past [data-id="${i}"]`),l=e?$('a',e):$(`.every a[href="c/${i}/"]`);if(!l)return null;const r=e&&e.r,m=!(r&&r.off)&&signed(i),d=m?D(m===1?(mine[i]||{}).w:m):r&&r.d,lk=!m&&r&&!r.off&&!r.w&&D((e.s||{}).lk);
  if(lk&&(r.c==='past'||r.c==='next'))return{l:l.getAttribute('href'),t:nick(e),c:(e.className.match(/\bc\d\b/)||[''])[0],k:Math.max(0,n(lk)),w:n(lk)>0?`${n(lk)>330?ymd(lk):nb(`${lk.getMonth()+1}월 ${lk.getDate()}일`)}부터 확인`:'지금 확인할 때',h:n(lk)<=0};
  return{l:l.getAttribute('href'),t:e?nick(e):l.textContent,c:((e||l.closest('[class^=c]')).className.match(/\bc\d\b/)||[''])[0],k:r&&r.off&&signed(i)?0:!d||!m&&r&&r.c==='past'?999:goes(i)?0:n(d)<0?998:n(d),w:m?(!d?'신청함':goes(i)?'지금':n(d)<0?ymd(d):dd(n(d))):!r?'':r.c==='past'||!r.w?r.big:`${dd(n(r.d))} ${r.w}`,h:!m&&r&&r.hot}}).filter(Boolean).sort((x,y)=>x.k-y.k).slice(0,5).map(x=>({...x,c:x.c+(x.h?' hot':x.k>=998?' past':'')})))}
// for who comes back: the home screen. Android asks through the browser, on an iPhone it is done by hand
const hs=$('#hs');if(hs){const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)&&/Safari\//.test(ua)&&!/CriOS|FxiOS|EdgiOS|NAVER|KAKAO|DaumApps|Instagram|FBA[NV]|Line\//i.test(ua),[put,shut]=$$('button',hs);let ask=null;
 const say=()=>{if(!read('hs:'+KEY,0)&&(been.c>1||mybox&&!mybox.hidden||$('#my')&&saved.length)&&matchMedia('(pointer:coarse)').matches&&!matchMedia('(display-mode:standalone),(display-mode:minimal-ui)').matches&&(ask||ios)){put.hidden=!ask;$('span',hs).textContent=ask?'인터넷이 끊겨도 열어 본 쪽은 볼 수 있어요.':'사파리 아래쪽 공유 버튼을 누르고 ‘홈 화면에 추가’를 고르세요.';hs.hidden=false}},no=()=>{hs.hidden=true;try{localStorage.setItem('hs:'+KEY,1)}catch{}};
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;say()});addEventListener('appinstalled',no);put.onclick=()=>{ask&&ask.prompt();no()};shut.onclick=no;say()}
// one thing a day
const dy=$('#today');if(dy){const L=JSON.parse($('script',dy).textContent),i=-n(D(dy.dataset.from)),x=L[(i%L.length+L.length)%L.length],[a,b]=$$('a',dy);$('strong',a).textContent=x[0];$('span',a).textContent=x[1];a.href=b.href=x[2];dy.hidden='once'in dy.dataset&&!L[i]||Object.entries(read('left:'+KEY,{})).some(([p,v])=>x[2].startsWith(p)&&v&&Array.isArray(v[0])&&v[0].some(y=>y[0]===iso(T)&&!y[2]))}
const tick=$('.tick');if(tick){const now=r=>['지금','오늘'].includes(r.big),at=e=>now(e.r)?+T:+e.r.d;let a=sorted([...opened]).filter(e=>e.r.d&&!e.r.go&&n(e.r.d)<=31);const only=a.length>=5;if(!only)a=[...opened,...coming].filter(e=>e.r.d).sort((x,y)=>at(x)-at(y));a=a.slice(0,16);
 if(a.length>=5){const one=()=>a.map(e=>{const l=el('a',{href:link(e)});const b=el('b');b.textContent=now(e.r)?e.r.big:dd(n(e.r.d))+(e.r.w&&!only?' '+e.r.w:'');l.append(b,nick(e));return el('li',{},l)});const u=$('ul',tick);u.append(...one(),...one().map(x=>(x.setAttribute('aria-hidden',true),$('a',x).tabIndex=-1,x)));
  u.style.setProperty('--t',a.length*5+'s');$('strong',tick).textContent=only?tick.dataset.a:tick.dataset.b;$('button',tick).onclick=e=>{const off=tick.classList.toggle('off');e.currentTarget.setAttribute('aria-label',off?'흐르는 목록 움직이기':'흐르는 목록 멈추기');$('use',tick).setAttribute('href',off?'#i-play':'#i-pause')};tick.hidden=false}}
// which list an item belongs to depends on the day of the visit
const now=$('#now'),soon=$('#soon');if(now&&soon){const all=sorted([...now.children,...soon.children].filter(e=>e.r));for(const e of [...now.children,...soon.children])e.hidden=true;
 const rest='rest'in soon.dataset,put=(u,g)=>{const a=all.filter(e=>(rest&&e.r.g==='A'&&e.r.same&&!e.r.go?'B':e.r.g)===g&&(!u.dataset.only||e.r.w||e.r.go));a.forEach((e,i)=>{e.hidden=i>=(+u.dataset.most||12);u.append(e)});u.closest('section').hidden=!a.length};put(now,'A');put(soon,'B')}
const gone=$('#past');if(gone){const a=sorted([...gone.children].filter(e=>e.r&&e.r.g==='C')).slice(0,10);for(const e of gone.children)e.hidden=true;for(const e of a){e.hidden=false;gone.append(e)}gone.closest('section').hidden=a.length<3}
// what is on, week by week: the weeks that are over go, the first two get a name
const wk=$$('[data-week]');if(wk.length){const mon=new Date(sun),z=$('#wz'),wm=$('#wm');mon.setDate(sun.getDate()-6);let most=4;      // of the region chosen, and only four weekends until one asks for more
 const see=()=>{const o=z&&z.selectedOptions[0],at=o&&o.value?(o.dataset.in||o.value).split(','):0;let any=0,c=0;for(const w of wk){const k=Math.round((D(w.dataset.week)-mon)/6048e5),a=$$('.row',w);for(const e of a)e.hidden=e.r.c==='past'||at&&e.dataset.r!=='전국'&&!at.includes(e.dataset.r);const no=k<0||a.every(e=>e.hidden);any|=!k&&!no;w.hidden=no||++c>most;$('small',w).textContent=k===0?'이번 주말':k===1?'다음 주말':''}$('#noweek').hidden=!!any;wm.hidden=c<=most};
 if(z){const v=read('zone:'+KEY,'');if([...z.options].some(o=>o.value===v))z.value=v;z.onchange=()=>{most=4;try{localStorage.setItem('zone:'+KEY,JSON.stringify(z.value))}catch{}see()}}wm.onclick=()=>{most=99;see()};see()}
// similar items: the open ones first when this one is closed
$$('[data-nth]').forEach(p=>{const[w,ns]=p.dataset.nth.split('|').map(x=>x.split(',').map(Number)),L=[];for(let x=new Date(T);L.length<3;x=new Date(x.getFullYear(),x.getMonth(),x.getDate()+1)){const l=new Date(x.getFullYear(),x.getMonth(),x.getDate()+7).getMonth()!==x.getMonth();if(x.getDay()===w[0]&&(ns.includes(Math.ceil(x.getDate()/7))||l&&ns.includes(-1)))L.push(n(x)?md(x):'오늘')}$('b',p).textContent=L.join(', ')});
const sim=$('#sim');if(sim){const me=($('.stbox')||{}).r,shut=!me||me.c==='past'||me.same&&/끝/.test(me.sub),a=[...sim.children],op=a.filter(e=>e.r&&e.r.c==='open'&&e.dataset.k===sim.dataset.k),all=shut?[...op,...a.filter(e=>!op.includes(e))]:a,h=$('h2',sim.closest('section'));all.forEach((e,i)=>{e.hidden=i>3;sim.append(e)});h.textContent=shut&&op.length?h.dataset.a:h.dataset.b;const go=$('.alt');if(go)go.hidden=!(shut&&op.length)}
//[ class="flt"
// find
const J='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',ha=k=>String.fromCharCode(44032+k);
// what sounds alike is the same: ㅐ ㅔ, ㅚ ㅙ ㅞ, after ㅈ ㅉ ㅊ also ㅕ ㅓ, and 벗꽃 벚꽃. A letter for a letter, so that places in a text stay where they are
const VO={1:5,3:7,10:15,11:15},VJ={2:0,3:5,6:4,7:5,12:8,17:13},FI={2:1,24:1,26:17,7:19,20:19,22:19,23:19,25:19,27:19};
const flat=s=>s.toLowerCase().replace(/[가-힣]/g,c=>{const k=c.charCodeAt(0)-44032,i=k/588|0,v=(k/28|0)%21,f=k%28;return ha(i*588+((i>11&&i<15?VJ[v]:null)??VO[v]??v)*28+(FI[f]??f))});
let order=()=>{},asked=null,res=null,ex=null,seen={};const flt=$('.flt'),xt=$('#xt');
// words that mean the same (kit/seo.json, "same"; a|b: either) and the names of towns: 대전 is not in 휴대전화
const[SAME,TOWN,PLAIN]=(a=>[Object.fromEntries(Object.entries(a[0]).map(([k,v])=>[flat(k),v])),new Set(a[1].map(flat)),new Set((a[2]||[]).map(flat))])(flt?JSON.parse($('#words').textContent):[{},[]]),zones=Object.fromEntries((flt?$$('option[data-in]',flt):[]).map(o=>[o.value,o.dataset.in.split(',')]));
// what is typed may be only the first consonants or not finished yet: ㅊㅊ and 춘처 both find 춘천
const rx=(t,gap='')=>new RegExp((/^\d/.test(t)?'(?:^|[^\\d.])':TOWN.has(t)||t.length<2&&J.indexOf(t)<0?'(?:^|[^가-힣])':'')+[...t].map((c,i,a)=>{const j=J.indexOf(c),k=c.charCodeAt(0)-44032;return j>=0?`[${c}${ha(j*588)}-${ha(j*588+587)}]`:i===a.length-1&&k>=0&&k<11172&&k%28===0?`[${c}-${ha(k+27)}]`:c.replace(/[^\w가-힣]/g,'\\$&')}).join(gap));
// words that say little: they count for the order, not for what is found
const MAYBE=/^(?:20\d\d년?|일정|일정표|시험일정|대회일정|날짜|언제|기간|정보|모음|추천|종류|방법|하는법|가격|비용|신청|접수|예약|예매|사이트|후기|순위|올해|내년|이번주|이번|이번달|주말|하기|보기|도안|표|쓰는|쓰는법|뜨는|만드는|보는법|읽는법|되는법|법|곳|때|것)$/,CITY=/^(서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|제주)(?:특별자치도|특별자치시|특별시|광역시|시|도)$/;
// where a word is found, as written and else with spaces between its letters: in the items (rows), in what else there is (find/more.json) by name, near (with the line under it) or far (in all it says)
const test=raw=>{const x=flat(raw);if(seen[x])return seen[x];const m=/^\d\d?월$/.test(x)?[parseInt(x)]:{봄:[3,4,5],여름:[6,7,8],가을:[9,10,11],겨울:[12,1,2]}[raw],first=/[ㄱ-ㅎ]/.test(x),thin=first||x.length<2,X=ex||[],
 go=r=>{const o={raw,r,rows:rows.map(e=>!!(m&&m.some(k=>`,${e.dataset.m},`.includes(`,${k},`))||zones[raw]&&zones[raw].includes(e.dataset.r)||r.test(first?e.nr??=flat(`${e.dataset.n} ${e.dataset.r}`):e.tx??=flat(e.dataset.t)))),name:X.map(y=>r.test(y.n)),near:X.map(y=>r.test(thin?y.n:y.a)),far:X.map(y=>!thin&&r.test(y.z))};o.any=[o.rows,o.near,o.far].some(a=>a.includes(true));return o};
 const all=g=>new RegExp(x.split('|').map(y=>rx(y,g).source).join('|'));      // 수필|에세이 is one word, written either way
 let o=go(all(''));if(!o.any&&x.length>2)o=go(all('[\\s·/,&-]*'));return seen[x]=o};
const both=p=>{const[a,b]=p.map(test);return a.rows.some((v,i)=>v&&b.rows[i])||a.near.some((v,i)=>(v||a.far[i])&&(b.near[i]||b.far[i]))};
// the words of a question: [those that must be there, the others]. One that nobody knows is taken apart: 두부요리 is 두부 and 요리
const parts=q=>{const as=x=>SAME[flat(x)]||(y=>y===x&&/..[시군구]$/.test(x)&&TOWN.has(flat(x.slice(0,-1)))?x.slice(0,-1):y)(x.replace(CITY,'$1')),all=SAME[flat(q.replace(/\s+/g,''))];let a=(all||q.trim().split(/\s+/).map(as).join(' ')).split(' ').filter(Boolean);
 a=a.flatMap(x=>{if(x.length<3||/[ㄱ-ㅎ|]/.test(x)||MAYBE.test(x)||test(x).any)return[x];let b=null;for(let i=1;i<x.length;i++){const p=[x.slice(0,i),x.slice(i)].map(as),w=Math.min(i,x.length-i),y=p.filter(z=>!MAYBE.test(z));if((!b||w>b.w)&&y.length&&y.every(z=>test(z).any)&&(y.length<2||both(y)))b={w,p}}return b?b.p.flatMap(z=>z.split(' ')):[x]});
 const two=f=>{const m=a.filter(x=>!f(x));return m.length?[m,a.filter(f)]:null};return two(x=>MAYBE.test(x)||PLAIN.has(flat(x)))||two(x=>MAYBE.test(x))||[a,[]]};      // PLAIN: what all of the site is about (마라톤), it says no more than they do
const sets=(a,k)=>k?a.flatMap((x,i)=>sets(a.slice(i+1),k-1).map(s=>[x,...s])):[[]],long=S=>S.reduce((n,o)=>n+o.raw.length,0);
// everything that has all these words; for the longer texts in one line of them
const pick=S=>{const r=rows.map((e,i)=>S.every(o=>o.rows[i])),m=(ex||[]).map((y,j)=>{if(S.every(o=>o.name[j]))return[3];if(S.every(o=>o.near[j]))return[2];if(!S.every(o=>o.near[j]||o.far[j]))return 0;const l=y.w.split('\n').find(l=>{const f=flat(l);return S.some(o=>o.r.test(f))&&S.every(o=>o.near[j]||o.r.test(f))});return l?[1,l]:0});return{S,r,m,n:r.includes(true)||m.some(Boolean)}};
const ask=()=>{if(!F.q.trim())return null;const[M,O]=parts(F.q).map(a=>a.map(test));let R=pick(M);
 for(let k=M.length-1;k>0&&!R.n;k--)for(const S of sets(M,k).sort((a,b)=>long(b)-long(a))){const q=pick(S);if(q.n){R={...q,part:1};break}}
 // one word that is nowhere: what begins like it, else what ends like it (감자탕: 감자, 탕수육: 수육)
 if(!R.n)for(const{raw:x}of M){if(x.length<3||/[ㄱ-ㅎ|\w]/.test(x))continue;let g;for(let i=x.length-1;i>1&&!g;i--)g=[x.slice(0,i),x.slice(-i)].map(test).find(o=>o.any);if(g){R={...pick([g]),part:1};break}}
 const at=[...R.S,...O].map(o=>o.raw).filter(x=>rows.some(e=>e.dataset.r===x));R.O=O;R.own=new Map(rows.map((e,i)=>[e,R.r[i]?(at.length&&!at.includes(e.dataset.r)?-3:0)+(R.S.every(o=>o.r.test(e.nm??=flat(e.dataset.n)))?4:R.S.every(o=>o.r.test(e.hd??=flat(e.dataset.t.split('‖')[0])))?2:0)+O.filter(o=>o.rows[i]).length/2:0]));return R};
// what the site has besides the items: guides, tools, themes, dishes, books (find/more.json, read when something is typed)
let sent4=0;
function wide(){if(!xt||!res){if(xt)xt.hidden=true;return 0}
 if(!ex){xt.hidden=true;if(!sent4){sent4=1;fetch('more.json').then(r=>r.json()).then(j=>{ex=j.flatMap(([g,u,L])=>L.map(([h,n,s,w,d,b])=>({g,u,h,t:n,s,w:w||'',d,b:b||0,n:flat(n),a:flat(n+' '+s),z:flat(w||'')})));seen={};asked=null;show()}).catch(()=>{})}return 0}
 const{S,m,O}=res,at=f=>Math.min(.9,Math.max(0,Math.min(...S.map(o=>{const p=f.search(o.r);return p<0?99:p})))/50),cut=s=>{const p=S.map(o=>flat(s).search(o.r)).filter(p=>p>=0),i=p.length?Math.min(...p):0;return s.length<80?s:(i>24?'…'+s.slice(i-24,i+56):s.slice(0,80))+'…'},by={};
 m.forEach((v,j)=>{if(!v)return;const y=ex[j],[k,l]=v;(by[y.g]=by[y.g]||[]).push([y.b+(k===3?3-at(y.n):k===2?2:y.d===0?1-at(flat(l)):1),O.filter(o=>o.near[j]).length,y,k===1&&y.d!==0?cut(l.split('|').map((c,i)=>c&&(i&&y.d&&y.d[i]?y.d[i]+' '+c:c)).filter(Boolean).join(' · ')):y.s])});
 const w=x=>x[0]+x[1]*.4,G=Object.entries(by).map(([g,L])=>[g,L.sort((a,b)=>w(b)-w(a))]).sort((a,b)=>w(b[1][0])-w(a[1][0]));
 xt.replaceChildren(...G.flatMap(([g,L])=>{const li=L.map(([,,y,s],i)=>el('li',{hidden:i>3&&L.length>5},el('a',{href:y.u+y.h,textContent:y.t}),el('small',{textContent:s})));
  return[el('h2',{className:'gh'},g+' ',el('small',{textContent:L.length+'개'})),el('ul',{},...li),...(L.length>5?[el('button',{type:'button',className:'btn',textContent:L.length-4+'개 더 보기',onclick(){li.forEach(x=>x.hidden=false);this.remove()}})]:[])]}));xt.hidden=!G.length;return G.length?1:0}
function show(){const z=F.r&&$$('select[data-f="r"] option',flt).find(o=>o.value===F.r),zone=z&&z.dataset.in?z.dataset.in.split(','):[F.r],set=['s','m','r','st','x','y'].some(k=>F[k]);let c=0;if(asked!==F.q){asked=F.q;res=ask();order()}
 rows.forEach((e,i)=>{const s=e.r?e.r.c:'always',ok=(!res||res.r[i])&&(!F.x||` ${e.dataset.x} `.includes(` ${F.x} `))&&(!F.y||` ${e.dataset.y} `.includes(` ${F.y} `))&&(!F.s||e.dataset.k===F.s)&&(!F.m||`,${e.dataset.m},`.includes(`,${F.m},`)||!!(e.r&&e.r.d&&e.s.k!=='event'&&e.r.d.getMonth()+1===+F.m&&e.r.c!=='past'))&&(!F.r||zone.includes(e.dataset.r))&&(!F.st||(F.st==='saved'?saved.includes(e.dataset.id):s===F.st));e.hidden=!ok;if(ok)c++});
 const lone=wide()&&!c&&!set;$('.res').hidden=$('#list').hidden=lone;$('#part').hidden=!(res&&res.part&&(c||lone));
 $('#n').textContent=c;$('#rst').hidden=!F.q&&!set;$('#none').hidden=c>0||lone;$('#none').textContent=F.st==='saved'&&!saved.length?'아직 저장한 것이 없어요. 목록에서 책갈피를 누르면 여기에 모여요.':res&&!set?'찾은 것이 없어요. 낱말을 줄이거나 바꿔 보세요.':'조건에 맞는 것이 없어요. 조건을 하나씩 풀어 보세요.';
 $('#q').value!==F.q&&($('#q').value=F.q);$$('[data-f]',flt).forEach(b=>b.setAttribute('aria-pressed',(F[b.dataset.f]||'')===b.dataset.v));$$('select[data-f]',flt).forEach(x=>x.value=F[x.dataset.f]||'');
 $$('.srt button').forEach(b=>b.setAttribute('aria-pressed',(F.o||'')===b.dataset.v));
 $$('.tabs a').forEach(a=>a.dataset.t===(F.st==='saved'?'my':'find')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const p=new URLSearchParams();for(const k in F)if(F[k])p.set(k,F[k]);try{history.replaceState(null,'',location.pathname+(p+''?'?'+p:''))}catch{}}
if(flt){const p=new URLSearchParams(location.search);F={};for(const k of['q','x','y','s','m','r','st','o'])F[k]=p.get(k)||'';const u=$('#list'),own=e=>res?res.own.get(e):0;let idle=0;order=()=>{const day=e=>{const h=held(e.s);return h&&D(h[1])>=T?n(D(h[0])):1e5};u.append(...(F.o==='day'?[...rows].sort((a,b)=>day(a)-day(b)||key(a.r)-key(b.r)):F.o==='name'?[...rows].sort((a,b)=>nick(a).localeCompare(nick(b),'ko')):sorted([...rows]).sort((a,b)=>own(b)-own(a))))};
 $('.srch',flt).addEventListener('submit',e=>{e.preventDefault();$('#q').blur()});$('#q').addEventListener('input',e=>{clearTimeout(idle);const q=e.target.value;idle=setTimeout(()=>{F.q=q;show()},ex?120:0)});
 flt.addEventListener('click',e=>{const b=e.target.closest('button[data-f]');if(b){F[b.dataset.f]=b.dataset.v;show()}});flt.addEventListener('change',e=>{if(e.target.matches('select')){F[e.target.dataset.f]=e.target.value;show()}});
 $$('.srt button').forEach(b=>b.onclick=()=>{F.o=b.dataset.v;order();show()});$('#rst').onclick=()=>{for(const k in F)if(k!=='o')F[k]='';show()};show();if(p.has('find'))$('#q').focus();refind=show}
//]
//[ id="my"
// the reader's own list (my/): what to do, what is signed up for, what will come round again, what is over
const my=$('#my');if(my){const pool=$('#pool'),by={},say=$('.mt p'),got=$('#got');for(const e of rows)by[e.dataset.id]=e;
 const hash=()=>((location.hash.match(/^#l=([\w.*-]+)$/)||[])[1]||'').split('.').filter(x=>by[x.replace('*','')]);let sent=hash();
 const field=(i,k,p)=>{const x=el('input',{value:(mine[i]||{})[k]||'',maxLength:90,...p});x.setAttribute('aria-label',p.placeholder||'가는 날');x.addEventListener('change',()=>{note(i,{[k]:x.value.trim()});if(k==='w')redraw()});return x};
 const more=(e,i)=>{if($('.ctl',e))return;const d=$('.did',e),c=el('div',{className:'ctl'});d.before(c);c.append(d,field(i,'w',{type:'date',className:'when'}),field(i,'r',{className:'rec',placeholder:my.dataset.rec+(my.dataset.eg?` (예: ${my.dataset.eg})`:'')}),field(i,'m',{className:'memo',placeholder:'메모'}))};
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
  const k=saved.filter(i=>by[i]).length;$('#mynone').hidden=k>0||new_.length>0;$('#mt').hidden=!k};
 const clear=()=>{sent=[];try{history.replaceState(null,'',location.pathname)}catch{}redraw()};addEventListener('hashchange',()=>{sent=hash();redraw()});
 const[add,shut]=$$('button',got).filter(b=>!b.closest('.row'));add.onclick=()=>{for(const x of sent){const i=x.replace('*','');if(!saved.includes(i)){saved.push(i);if(x!==i){const h=held(by[i].s);note(i,{a:h?h[0]:1,z:h&&h[1]!==h[0]?h[1]:0})}}}keep();paint();clear()};shut.onclick=clear;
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
 const h=location.hash.match(/^#(\d{4})-(\d\d)$/);if(h){y=+h[1];m=+h[2]-1}
 const lo=Math.min(mi(T),...ev.map(e=>mi(e.a))),hi=Math.max(mi(T)+11,...ev.map(e=>mi(e.b||e.a))),on=(e,d)=>+e.a===+d||e.b&&d>e.a&&d<=e.b&&(e.b-e.a<4.5*864e5||+d===+e.b),nth=(e,d)=>+d===+e.a?e.w:+d===+e.b?'마지막 날':`${Math.round((d-e.a)/864e5)+1}일째`;
 const of=(y,m)=>{const a=new Date(y,m,1),z=new Date(y,m+1,0),out=ev.filter(e=>(e.b||e.a)>=a&&e.a<=z);
  if(z>=T)for(const r of rep)for(let d=1;d<=z.getDate();d++){const x=new Date(y,m,d),s=r.every.swap||{};if(x>=T&&(Object.values(s).includes(iso(x))||!s[iso(x)]&&((r.every.day||[]).includes(d)||(r.every.weekday||[]).includes(x.getDay()))&&(!r.every.month||r.every.month.includes(m+1))))out.push({a:x,t:r.t,h:r.h,c:r.c,w:`${r.every.time?r.every.time+' ':''}${r.en} 시작`});if(x>=T&&(!r.every.month||r.every.month.includes(m+1)))for(const[k,t,w]of[...(r.every.to?[[r.every.to,'',r.en+' 마감']]:[]),...(r.every.then||[])])if(k===d)out.push({a:x,t:r.t,h:r.h,c:r.c,w:`${t?t+' ':''}${w}`})}
  return out.filter(e=>c===''||e.c===+c).sort((p,q)=>p.a-q.a)};
 const old=$('.agenda details'),lis=a=>a.map(e=>el('li',{className:'c'+e.c},(()=>{const l=el('a',{href:e.h});l.append(el('time',{textContent:`${e.a.getMonth()+1}월 ${e.a.getDate()}일(${W[e.a.getDay()]})${e.b&&e.b>e.a?`~${e.b.getMonth()!==e.a.getMonth()?e.b.getMonth()+1+'월 ':''}${e.b.getDate()}일`:''}`}),el('b',{textContent:e.t}),el('span',{textContent:e.w}));return l})()));
 const list=(a,head)=>{const now=y*12+m===mi(T)&&a.some(e=>(e.b||e.a)>=T),p=now?a.filter(e=>(e.b||e.a)<T):[];$('.agenda .h2').textContent=head;ag.replaceChildren(...lis(a.filter(e=>!p.includes(e))));old.hidden=!p.length;old.open=false;$('summary',old).textContent=`지난 일정 ${p.length}개`;$('ul',old).replaceChildren(...lis(p))};
 const ahead=()=>{const out=[];for(let i=1;i<13&&out.length<6;i++){const k=y*12+m+i,x=Math.floor(k/12),z=k%12;out.push(...of(x,z).filter(e=>e.a>=new Date(x,z,1)))}return out.slice(0,6)};
 const draw=()=>{const a=of(y,m),s=new Date(y,m,1),z=new Date(y,m+1,0);$('.cb h2').textContent=`${y}년 ${m+1}월`;const fut=a.filter(e=>(e.b||e.a)>=T).length;$('.cb p').innerHTML=z<T?`지난 일정 <b>${a.length}</b>개`:`남은 일정 <b>${fut}</b>개${a.length-fut?` · 지난 ${a.length-fut}개`:''}`;
  const[p,q]=$$('.cb .btn');p.disabled=y*12+m<=lo;q.disabled=y*12+m>=hi;$('span',p).textContent=`${(m+11)%12+1}월`;$('span',q).textContent=`${(m+1)%12+1}월`;
  const cells=[];for(let i=-s.getDay();i<z.getDate()+(6-z.getDay());i++){const d=new Date(y,m,i+1),o=d.getMonth()!==m,t=o?[]:a.filter(e=>on(e,d)),x=el('div',{className:'day'+(o?' out':d<T?' gone':'')+(+d===+T?' now':'')+(t.length?' has':'')},el('b',{textContent:o&&d.getDate()===1?`${d.getMonth()+1}월 1일`:d.getDate()}));
   const l=o?[]:a.filter(e=>e.b&&d>e.a&&d<e.b&&!t.includes(e));if(l.length&&!t.length)x.classList.add('has');
   if(t.length||l.length){x.append(el('span',{className:'n',textContent:t.length+l.length}),...t.slice(0,3).map(e=>el('a',{href:e.h,className:'c'+e.c},el('span',{},e.t,el('small',{textContent:nth(e,d)})))));if(t.length>3)x.append(el('small',{textContent:`+${t.length-3}개 더`}));if(l.length)x.append(el('small',{className:'on',textContent:`이어지는 것 ${l.length}개`}));x.onclick=v=>{if(v.target.closest('a'))return;list([...t,...l],`${m+1}월 ${d.getDate()}일(${W[d.getDay()]})`);$('.agenda').scrollIntoView({block:'nearest'})}}cells.push(x)}
  g.replaceChildren(...cells);const nx=y*12+m===mi(T)&&!fut?ahead():[];list(nx.length?[...a,...nx]:a,nx.length?'다음 일정':y*12+m===mi(T)&&fut?`${m+1}월에 남은 일정`:`${m+1}월 일정`);
  const ly=a.length||nx.length||z<T?[]:of(y-1,m);$('#calnone').hidden=a.length>0||nx.length>0;if(!a.length&&!nx.length){$('#calnone').textContent=ly.length?'아직 발표된 날짜가 없어요. 아래는 작년 이맘때 날짜예요.':'이 달에는 정리된 날짜가 없어요.';if(ly.length)list(ly,`${y-1}년 ${m+1}월에는`)}
  $$('.cb [data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===c));try{history.replaceState(null,'',`#${y}-${String(m+1).padStart(2,'0')}`)}catch{}};
 const[p,q]=$$('.cb .btn');const mv=k=>{const i=y*12+m+k;y=Math.floor(i/12);m=i%12;draw()};p.onclick=()=>mv(-1);q.onclick=()=>mv(1);$('.cb .more').onclick=()=>{y=T.getFullYear();m=T.getMonth();draw()};$$('.cb [data-v]').forEach(b=>b.onclick=()=>{c=b.dataset.v;draw()});draw()}
//]
// pages that were opened once open again without a connection (kit/sw.js); offline/ lists them
if('serviceWorker'in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register(document.documentElement.dataset.up+'sw.js').catch(()=>{}));
const kept=$('#kept');if(kept){$('#retry').onclick=()=>location.reload();addEventListener('online',()=>location.reload());(async()=>{const c=await caches.open('pages-1'),L=[];for(const q of (await c.keys()).reverse()){if(!q.url.endsWith('/')||q.url.includes('/offline/'))continue;const t=(await (await c.match(q)).text()).match(/<title>([^<]*)/);if(t)L.push([q.url,el('textarea',{innerHTML:t[1]}).value.replace(/ \| [^|]*$/,'')])}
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
 document.addEventListener('click',e=>{const b=e.target.closest('a[href],button');if(!b)return;const is=s=>b.closest(s);
  act(is('[data-share]')?'share':is('button[data-id]')?(b.getAttribute('aria-pressed')==='true'?'save':''):is('button[data-did]')?(b.getAttribute('aria-pressed')==='true'?'did':''):is('.mp')?'map':is('a[download],[data-go=cal],a[href^="webcal:"],a[href*="calendar.google.com"]')?'cal':is('.tool')?'tool':is('.flt,.srt')?'find':is('main')&&!is('.sis')&&/^http/.test(b.protocol)&&b.host!==location.host?'out':'')});
 document.addEventListener('input',e=>act(e.target.closest('.tool')?'tool':e.target.closest('.flt')?'find':''))}
