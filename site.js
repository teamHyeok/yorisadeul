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
// Same rules as status() in build_site.py. c: state, big and sub: what the reader sees, d: the day it is about, g: group on the first page, same: about the day itself, not about applying, go: open to applications though nobody says until when
function st(s){
 if(s.off){const x=D(s.off[0]),a=s.n||(s.d?[s.d]:[]);if(!a.length||x>=T&&!a.some(y=>D(y[1]||y[0])>=T))return{c:'past',big:s.off[1],sub:dt(x)+nb('에는 열리지 않아요'),d:x,g:'',hot:x>=T,off:x>=T}}      // called off
 if(s.n){const q=s.n.map(x=>({x,e:D(x[1]||x[0]),p:again(D(x[2]||x[0]),s.per||1)})),{x}=q.find(z=>z.e>=T)||q.sort((a,b)=>a.p-b.p)[0];s={...s,d:x,w:x[2]||x[3]||x[4]?[[x[2],x[3],'',x[4]]]:[]}}
 const en=s.en||'접수',on=s.on||'',go=nb(en+' 시작'),stop=nb(en+' 마감'),tm=(f,d)=>{const t=(s.at||{})[f+iso(d)];return t?nb(t)+' ':''};
 if(s.every){const x=nextEvery(s.every),k=n(x);return{c:'next',big:dd(k),sub:`${dt(x)} ${s.every.time?nb(s.every.time)+' ':''}${go}`,d:x,g:'B',hot:k<=1,w:go}}
 if(s.roll)return{c:'always',big:'언제나',sub:nb({1:'정해진 마감 없음',2:'거의 매주 열려요'}[s.roll]||s.roll)};
 const w=(s.w||[]).map(([o,c,p,k])=>({o:D(o),c:D(c),p:p?` · ${p}`:'',k:k&&!c&&D(k)>=T})),day=D(s.d&&s.d[0]),end=D(s.d&&s.d[1])||day,per=s.per||1;
 const past=(p,sub,w)=>({c:'past',big:`${p.getMonth()+1}월쯤${w?'<i> '+w+'</i>':''}`,sub,d:p,g:n(p)<=62?'C':''});
 if(s.k==='event'){
  if(!day)return null;
  if(day<=T&&end>=T)return{c:'open',big:end>day?'지금':'오늘',sub:end>day?`${dt(end)}까지`:dt(day),d:end,g:'A',hot:n(end)<=1,same:1};
  if(end>=T){const e=w[0]||{};
   if(e.c&&e.c>=T&&(!e.o||e.o<=T))return{c:'open',big:dl(n(e.c)),sub:`${dt(e.c)} ${tm('c',e.c)}${stop}`,d:e.c,g:'A',hot:n(e.c)<=1,w:stop};
   if(e.o&&e.o>T)return{c:'next',big:`<u>${en} </u>예정`,sub:`${dt(e.o)} ${tm('o',e.o)}${go}`,d:e.o,g:'B',w:go};
   return{c:'next',big:dd(n(day)),sub:dt(day)+(on?` ${nb(on)}`:'')+(e.k?` · ${nb(en+' 중')}`:e.c&&e.c<T?` · ${nb(en+' 끝')}`:e.o&&!e.c?` · ${nb(`${e.o.getMonth()+1}월 ${e.o.getDate()}일부터 ${en}`)}`:''),d:day,g:'B',same:1,go:e.k}}
  const o=w[0]&&w[0].o;return{...past(again(o||day,per),`지난번 ${ymd(o||day)}`,o?en:''),same:!o}}
 const now=w.filter(x=>x.c&&x.c>=T&&(!x.o||x.o<=T)).sort((a,b)=>a.c-b.c)[0];
 if(now)return{c:'open',big:dl(n(now.c)),sub:`${dt(now.c)} ${tm('c',now.c)}마감${now.p}`,d:now.c,g:'A',hot:n(now.c)<=1,w:'마감'};
 const nx=w.filter(x=>x.o&&x.o>T).sort((a,b)=>a.o-b.o)[0];
 if(nx)return{c:'next',big:`<u>${en} </u>예정`,sub:`${dt(nx.o)} ${tm('o',nx.o)}시작${nx.p}`,d:nx.o,g:'B',w:go};
 const on2=w.filter(x=>x.k&&(!x.o||x.o<=T))[0];
 if(on2)return{c:'open',big:nb(en+' 중'),sub:(on2.o?`${dt(on2.o)}부터`:nb('마감일 안내 없음'))+on2.p,g:'A'};
 const b=w.filter(x=>x.o||x.c).map(x=>({x,p:again(x.o||x.c,per)})).sort((a,b)=>a.p-b.p)[0];
 if(b){const{o,c}=b.x;return past(b.p,'지난번 '+nb(o&&c?`${ymd(o)}~${o.getFullYear()===c.getFullYear()?`${c.getMonth()+1}.${c.getDate()}`:ymd(c)}`:o?`${ymd(o)} 시작`:`${ymd(c)} 마감`))}
 const po=D(s.post);return po?past(again(po,per),`지난\u00a0공고 ${ymd(po)}`):w.length?{c:'always',big:nb(en+' 확인'),sub:nb('공식 안내를 보세요')}:null}
