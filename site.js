{
const T=new Date();T.setHours(0,0,0,0);
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const D=s=>{if(!s)return null;const[a,b,c]=s.split('-');return new Date(a,b-1,c)},W='일월화수목금토';
const n=d=>Math.round((d-T)/864e5),nb=s=>s.replace(/ /g,'\u00a0'),md=d=>nb(`${d.getMonth()+1}월 ${d.getDate()}일(${W[d.getDay()]})`),dt=d=>(d.getFullYear()!==T.getFullYear()?d.getFullYear()+'년\u00a0':'')+md(d);
const ymd=d=>`${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()}`,mi=d=>d.getFullYear()*12+d.getMonth();
const dd=k=>k===0?'오늘':k===1?'내일':`D-${k}`,dl=k=>k<=1?`${dd(k)}<u> 마감</u>`:`D-${k}`;
const again=(d,per)=>{const x=new Date(d);while(x<T)x.setFullYear(x.getFullYear()+per);return x};
const nextEvery=e=>{const out=[];
 for(const w of e.weekday||[]){const x=new Date(T);x.setDate(x.getDate()+((w-x.getDay())+7)%7);while(e.month&&!e.month.includes(x.getMonth()+1))x.setDate(x.getDate()+7);out.push(x)}
 for(const m of e.day||[])for(let k=0;k<13;k++){const x=new Date(T.getFullYear(),T.getMonth()+k,m);if(x>=T&&x.getDate()===m&&(!e.month||e.month.includes(x.getMonth()+1))){out.push(x);break}}
 return out.sort((a,b)=>a-b)[0]};
// Same rules as status() in build_site.py. c: state, big and sub: what the reader sees, d: the day it is about, g: group on the first page
function st(s){
 if(s.n){const q=s.n.map(x=>({x,e:D(x[1]||x[0]),p:again(D(x[2]||x[0]),s.per||1)})),{x}=q.find(z=>z.e>=T)||q.sort((a,b)=>a.p-b.p)[0];s={...s,d:x,w:x[2]||x[3]||x[4]?[[x[2],x[3],'',x[4]]]:[]}}
 const en=s.en||'접수',on=s.on||'',go=nb(en+' 시작'),stop=nb(en+' 마감');
 if(s.every){const x=nextEvery(s.every),k=n(x);return{c:'next',big:dd(k),sub:`${dt(x)} ${s.every.time?nb(s.every.time)+' ':''}${go}`,d:x,g:'B',hot:k<=1,w:go}}
 if(s.roll)return{c:'always',big:'언제나',sub:nb({1:'정해진 마감 없음',2:'거의 매주 열려요'}[s.roll]||s.roll)};
 const w=(s.w||[]).map(([o,c,p,k])=>({o:D(o),c:D(c),p:p?` · ${p}`:'',k:k&&!c&&D(k)>=T})),day=D(s.d&&s.d[0]),end=D(s.d&&s.d[1])||day,per=s.per||1;
 const past=(p,sub,w)=>({c:'past',big:`${p.getMonth()+1}월쯤${w?'<i> '+w+'</i>':''}`,sub,d:p,g:n(p)<=62?'C':''});
 if(s.k==='event'){
  if(!day)return null;
  if(day<=T&&end>=T)return{c:'open',big:end>day?'지금':'오늘',sub:end>day?`${dt(end)}까지`:dt(day),d:end,g:'A',hot:n(end)<=1};
  if(end>=T){const e=w[0]||{};
   if(e.c&&e.c>=T&&(!e.o||e.o<=T))return{c:'open',big:dl(n(e.c)),sub:`${dt(e.c)} ${stop}`,d:e.c,g:'A',hot:n(e.c)<=1,w:stop};
   if(e.o&&e.o>T)return{c:'next',big:`<u>${en} </u>예정`,sub:`${dt(e.o)} ${go}`,d:e.o,g:'B',w:go};
   return{c:'next',big:dd(n(day)),sub:dt(day)+(on?` ${nb(on)}`:'')+(e.k?` · ${nb(en+' 중')}`:e.c&&e.c<T?` · ${nb(en+' 끝')}`:e.o&&!e.c?` · ${nb(`${e.o.getMonth()+1}월 ${e.o.getDate()}일부터 ${en}`)}`:''),d:day,g:'B'}}
  const o=w[0]&&w[0].o;return past(again(o||day,per),`지난번 ${ymd(o||day)}`,o?en:'')}
 const now=w.filter(x=>x.c&&x.c>=T&&(!x.o||x.o<=T)).sort((a,b)=>a.c-b.c)[0];
 if(now)return{c:'open',big:dl(n(now.c)),sub:`${dt(now.c)} 마감${now.p}`,d:now.c,g:'A',hot:n(now.c)<=1,w:'마감'};
 const nx=w.filter(x=>x.o&&x.o>T).sort((a,b)=>a.o-b.o)[0];
 if(nx)return{c:'next',big:`<u>${en} </u>예정`,sub:`${dt(nx.o)} 시작${nx.p}`,d:nx.o,g:'B',w:go};
 const on2=w.filter(x=>x.k&&(!x.o||x.o<=T))[0];
 if(on2)return{c:'open',big:nb(en+' 중'),sub:(on2.o?`${dt(on2.o)}부터`:nb('마감일 안내 없음'))+on2.p,g:'A'};
 const b=w.filter(x=>x.o||x.c).map(x=>({x,p:again(x.o||x.c,per)})).sort((a,b)=>a.p-b.p)[0];
 if(b){const{o,c}=b.x;return past(b.p,'지난번 '+nb(o&&c?`${ymd(o)}~${o.getFullYear()===c.getFullYear()?`${c.getMonth()+1}.${c.getDate()}`:ymd(c)}`:o?`${ymd(o)} 시작`:`${ymd(c)} 마감`))}
 const po=D(s.post);return po?past(again(po,per),`지난\u00a0공고 ${ymd(po)}`):w.length?{c:'always',big:nb(en+' 확인'),sub:nb('공식 안내를 보세요')}:null}
const rank={open:0,next:1,past:2,always:3},key=r=>r?rank[r.c]*1e5+(r.d?n(r.d):r.c==='open'?9e4:0):4e5;
const slim=matchMedia('(max-width:900px)').matches,far=d=>d&&n(d)>330;
for(const e of $$('[data-s]')){const r=e.r=st(JSON.parse(e.dataset.s));if(!r)continue;
 e.classList.remove('open','next','past','always','hot');e.classList.add(r.c);e.classList.toggle('hot',!!r.hot);
 const b=$('[data-b]',e),s=$('[data-u]',e),v=$('[data-v]',e);if(b)b.innerHTML=r.big;if(s)s.textContent=slim&&e.matches('.row')?r.sub.replace(/(20\d\d)년\u00a0/,far(r.d)?'$1.':'').replace(/(\d+)월\u00a0(\d+)일/g,'$1.$2'):r.sub;if(v&&v.matches('small'))v.textContent=r.d&&r.c!=='past'?(far(r.d)?dt:md)(r.d):r.sub}
const rows=$$('.row'),up=document.documentElement.dataset.up;
const sorted=a=>a.sort((x,y)=>key(x.r)-key(y.r));
for(const l of $$('[data-sort]'))l.append(...sorted([...l.children]));
const link=e=>$('h3 a',e).getAttribute('href'),nick=e=>e.dataset.n;
// saved items stay in this browser
const K='saved:'+document.documentElement.dataset.key;let saved=[];try{saved=JSON.parse(localStorage.getItem(K))||[]}catch{}
const paint=()=>{$$('button[data-id]').forEach(b=>{const y=saved.includes(b.dataset.id);b.setAttribute('aria-pressed',y);const t=$('span',b);if(t)t.textContent=y?'저장했어요':'저장'});$$('[data-saved]').forEach(e=>{e.textContent=saved.length;e.hidden=!saved.length})};
paint();
document.addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(b){const i=b.dataset.id;saved=saved.includes(i)?saved.filter(x=>x!==i):[...saved,i];try{localStorage.setItem(K,JSON.stringify(saved))}catch{}paint();if(F&&F.st==='saved')show();return}
 const s=e.target.closest('[data-share]');if(s){const o={title:document.title,url:location.href};if(navigator.share)navigator.share(o).catch(()=>{});else navigator.clipboard?.writeText(o.url).then(()=>{const t=$('span',s);if(t){t.textContent='주소를 복사했어요';setTimeout(()=>t.textContent='공유',1800)}})}});