// first and last day of what is held: the round that comes next, else the latest one
const held=s=>{if(!s||s.k!=='event')return null;const x=s.n?s.n.find(x=>D(x[1]||x[0])>=T)||s.n[s.n.length-1]:s.d;return x?[x[0],x[1]||x[0]]:null};
const rank={open:0,next:1,past:2,always:3},key=r=>r?rank[r.c]*1e5+(r.d?n(r.d):r.c==='open'?9e4:0):4e5;
const thin=matchMedia('(max-width:900px)'),far=d=>d&&n(d)>330;
const states=()=>{const slim=thin.matches;for(const e of $$('[data-s]')){const r=e.r=st(e.s=JSON.parse(e.dataset.s));if(!r)continue;
 e.classList.remove('open','next','past','always','hot','same');e.classList.add(r.c);e.classList.toggle('hot',!!r.hot);e.classList.toggle('same',!!r.same);
 const b=$('[data-b]',e),s=$('[data-u]',e),v=$('[data-v]',e);if(b)b.innerHTML=r.big;if(s)s.replaceChildren(...(slim&&e.matches('.row')?r.sub.replace(/(20\d\d)년\u00a0/,far(r.d)?'$1.':'').replace(/(\d+)월\u00a0(\d+)일/g,'$1.$2'):r.sub).split(' · ').flatMap(x=>[el('span',{textContent:x}),' ']));if(v&&v.matches('small'))v.textContent=r.d&&r.c!=='past'?(far(r.d)?dt:md)(r.d):r.sub}};