// first page
const opened=rows.filter(e=>e.r&&e.r.g==='A'),coming=rows.filter(e=>e.r&&e.r.g==='B');
$$('[data-n-open]').forEach(e=>{e.textContent=opened.length;e.closest('.pill').hidden=!opened.length});$$('[data-n-next]').forEach(e=>{e.textContent=coming.length;e.closest('.pill').hidden=!coming.length});
$$('.cat[data-k]').forEach(c=>{const a=opened.filter(e=>e.dataset.k===c.dataset.k),k=a.length;$('p',c).innerHTML=k?`<b>${k}</b>${c.dataset.c} ${a.some(e=>['지금','오늘'].includes(e.r.big))?'열려 있어요':c.dataset.w}`:`<b>${c.dataset.a}</b>${c.dataset.c}`});
const tick=$('.tick');if(tick){const now=r=>['지금','오늘'].includes(r.big),at=e=>now(e.r)?+T:+e.r.d;let a=sorted([...opened]).filter(e=>e.r.d&&n(e.r.d)<=31);const only=a.length>=5;if(!only)a=[...opened,...coming].filter(e=>e.r.d).sort((x,y)=>at(x)-at(y));a=a.slice(0,16);
 if(a.length>=5){const one=()=>a.map(e=>{const l=el('a',{href:link(e)});const b=el('b');b.textContent=now(e.r)?e.r.big:dd(n(e.r.d))+(e.r.w&&!only?' '+e.r.w:'');l.append(b,nick(e));return el('li',{},l)});const u=$('ul',tick);u.append(...one(),...one().map(x=>(x.setAttribute('aria-hidden',true),$('a',x).tabIndex=-1,x)));
  u.style.setProperty('--t',a.length*5+'s');$('strong',tick).textContent=only?tick.dataset.a:tick.dataset.b;$('button',tick).onclick=e=>{const off=tick.classList.toggle('off');e.currentTarget.setAttribute('aria-label',off?'흐르는 목록 움직이기':'흐르는 목록 멈추기');$('use',tick).setAttribute('href',off?'#i-play':'#i-pause')}}else tick.hidden=true}
const strip=$('.strip');if(strip){const box=$('#soon'),all=sorted([...box.children]).filter(e=>e.r&&e.r.d),cur=mi(T),N=8,by=i=>all.filter(e=>Math.max(mi(e.r.d),cur)===cur+i);
 const pick=i=>{const a=by(i),m=(cur+i)%12+1;$$('button',strip).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$$('.row',box).forEach(e=>e.hidden=true);a.slice(0,7).forEach(e=>e.hidden=false);
  $('#soonsub').innerHTML=`<b>${m}월에 챙길 것 ${a.length}${box.dataset.c}</b>${a.some(e=>e.r.c==='past')?' · ‘쯤’은 지난번 날짜로 본 때예요':''}`;const o=$('#soonmore');o.hidden=a.length<=7;o.href=`find/?m=${m}`;$('span',o).textContent=`${m}월 ${a.length}${box.dataset.c} 모두 보기`;$('#soonnone').hidden=a.length>0};
 for(let i=0;i<N;i++){const y=Math.floor((cur+i)/12),m=(cur+i)%12+1,c=by(i).length,b=el('button',{type:'button',className:c?'':'z'},el('small',{},!i||m===1?`${y}년`:''),el('b',{},`${m}월`),el('i',{},c?`${c}${box.dataset.c}`:'–'));b.setAttribute('aria-label',`${y}년 ${m}월 ${c}${box.dataset.c}`);b.onclick=()=>pick(i);strip.append(b)}
 let f=0;while(f<N-1&&!by(f).length)f++;pick(f);box.append(...all)}