let redraw=()=>{};states();thin.onchange=()=>{states();redraw()};      // short dates on a narrow screen, also after turning the phone
const rows=$$('.row'),up=document.documentElement.dataset.up;
const sorted=a=>a.sort((x,y)=>key(x.r)-key(y.r));
for(const l of $$('[data-sort]'))l.append(...sorted([...l.children]));
for(const c of $$('.fq [aria-current]')){const b=c.parentNode;b.scrollLeft=c.offsetLeft-b.offsetLeft-(b.clientWidth-c.offsetWidth)/2}      // a row of names that is wider than the phone: show where we are
const link=e=>$('h3 a',e).getAttribute('href'),nick=e=>e.dataset.n;
// what is saved stays in this browser: "saved" is the list, "mine" says what the reader noted about some of it. a, z: first and last day of what they signed up for (1: no day of its own), w: the day they go, m: a note, r: how it went
const KEY=document.documentElement.dataset.key,read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};let saved=read('saved:'+KEY,[]),mine=read('mine:'+KEY,{});
const keep=()=>{try{localStorage.setItem('saved:'+KEY,JSON.stringify(saved));localStorage.setItem('mine:'+KEY,JSON.stringify(mine))}catch{}},signed=i=>saved.includes(i)&&(mine[i]||{}).a;
const note=(i,o)=>{const m={...mine[i],...o};for(const k in m)if(!m[k])delete m[k];if(Object.keys(m).length)mine[i]=m;else delete mine[i];keep()};
const paint=()=>{$$('button[data-id]').forEach(b=>{const y=saved.includes(b.dataset.id);b.setAttribute('aria-pressed',y);const t=$('span',b);if(t)t.textContent=y?'저장했어요':'저장'});$$('button[data-did]').forEach(b=>b.setAttribute('aria-pressed',!!signed(b.dataset.did)));$$('[data-saved]').forEach(e=>{e.textContent=saved.length;e.hidden=!saved.length})};
paint();
const list=$('.ib a[href$="my/"]'),toast=t=>{$('.toast')?.remove();if($('#my')||!list)return;const p=el('p',{className:'toast'},el('span',{textContent:t}),el('a',{href:list.getAttribute('href'),textContent:'보기'}));p.setAttribute('role','status');document.body.append(p);setTimeout(()=>p.remove(),4000)};
document.addEventListener('click',e=>{const b=e.target.closest('button[data-id],button[data-did]');if(b){const i=b.dataset.id||b.dataset.did,to=list&&list.getAttribute('aria-label');
  if(b.dataset.did){const on=!signed(i),h=held((b.closest('[data-s]')||$('.stbox[data-s]')||{}).s);if(on&&!saved.includes(i))saved=[...saved,i];note(i,on?{a:h?h[0]:1,z:h&&h[1]!==h[0]?h[1]:0}:{a:0,z:0});if(on)toast(`‘${to}’에 표시해 뒀어요`)}
  else{const on=!saved.includes(i);saved=on?[...saved,i]:saved.filter(x=>x!==i);keep();if(on)toast(`‘${to}’에 저장했어요`);else $('.toast')?.remove()}
  paint();if(F&&F.st==='saved')show();redraw(i);return}
 const s=e.target.closest('[data-share]');if(s){const o={title:document.title,url:location.href.split('#')[0]+s.dataset.share};if(navigator.share)navigator.share(o).catch(()=>{});else navigator.clipboard?.writeText(o.url).then(()=>{const t=$('span',s);if(t){const was=t.textContent;t.textContent='주소를 복사했어요';setTimeout(()=>t.textContent=was,1800)}})}});
// first page
const opened=rows.filter(e=>e.r&&e.r.g==='A'),coming=rows.filter(e=>e.r&&e.r.g==='B');
$$('[data-n-open]').forEach(e=>{e.textContent=opened.length;e.closest('.pill').hidden=!opened.length});$$('[data-n-next]').forEach(e=>{e.textContent=coming.length;e.closest('.pill').hidden=!coming.length});
$$('.cat[data-k]').forEach(c=>{const a=opened.filter(e=>e.dataset.k===c.dataset.k),k=a.length;$('p',c).innerHTML=k?`<b>${k}</b>${c.dataset.c} ${a.some(e=>['지금','오늘'].includes(e.r.big))?'열려 있어요':c.dataset.w}`:`<b>${c.dataset.a}</b>${c.dataset.c}`});
// this week from today on, and what the reader saved
const sun=new Date(T);sun.setDate(T.getDate()+(7-T.getDay())%7);const week=$('[data-n-week]');if(week){const k=rows.filter(e=>{const h=held(e.s);return h&&D(h[0])<=sun&&D(h[1])>=T}).length;if(k)week.append(' ',el('b',{textContent:k+'개'}))}
const mybox=$('#own');if(mybox&&saved.length){const a=saved.map(i=>{const e=$(`.row[data-id="${i}"],#past [data-id="${i}"]`),l=e?$('a',e):$(`.every a[href="c/${i}/"]`);if(!l)return null;const r=e&&e.r,m=!(r&&r.off)&&signed(i),d=m&&m!==1?D(m):r&&r.d;
  return{l:l.getAttribute('href'),t:e?nick(e):l.textContent,c:((e||l.closest('[class^=c]')).className.match(/\bc\d\b/)||[''])[0],k:r&&r.off&&signed(i)?0:!d||r&&r.c==='past'&&!m?999:n(d)<0?998:n(d),w:m?(m===1?'신청함':n(d)<0?ymd(d):dd(n(d))):!r?'':r.c==='past'||!r.w?r.big:`${dd(n(r.d))} ${r.w}`,h:!m&&r&&r.hot}}).filter(Boolean).sort((x,y)=>x.k-y.k).slice(0,6);
 $('ul',mybox).append(...a.map(x=>{const g=el('a',{href:x.l},el('span',{textContent:x.t}),el('em',{innerHTML:x.w}));return el('li',{className:x.c+(x.h?' hot':x.k>=998?' past':'')},g)}));mybox.hidden=!a.length}
const tick=$('.tick');if(tick){const now=r=>['지금','오늘'].includes(r.big),at=e=>now(e.r)?+T:+e.r.d;let a=sorted([...opened]).filter(e=>e.r.d&&n(e.r.d)<=31);const only=a.length>=5;if(!only)a=[...opened,...coming].filter(e=>e.r.d).sort((x,y)=>at(x)-at(y));a=a.slice(0,16);
 if(a.length>=5){const one=()=>a.map(e=>{const l=el('a',{href:link(e)});const b=el('b');b.textContent=now(e.r)?e.r.big:dd(n(e.r.d))+(e.r.w&&!only?' '+e.r.w:'');l.append(b,nick(e));return el('li',{},l)});const u=$('ul',tick);u.append(...one(),...one().map(x=>(x.setAttribute('aria-hidden',true),$('a',x).tabIndex=-1,x)));
  u.style.setProperty('--t',a.length*5+'s');$('strong',tick).textContent=only?tick.dataset.a:tick.dataset.b;$('button',tick).onclick=e=>{const off=tick.classList.toggle('off');e.currentTarget.setAttribute('aria-label',off?'흐르는 목록 움직이기':'흐르는 목록 멈추기');$('use',tick).setAttribute('href',off?'#i-play':'#i-pause')};tick.hidden=false}}
// which list an item belongs to depends on the day of the visit
const now=$('#now'),soon=$('#soon');if(now&&soon){const all=sorted([...now.children,...soon.children].filter(e=>e.r));for(const e of [...now.children,...soon.children])e.hidden=true;
 const put=(u,g)=>{const a=all.filter(e=>e.r.g===g&&(!u.dataset.only||e.r.w));a.forEach((e,i)=>{e.hidden=i>=(+u.dataset.most||12);u.append(e)});u.closest('section').hidden=!a.length};put(now,'A');put(soon,'B')}