const again2=$('#again');if(again2){const a=sorted(rows.filter(e=>e.r&&e.r.g==='C')).slice(0,10),u=$('ul',again2);again2.hidden=a.length<3;
 u.append(...a.map(e=>{const h=el('div',{className:'hd'},el('small',{textContent:$('.chip',e).textContent.trim()}),el('b',{innerHTML:e.r.big}),el('span',{textContent:e.r.sub})),g=$('.gi',e);
  return el('li',{className:[...e.classList].find(c=>/^c\d/.test(c))||''},h,el('div',{className:'bd'},el('a',{href:link(e),textContent:nick(e)}),el('p',{textContent:g?g.textContent:''})))}))}
// find
let F=null,order=()=>{},asked='';const flt=$('.flt'),terms=()=>F.q.trim().toLowerCase().split(/\s+/).filter(Boolean),own=(e,t)=>t.every(x=>e.dataset.t.split('‖')[0].includes(x));
function show(){const t=terms();let c=0;if(asked!==t.join()){asked=t.join();order()}
 for(const e of rows){const s=e.r?e.r.c:'always',ok=t.every(x=>e.dataset.t.includes(x))&&(!F.s||e.dataset.k===F.s)&&(!F.m||(','+e.dataset.m+',').includes(','+F.m+',')||(e.r&&e.r.d&&e.r.d.getMonth()+1===+F.m&&e.r.c!=='past'))&&(!F.r||e.dataset.r===F.r)&&(!F.st||(F.st==='saved'?saved.includes(e.dataset.id):s===F.st));e.hidden=!ok;c+=ok}
 $('#n').textContent=c;$('#none').hidden=c>0;$('#none').textContent=F.st==='saved'&&!saved.length?'아직 저장한 것이 없어요. 목록에서 책갈피를 누르면 여기에 모여요.':'조건에 맞는 것이 없어요. 조건을 하나씩 풀어 보세요.';
 $('#q').value!==F.q&&($('#q').value=F.q);$$('[data-f]',flt).forEach(b=>b.setAttribute('aria-pressed',(F[b.dataset.f]||'')===b.dataset.v));$$('select[data-f]',flt).forEach(x=>x.value=F[x.dataset.f]||'');
 $$('.srt button').forEach(b=>b.setAttribute('aria-pressed',(F.o||'')===b.dataset.v));
 $$('.tabs a').forEach(a=>a.dataset.t===(F.st==='saved'?'saved':'find')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 const p=new URLSearchParams();for(const k in F)if(F[k])p.set(k,F[k]);try{history.replaceState(null,'',location.pathname+(p+''?'?'+p:''))}catch{}}
if(flt){const p=new URLSearchParams(location.search);F={};for(const k of['q','s','m','r','st','o'])F[k]=p.get(k)||'';const u=$('#list');order=()=>{const t=terms();u.append(...(F.o==='name'?[...rows].sort((a,b)=>nick(a).localeCompare(nick(b),'ko')):sorted([...rows]).sort((a,b)=>t.length?own(b,t)-own(a,t):0)))};
 $('.srch',flt).addEventListener('submit',e=>{e.preventDefault();$('#q').blur()});$('#q').addEventListener('input',e=>{F.q=e.target.value;show()});
 flt.addEventListener('click',e=>{const b=e.target.closest('button[data-f]');if(b){F[b.dataset.f]=b.dataset.v;show()}});flt.addEventListener('change',e=>{if(e.target.matches('select')){F[e.target.dataset.f]=e.target.value;show()}});
 $$('.srt button').forEach(b=>b.onclick=()=>{F.o=b.dataset.v;order();show()});order();show();if(p.has('find'))$('#q').focus()}
// one item: put today on the line of dates
const tl=$('.tl[data-now]');if(tl){const li=$$('li',tl);li.forEach(x=>D(x.dataset.d)<T&&x.classList.add('was'));
 if(!li.some(x=>n(D(x.dataset.d))===0)){const at=li.find(x=>D(x.dataset.d)>T);if(at&&at!==li[0])at.before(el('li',{className:'today'},'오늘',el('b',{textContent:dt(T)})))}}
// calendar
const cal=$('#cal');if(cal){const ev=JSON.parse(cal.textContent).map(([a,b,t,h,c,w])=>({a:D(a),b:D(b),t,h,c,w})),rep=JSON.parse($('#rep').textContent),g=$('.g7.d'),ag=$('.agenda ul');let c='',y=T.getFullYear(),m=T.getMonth();
 const h=location.hash.match(/^#(\d{4})-(\d\d)$/);if(h){y=+h[1];m=+h[2]-1}
 const lo=Math.min(mi(T),...ev.map(e=>mi(e.a))),hi=Math.max(mi(T)+11,...ev.map(e=>mi(e.b||e.a))),on=(e,d)=>+e.a===+d||e.b&&d>e.a&&d<=e.b&&(e.b-e.a<4.5*864e5||+d===+e.b),nth=(e,d)=>+d===+e.a?e.w:+d===+e.b?'마지막 날':`${Math.round((d-e.a)/864e5)+1}일째`;
 const of=(y,m)=>{const a=new Date(y,m,1),z=new Date(y,m+1,0),out=ev.filter(e=>(e.b||e.a)>=a&&e.a<=z);
  if(z>=T)for(const r of rep)for(let d=1;d<=z.getDate();d++){const x=new Date(y,m,d);if(x>=T&&((r.every.day||[]).includes(d)||(r.every.weekday||[]).includes(x.getDay()))&&(!r.every.month||r.every.month.includes(m+1)))out.push({a:x,t:r.t,h:r.h,c:r.c,w:`${r.every.time?r.every.time+' ':''}${r.en} 시작`})}
  return out.filter(e=>c===''||e.c===+c).sort((p,q)=>p.a-q.a)};
 const old=$('.agenda details'),lis=a=>a.map(e=>el('li',{className:'c'+e.c},(()=>{const l=el('a',{href:e.h});l.append(el('time',{textContent:`${e.a.getMonth()+1}월 ${e.a.getDate()}일(${W[e.a.getDay()]})${e.b&&e.b>e.a?`~${e.b.getMonth()!==e.a.getMonth()?e.b.getMonth()+1+'월 ':''}${e.b.getDate()}일`:''}`}),el('b',{textContent:e.t}),el('span',{textContent:e.w}));return l})()));
 const list=(a,head)=>{const now=y*12+m===mi(T)&&a.some(e=>(e.b||e.a)>=T),p=now?a.filter(e=>(e.b||e.a)<T):[];$('.agenda .h2').textContent=head;ag.replaceChildren(...lis(a.filter(e=>!p.includes(e))));old.hidden=!p.length;old.open=false;$('summary',old).textContent=`지난 일정 ${p.length}개`;$('ul',old).replaceChildren(...lis(p))};
 const draw=()=>{const a=of(y,m),s=new Date(y,m,1),z=new Date(y,m+1,0);$('.ph h1').textContent=`${y}년 ${m+1}월`;const fut=a.filter(e=>(e.b||e.a)>=T).length;$('.cb p').innerHTML=z<T?`지난 일정 <b>${a.length}</b>개`:`남은 일정 <b>${fut}</b>개${a.length-fut?` · 지난 ${a.length-fut}개`:''}`;
  const[p,q]=$$('.cb .btn');p.disabled=y*12+m<=lo;q.disabled=y*12+m>=hi;$('span',p).textContent=`${(m+11)%12+1}월`;$('span',q).textContent=`${(m+1)%12+1}월`;
  const cells=[];for(let i=-s.getDay();i<z.getDate()+(6-z.getDay());i++){const d=new Date(y,m,i+1),o=d.getMonth()!==m,t=o?[]:a.filter(e=>on(e,d)),x=el('div',{className:'day'+(o?' out':d<T?' gone':'')+(+d===+T?' now':'')+(t.length?' has':'')},el('b',{textContent:o&&d.getDate()===1?`${d.getMonth()+1}월 1일`:d.getDate()}));
   if(t.length){x.append(el('span',{className:'n',textContent:t.length}),...t.slice(0,3).map(e=>el('a',{href:e.h,className:'c'+e.c},el('span',{},e.t,el('small',{textContent:nth(e,d)})))));if(t.length>3)x.append(el('small',{textContent:`+${t.length-3}개 더`}));x.onclick=v=>{if(v.target.closest('a'))return;list(t,`${m+1}월 ${d.getDate()}일(${W[d.getDay()]})`);$('.agenda').scrollIntoView({block:'nearest'})}}cells.push(x)}
  g.replaceChildren(...cells);list(a,y*12+m===mi(T)&&fut?`${m+1}월에 남은 일정`:`${m+1}월 일정`);
  const ly=a.length||z<T?[]:of(y-1,m);$('#calnone').hidden=a.length>0;if(!a.length){$('#calnone').textContent=ly.length?'아직 발표된 날짜가 없어요. 아래는 작년 이맘때 날짜예요.':'이 달에는 정리된 날짜가 없어요.';if(ly.length)list(ly,`${y-1}년 ${m+1}월에는`)}
  $$('.cb [data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===c));try{history.replaceState(null,'',`#${y}-${String(m+1).padStart(2,'0')}`)}catch{}};
 const[p,q]=$$('.cb .btn');const mv=k=>{const i=y*12+m+k;y=Math.floor(i/12);m=i%12;draw()};p.onclick=()=>mv(-1);q.onclick=()=>mv(1);$('.cb .more').onclick=()=>{y=T.getFullYear();m=T.getMonth();draw()};$$('.cb [data-v]').forEach(b=>b.onclick=()=>{c=b.dataset.v;draw()});draw()}
// opened from a folder instead of a server: a link to a folder has to name its index.html
if(location.protocol==='file:'){addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a&&a.protocol==='file:'&&a.pathname.endsWith('/'))a.pathname+='index.html'},true);$$('form[action$="/"]').forEach(f=>f.setAttribute('action',f.getAttribute('action')+'index.html'))}
// build_site.py --check opens pages with #check: which elements stick out of the screen?
if(location.hash==='#check'||window.name==='check')document.fonts.ready.then(()=>{const w=document.documentElement.clientWidth,bad=[];
 for(const e of $$('body *')){if(e.closest('.deco,.wrap,.opts,.line,.strip,.tick,.path,nav,.skip,.sr,svg,[hidden]')||getComputedStyle(e).position==='absolute'&&!e.textContent)continue;const r=e.getBoundingClientRect(),c=getComputedStyle(e);
  if(r.width&&(r.right>w+1||r.left<-1))bad.push(`${e.tagName.toLowerCase()}.${e.className} ${Math.round(r.right-w)}px: ${e.textContent.trim().slice(0,40)}`);
  else if(!e.children.length&&e.scrollWidth>e.clientWidth+2&&e.clientWidth&&c.overflowX==='visible'&&c.display!=='inline')bad.push(`inside ${e.tagName.toLowerCase()}.${e.className} +${e.scrollWidth-e.clientWidth}px: ${e.textContent.trim().slice(0,40)}`)}
 document.documentElement.dataset.bad=JSON.stringify(bad.slice(0,12))});
}