const gone=$('#past');if(gone){const a=sorted([...gone.children].filter(e=>e.r&&e.r.g==='C')).slice(0,10);for(const e of gone.children)e.hidden=true;for(const e of a){e.hidden=false;gone.append(e)}gone.closest('section').hidden=a.length<3}
// what is on, week by week: the weeks that are over go, the first two get a name
const wk=$$('[data-week]');if(wk.length){const mon=new Date(sun);mon.setDate(sun.getDate()-6);let any=0;for(const w of wk){const k=Math.round((D(w.dataset.week)-mon)/6048e5),a=$$('.row',w);for(const e of a)e.hidden=e.r.c==='past';w.hidden=k<0||a.every(e=>e.hidden);any|=!k&&!w.hidden;$('small',w).textContent=k===0?'이번 주말':k===1?'다음 주말':''}$('#noweek').hidden=!!any}
// similar items: the open ones first when this one is closed
const sim=$('#sim');if(sim){const me=($('.stbox')||{}).r,shut=!me||me.c==='past'||me.same&&/끝/.test(me.sub),a=[...sim.children],op=a.filter(e=>e.r&&(e.r.c==='open'||e.r.go)),all=shut?[...op,...a.filter(e=>!op.includes(e))]:a,h=$('h2',sim.closest('section'));all.forEach((e,i)=>{e.hidden=i>3;sim.append(e)});h.textContent=shut&&op.length?h.dataset.a:h.dataset.b;const go=$('.alt');if(go)go.hidden=!(shut&&op.length)}
// find
const J='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',ha=k=>String.fromCharCode(44032+k);
// what is typed may be only the first consonants or not finished yet: ㅊㅊ and 춘처 both find 춘천
const rx=t=>new RegExp([...t].map((c,i,a)=>{const j=J.indexOf(c),k=c.charCodeAt(0)-44032;return j>=0?`[${c}${ha(j*588)}-${ha(j*588+587)}]`:i===a.length-1&&k>=0&&k<11172&&k%28===0?`[${c}-${ha(k+27)}]`:c.replace(/[^\w가-힣]/g,'\\$&')}).join(''));
const hit=(e,x)=>rx(x).test(/[ㄱ-ㅎ]/.test(x)?`${e.dataset.n} ${e.dataset.r}`.toLowerCase():e.dataset.t);
let F=null,order=()=>{},asked='';const flt=$('.flt'),terms=()=>F.q.trim().toLowerCase().split(/\s+/).filter(Boolean),own=(e,t)=>t.every(x=>rx(x).test(e.dataset.n.toLowerCase()))?2:t.every(x=>rx(x).test(e.dataset.t.split('‖')[0]))?1:0;
// what the site has besides the items: guides, tools, themes, dishes, books (find/more.json, read when something is typed)
const xt=$('#xt');let ex=null,had='';
function wide(t){const q=t.join(' ');if(!xt||!q){if(xt)xt.hidden=true;had='';return 0}
 if(!ex){ex=[];fetch('more.json').then(r=>r.json()).then(j=>{ex=j;had='';show()}).catch(()=>{})}
 if(q!==had){had=q;const R=t.map(rx),low=s=>s.toLowerCase(),all=s=>R.every(r=>r.test(low(s))),thin=q.length<2||/[ㄱ-ㅎ]/.test(q),
  cut=s=>{const i=Math.min(...R.map(r=>low(s).search(r)));return s.length<80?s:(i>24?'…'+s.slice(i-24,i+56):s.slice(0,80))+'…'},
  G=ex.map(([g,u,L])=>[g,L.map(([h,n,s,w,d])=>{const l=!thin&&w&&w.split('\n').find(all),at=x=>Math.min(.9,Math.max(0,low(x).search(R[0]))/50),k=all(n)?3-at(n):thin?0:all(n+' '+s)?2:l?d===0?1-at(l):1:0;return[k,u+h,n,k===1&&d!==0?cut(l.split('|').map((c,i)=>c&&(i?d[i]+' '+c:c)).filter(Boolean).join(' · ')):s]}).filter(x=>x[0]).sort((a,b)=>b[0]-a[0])]).filter(x=>x[1].length).sort((a,b)=>b[1][0][0]-a[1][0][0]);
  xt.replaceChildren(...G.flatMap(([g,f])=>{const li=f.map(([,h,n,s],i)=>el('li',{hidden:i>3&&f.length>5},el('a',{href:h,textContent:n}),el('small',{textContent:s})));
   return[el('h2',{className:'gh'},g+' ',el('small',{textContent:f.length+'개'})),el('ul',{},...li),...(f.length>5?[el('button',{type:'button',className:'btn',textContent:f.length-4+'개 더 보기',onclick(){li.forEach(x=>x.hidden=false);this.remove()}})]:[])]}));xt.hidden=!G.length}
 return xt.hidden?0:1}
function show(){const t=terms(),z=F.r&&$$('select[data-f="r"] option',flt).find(o=>o.value===F.r),zone=z&&z.dataset.in?z.dataset.in.split(','):[F.r];let c=0;if(asked!==t.join()){asked=t.join();order()}
 for(const e of rows){const s=e.r?e.r.c:'always',ok=t.every(x=>hit(e,x))&&(!F.x||(' '+e.dataset.x+' ').includes(` ${F.x} `))&&(!F.y||(' '+e.dataset.y+' ').includes(` ${F.y} `))&&(!F.s||e.dataset.k===F.s)&&(!F.m||(','+e.dataset.m+',').includes(','+F.m+',')||(e.r&&e.r.d&&e.r.d.getMonth()+1===+F.m&&e.r.c!=='past'))&&(!F.r||zone.includes(e.dataset.r))&&(!F.st||(F.st==='saved'?saved.includes(e.dataset.id):s===F.st||F.st==='open'&&!!(e.r&&e.r.go)));e.hidden=!ok;c+=ok}
 const lone=wide(t)&&!c&&!['s','m','r','st','x','y'].some(k=>F[k]);$('.res').hidden=$('#list').hidden=lone;
 $('#n').textContent=c;$('#rst').hidden=!['q','s','m','r','st','x','y'].some(k=>F[k]);$('#none').hidden=c>0||lone;$('#none').textContent=F.st==='saved'&&!saved.length?'아직 저장한 것이 없어요. 목록에서 책갈피를 누르면 여기에 모여요.':t.length&&!['s','m','r','st','x','y'].some(k=>F[k])?'찾은 것이 없어요. 낱말을 줄이거나 바꿔 보세요.':'조건에 맞는 것이 없어요. 조건을 하나씩 풀어 보세요.';
 $('#q').value!==F.q&&($('#q').value=F.q);$$('[data-f]',flt).forEach(b=>b.setAttribute('aria-pressed',(F[b.dataset.f]||'')===b.dataset.v));$$('select[data-f]',flt).forEach(x=>x.value=F[x.dataset.f]||'');
 $$('.srt button').forEach(b=>b.setAttribute('aria-pressed',(F.o||'')===b.dataset.v));
 $$('.tabs a').forEach(a=>a.dataset.t===(F.st==='saved'?'my':'find')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const p=new URLSearchParams();for(const k in F)if(F[k])p.set(k,F[k]);try{history.replaceState(null,'',location.pathname+(p+''?'?'+p:''))}catch{}}
if(flt){const p=new URLSearchParams(location.search);F={};for(const k of['q','x','y','s','m','r','st','o'])F[k]=p.get(k)||'';const u=$('#list');order=()=>{const t=terms();const day=e=>{const h=held(e.s);return h&&D(h[1])>=T?n(D(h[0])):1e5};u.append(...(F.o==='day'?[...rows].sort((a,b)=>day(a)-day(b)||key(a.r)-key(b.r)):F.o==='name'?[...rows].sort((a,b)=>nick(a).localeCompare(nick(b),'ko')):sorted([...rows]).sort((a,b)=>t.length?own(b,t)-own(a,t):0)))};
 $('.srch',flt).addEventListener('submit',e=>{e.preventDefault();$('#q').blur()});$('#q').addEventListener('input',e=>{F.q=e.target.value;show()});
 flt.addEventListener('click',e=>{const b=e.target.closest('button[data-f]');if(b){F[b.dataset.f]=b.dataset.v;show()}});flt.addEventListener('change',e=>{if(e.target.matches('select')){F[e.target.dataset.f]=e.target.value;show()}});
 $$('.srt button').forEach(b=>b.onclick=()=>{F.o=b.dataset.v;order();show()});$('#rst').onclick=()=>{for(const k in F)if(k!=='o')F[k]='';show()};order();show();if(p.has('find'))$('#q').focus()}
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
   else if(m.a){g=w&&D(a?z:w)<T?'past':'done';e.classList.remove('open','next','past','always','hot','same');e.classList.add(g==='past'?'past':'next',...(w?['same']:[]));if(w&&g==='done'&&n(D(w))<=1)e.classList.add('hot');b.textContent=!w?$('.did span',e).textContent:g==='past'?'지남':D(w)<=T?'오늘':dd(n(D(w)));u.replaceChildren(el('span',{textContent:when[i]||(w?dt(D(w)):'가는 날을 적어 두면 며칠 남았는지 보여요')}))}
   else if(e.r&&e.r.c==='past')g='wait';
   $('.when',e).hidden=!!a||g==='todo'||g==='wait'||e.dataset.e==='day';const rd=$('.rd',e);if(rd)rd.hidden=g!=='done';p[g].push([w?+D(w):e.r&&e.r.d?+e.r.d:9e15,e])}
  for(const g in p){const s=$(`[data-g=${g}]`,my);s.hidden=!p[g].length;$('h2 small',s).textContent=p[g].length;$('.rows',s).append(...p[g].sort((x,y)=>g==='past'?y[0]-x[0]:g==='todo'?key(x[1].r)-key(y[1].r):x[0]-y[0]).map(x=>x[1]))}
  const new_=sent.map(x=>x.replace('*','')).filter(i=>!saved.includes(i));got.hidden=!new_.length;if(new_.length){$('p',got).textContent=`보내온 목록에 ${new_.length}개가 있어요.`;$('.rows',got).append(...new_.map(i=>by[i]))}
  const k=saved.filter(i=>by[i]).length;$('#mynone').hidden=k>0||new_.length>0;$('#mt').hidden=!k};
 const clear=()=>{sent=[];try{history.replaceState(null,'',location.pathname)}catch{}redraw()};addEventListener('hashchange',()=>{sent=hash();redraw()});
 const[add,shut]=$$('button',got).filter(b=>!b.closest('.row'));add.onclick=()=>{for(const x of sent){const i=x.replace('*','');if(!saved.includes(i)){saved.push(i);if(x!==i){const h=held(by[i].s);note(i,{a:h?h[0]:1,z:h&&h[1]!==h[0]?h[1]:0})}}}keep();paint();clear()};shut.onclick=clear;
 $('[data-go=send]').onclick=()=>{const u=location.href.split('#')[0]+'#l='+saved.filter(i=>by[i]).map(i=>i+(signed(i)?'*':'')).join('.');if(navigator.share)navigator.share({title:document.title,url:u}).catch(()=>{});else navigator.clipboard?.writeText(u).then(()=>say.textContent='목록 주소를 복사했어요. 나에게 보내 두거나 친구에게 주세요.')};
 // the files of the items, put together: they carry the reminders. What is signed up for needs only its day
 $('[data-go=cal]').onclick=async()=>{const a=saved.filter(i=>by[i]&&'i'in by[i].dataset),t=(await Promise.all(a.map(i=>fetch(`../c/${i}/${i}.ics`).then(r=>r.ok?r.text():'').catch(()=>'')))).flatMap((t,k)=>(t.match(/BEGIN:VEVENT[^]*?END:VEVENT/g)||[]).filter(v=>!signed(a[k])||/UID:.*-day-/.test(v)));
  if(!t.length){say.textContent='아직 날짜가 나온 것이 없어요. 날짜가 나오면 다시 눌러 주세요.';return}
  el('a',{href:URL.createObjectURL(new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//gadeul//KO','CALSCALE:GREGORIAN',...t,'END:VCALENDAR',''].join('\r\n')],{type:'text/calendar'})),download:'my.ics'}).click();say.textContent=`날짜 ${t.length}개를 파일로 만들었어요. 파일을 열면 캘린더에 알림과 함께 들어가요.`};
 redraw()}
$$('.yt li').forEach(x=>+x.dataset.m===T.getMonth()+1&&x.classList.add('now'));
// one item: put today on the line of dates
const tl=$('.tl[data-now]');if(tl){const li=$$('li',tl);li.forEach(x=>D(x.dataset.d)<T&&x.classList.add('was'));
 if(!li.some(x=>n(D(x.dataset.d))===0)){const at=li.find(x=>D(x.dataset.d)>T);if(at&&at!==li[0])at.before(el('li',{className:'today'},'오늘',el('b',{textContent:dt(T)})))}}
// calendar
const cal=$('#cal');if(cal){const ev=JSON.parse(cal.textContent).map(([a,b,t,h,c,w])=>({a:D(a),b:D(b),t,h,c,w})),rep=JSON.parse($('#rep').textContent),g=$('.g7.d'),ag=$('.agenda ul');let c='',y=T.getFullYear(),m=T.getMonth();
 const h=location.hash.match(/^#(\d{4})-(\d\d)$/);if(h){y=+h[1];m=+h[2]-1}
 const lo=Math.min(mi(T),...ev.map(e=>mi(e.a))),hi=Math.max(mi(T)+11,...ev.map(e=>mi(e.b||e.a))),on=(e,d)=>+e.a===+d||e.b&&d>e.a&&d<=e.b&&(e.b-e.a<4.5*864e5||+d===+e.b),nth=(e,d)=>+d===+e.a?e.w:+d===+e.b?'마지막 날':`${Math.round((d-e.a)/864e5)+1}일째`;
 const of=(y,m)=>{const a=new Date(y,m,1),z=new Date(y,m+1,0),out=ev.filter(e=>(e.b||e.a)>=a&&e.a<=z);
  if(z>=T)for(const r of rep)for(let d=1;d<=z.getDate();d++){const x=new Date(y,m,d),s=r.every.swap||{};if(x>=T&&(Object.values(s).includes(iso(x))||!s[iso(x)]&&((r.every.day||[]).includes(d)||(r.every.weekday||[]).includes(x.getDay()))&&(!r.every.month||r.every.month.includes(m+1))))out.push({a:x,t:r.t,h:r.h,c:r.c,w:`${r.every.time?r.every.time+' ':''}${r.en} 시작`})}
  return out.filter(e=>c===''||e.c===+c).sort((p,q)=>p.a-q.a)};
 const old=$('.agenda details'),lis=a=>a.map(e=>el('li',{className:'c'+e.c},(()=>{const l=el('a',{href:e.h});l.append(el('time',{textContent:`${e.a.getMonth()+1}월 ${e.a.getDate()}일(${W[e.a.getDay()]})${e.b&&e.b>e.a?`~${e.b.getMonth()!==e.a.getMonth()?e.b.getMonth()+1+'월 ':''}${e.b.getDate()}일`:''}`}),el('b',{textContent:e.t}),el('span',{textContent:e.w}));return l})()));
 const list=(a,head)=>{const now=y*12+m===mi(T)&&a.some(e=>(e.b||e.a)>=T),p=now?a.filter(e=>(e.b||e.a)<T):[];$('.agenda .h2').textContent=head;ag.replaceChildren(...lis(a.filter(e=>!p.includes(e))));old.hidden=!p.length;old.open=false;$('summary',old).textContent=`지난 일정 ${p.length}개`;$('ul',old).replaceChildren(...lis(p))};
 const ahead=()=>{const out=[];for(let i=1;i<13&&out.length<6;i++){const k=y*12+m+i,x=Math.floor(k/12),z=k%12;out.push(...of(x,z).filter(e=>e.a>=new Date(x,z,1)))}return out.slice(0,6)};
 const draw=()=>{const a=of(y,m),s=new Date(y,m,1),z=new Date(y,m+1,0);$('.cb h2').textContent=`${y}년 ${m+1}월`;const fut=a.filter(e=>(e.b||e.a)>=T).length;$('.cb p').innerHTML=z<T?`지난 일정 <b>${a.length}</b>개`:`남은 일정 <b>${fut}</b>개${a.length-fut?` · 지난 ${a.length-fut}개`:''}`;
  const[p,q]=$$('.cb .btn');p.disabled=y*12+m<=lo;q.disabled=y*12+m>=hi;$('span',p).textContent=`${(m+11)%12+1}월`;$('span',q).textContent=`${(m+1)%12+1}월`;
  const cells=[];for(let i=-s.getDay();i<z.getDate()+(6-z.getDay());i++){const d=new Date(y,m,i+1),o=d.getMonth()!==m,t=o?[]:a.filter(e=>on(e,d)),x=el('div',{className:'day'+(o?' out':d<T?' gone':'')+(+d===+T?' now':'')+(t.length?' has':'')},el('b',{textContent:o&&d.getDate()===1?`${d.getMonth()+1}월 1일`:d.getDate()}));
   if(t.length){x.append(el('span',{className:'n',textContent:t.length}),...t.slice(0,3).map(e=>el('a',{href:e.h,className:'c'+e.c},el('span',{},e.t,el('small',{textContent:nth(e,d)})))));if(t.length>3)x.append(el('small',{textContent:`+${t.length-3}개 더`}));x.onclick=v=>{if(v.target.closest('a'))return;list(t,`${m+1}월 ${d.getDate()}일(${W[d.getDay()]})`);$('.agenda').scrollIntoView({block:'nearest'})}}cells.push(x)}
  g.replaceChildren(...cells);const nx=y*12+m===mi(T)&&!fut?ahead():[];list(nx.length?[...a,...nx]:a,nx.length?'다음 일정':y*12+m===mi(T)&&fut?`${m+1}월에 남은 일정`:`${m+1}월 일정`);
  const ly=a.length||nx.length||z<T?[]:of(y-1,m);$('#calnone').hidden=a.length>0||nx.length>0;if(!a.length&&!nx.length){$('#calnone').textContent=ly.length?'아직 발표된 날짜가 없어요. 아래는 작년 이맘때 날짜예요.':'이 달에는 정리된 날짜가 없어요.';if(ly.length)list(ly,`${y-1}년 ${m+1}월에는`)}
  $$('.cb [data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===c));try{history.replaceState(null,'',`#${y}-${String(m+1).padStart(2,'0')}`)}catch{}};
 const[p,q]=$$('.cb .btn');const mv=k=>{const i=y*12+m+k;y=Math.floor(i/12);m=i%12;draw()};p.onclick=()=>mv(-1);q.onclick=()=>mv(1);$('.cb .more').onclick=()=>{y=T.getFullYear();m=T.getMonth();draw()};$$('.cb [data-v]').forEach(b=>b.onclick=()=>{c=b.dataset.v;draw()});draw()}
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
