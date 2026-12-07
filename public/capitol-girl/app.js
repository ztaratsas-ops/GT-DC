'use strict';
{
const VERSION='2.1.0';
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const fromKey=k=>{const p=k.split('-').map(Number);return new Date(p[0],p[1]-1,p[2]);};
const today=()=>key(new Date());
const addDays=(k,n)=>{const d=fromKey(k);d.setDate(d.getDate()+n);return key(d);};
const diff=(a,b)=>Math.round((fromKey(b)-fromKey(a))/864e5);
const money=n=>'$'+Number(n||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const money0=n=>'$'+Math.round(Number(n||0)).toLocaleString('en-US');
const pc=x=>Math.round(Math.max(0,Math.min(1,x))*100)+'%';
const uid=()=>Math.random().toString(36).slice(2,9);
const fmt=k=>fromKey(k).toLocaleDateString('en-US',{month:'short',day:'numeric'});
const weekStart=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+6)%7));return key(x);};
const dayOfYear=()=>{const d=new Date();return Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);};
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const num=v=>parseFloat(String(v||'').replace(/[$,\s]/g,''));

const AREAS=[['appearance','Appearance'],['health','Health and fitness'],['career','Career'],['finances','Finances'],['relationships','Relationships'],['mindset','Mindset'],['lifestyle','Lifestyle']];
const AREA_NAME=Object.fromEntries(AREAS);
const QUARTERS=[
{q:1,months:'Jan to Mar',theme:'Reset and establish routines'},
{q:2,months:'Apr to Jun',theme:'Appearance and lifestyle upgrades'},
{q:3,months:'Jul to Sep',theme:'Career, money and experiences'},
{q:4,months:'Oct to Dec',theme:'Refinement and becoming her'}];
function quarter(){const d=new Date(),y=d.getFullYear();if(y<2027)return{q:0,short:'Pre-season',label:'Pre-season. Start the reset now.'};if(y>2027)return{q:5,short:'2028',label:'Capitol Girl season is done. Time for 2028.'};const Q=QUARTERS[Math.floor(d.getMonth()/3)];return Object.assign({short:'Q'+Q.q,label:'Q'+Q.q+': '+Q.theme},Q);}
function yearFrac(){const t=today();if(t<'2027-01-01')return 0;if(t>'2027-12-31')return 1;return (diff('2027-01-01',t)+1)/365;}

const GRID_DEF=[
['Phone',['Charges outside the bedroom','No phone at the table','Phone down mid-conversation','Time limits on the apps that eat your night','Grayscale after 9pm','A book in my bag','Clean out saved videos','Try a phone-free weekend']],
['Sleep',['Same bedtime','Read instead of scroll','Bedding every 2 weeks','Pajamas I feel good in','Alarm across the room','Up early','No videos after 10','Room tidy every Sunday']],
['Body',['Morning stretch','Long walk','Workouts 2 to 3 times a week','8k steps most days','Walk after dinner','Water before coffee','Daylight before 10','Try one class']],
['Skin and hair',['AM and PM face wash','Signature products only','Use it up first','Lotion every day','Dry brush on shower days','Heat protectant on hair','Wash and dry all the way','Nails painted']],
['CENTER'],
['Money',['Track every purchase','Monthly budget check','Log loan balances','Save $20 a week','30 day wishlist','No-spend weekend','Sell 10 things','Coffee made at home']],
['People',['Check in on close friends','A date rhythm','A friend date every month','Remember birthdays','12 real letters','Call a grandparent','Host one dinner','Gift list all year']],
['City life',['One new place a month','Free museums','Trivia night','Try a book club','Find a community','Join a professional group','Take myself out','Read the weekly events lists']],
['Career',['Log a win every week','Events that run smooth','Leave work at work','One coffee chat a month','Build writing samples','Learn your field cold','Know who does the work you want','Plan the next move']]];
const grid=()=>S.grid&&S.grid.length===9?S.grid:GRID_DEF;
const partner=()=>(S.partner&&S.partner.name)||'';

const QBANK=['What did you avoid today, and what did avoiding it cost you?','If 2031 you watched today, what would she say?','Where did your phone win today? Name the exact moment.','Who did you actually talk to today, not text?','What did you buy or want today? Need, want, or makes you happy?','What would make tomorrow a 7 instead of a 5?','What boundary did you hold or drop at work today?','What are you pretending not to know right now?','What did you do today just for you?','When did you feel most like Capitol Girl today?','What is the smallest thing you can do tonight that tomorrow-you will thank you for?','What story are you telling yourself about making friends here? Is it true?','What drained you today, and was it worth it?','If a friend had your exact week, what would you tell her?','What is one thing in your space you are keeping out of guilt?','What did you eat today because you were bored, not hungry?','What are you proud of that nobody saw?','What is the next real step toward the career you want, and when will you take it?','Where are you waiting for permission you do not need?','What would you do this weekend if you were not scared of doing it alone?','Who in your life needs to hear from you this week? What do you need from them?','What did you say yes to that you meant no?','What did the rut want from you today, and did you give it?','What did you learn today that you want to remember in five years?','What are you comparing yourself to right now, and is it even real?','Which friend have you been meaning to call? Why haven\'t you?','If money was not scary, what would you look at first?','Which goal have you quietly given up on? Say it out loud.'];

const FLOWS={
weekly:{title:'Sunday reset',sub:'Plan the week, own the last one',horizon:'week',qs:()=>['Done list: what did you actually get done this week?','Where did your phone win this week? Be specific.','How many times did you leave your room for something that was not work or errands?','Money: anything you spent that you did not plan?','This week: your one outing, your date, and the friend you are reaching out to.','What are you avoiding right now?']},
monthly:{title:'Monthly reflection',sub:'Re-score the audit, go deeper',horizon:'month',audit:true,qs:()=>['What changed this month that you are proud of?','What kept repeating that needs to stop?','Loans and budget: what did the numbers tell you?','Who did you get closer to this month? Who drifted?','Next month\'s one focus. Just one.']},
quarterly:{title:'Quarterly era review',sub:'Shift quarters, check the long plan',horizon:'quarter',qs:()=>{const q=quarter();return['This quarter\'s theme was "'+(q.theme||'the reset')+'". Did you live it? Prove it.','Look at your milestones for this quarter. What got done and what did not?','Still where you want to live? Anything shifting in your relationship plans or remote options?','Career: what did you build toward your next move this quarter?','Grad school: any new information on ROI or someone paying?','What does next quarter\'s Capitol Girl do differently?'];}},
longview:{title:'The long view',sub:'2 to 5 years out',horizon:'year',qs:()=>['It is December 2031. Describe a normal Tuesday. Where, what job, who is around?','What has to be true by the end of 2028 for that Tuesday to happen?','What are you most afraid will go wrong? What would you do if it did?','What would you regret not trying in your twenties?']}};

const OUT=[['friend','Friend date'],['solo','Took myself out'],['new','New place'],['event','Event or group'],['church','Church']];

const DEF={
v:3,started:'',
era:{name:'Capitol Girl',motto:'Out of the room. Phone down. Built to last.'},
audit:{appearance:5,health:5,career:5,finances:5,relationships:5,mindset:5,lifestyle:5},
auditHist:[],
nonneg:[{id:'am',t:'AM face wash and skincare, music on'},{id:'move',t:'Stretch or a long walk, 10 min minimum'},{id:'water',t:'Water before coffee'},{id:'coffee',t:'Coffee made at home'},{id:'body',t:'Lotion, dry brush on shower days'},{id:'pm',t:'PM face wash and skincare'},{id:'phone',t:'Phone out of bed an hour before sleep'},{id:'read',t:'Read or a puzzle before bed'}],
days:{},goals:[],wins:[],side:[],
lists:{start:[],stop:[],learn:[],experience:[],v_style:[],v_body:[],v_career:[],v_people:[],v_home:[],dc:[]},
reset:[],loans:[],loanAsOf:'',loanLog:[],funds:[],
budget:{takeHome:'',rent:'',plan:''},
wish:[],skipped:0,people:[],
brock:{visits:[],weeks:{}},
outings:[],journal:[],
settings:{notif:'',lastBackup:''},
profile:'',road:[],events:[],grid:[],
partner:{name:'',milestoneLabel:'',milestoneDate:'',rhythmUntil:''},
tomb:{}};
// Personal plan data is not in this public file. It lives in Zoe's private Google Sheet and arrives through sync.

const rules=()=>`Be my coach for my 2027 "${S.era.name}" plan. Style: tough coach. Direct, honest, short sentences. Hold me to what I said I wanted. Call out avoidance, excuses and vague answers, and push for specifics with dates. Be clearly on my side, never mean or shaming. Casual and real, no corporate phrasing, no emojis, never use em dashes. Keep it under about 200 words unless I ask for more. Concrete next steps beat pep talk. Think in three horizons: today, this year, and the next 2 to 5 years. If I describe something heavier than a rut, drop the tough act and point me to a real person or 988.`+(S.profile?'\n\n'+S.profile:'');

const LK='cg2-state';
let S=structuredClone(DEF),tab='today',gseg='map',lseg='money',editHabits=false,lastFlow=null;
function normalize(d){const o=Object.assign(structuredClone(DEF),d||{});o.settings=Object.assign({},DEF.settings,o.settings||{});o.lists=Object.assign({},DEF.lists,o.lists||{});o.partner=Object.assign({},DEF.partner,o.partner||{});o.brock=Object.assign({visits:[],weeks:{}},o.brock||{});o.tomb=o.tomb||{};o.budget=Object.assign({},DEF.budget,o.budget||{});return o;}
function load(){try{const s=localStorage.getItem(LK);if(s)S=normalize(JSON.parse(s));}catch(e){}if(!S.started)S.started=today();}
let saveT=null;
function persist(){try{localStorage.setItem(LK,JSON.stringify(S));}catch(e){toast('Could not save. Is storage full?');}clearTimeout(saveT);saveT=setTimeout(writeDigest,800);}
function save(){persist();markDirty();}
const tombstone=id=>{S.tomb[id]=Date.now();};
try{const h=location.hash.slice(1);if(['today','goals','life','coach'].includes(h))tab=h;}catch(e){}

/* ---------- derived numbers ---------- */
const day=k=>{const r=S.days[k]||(S.days[k]={d:[],x:[]});if(!r.x)r.x=[];if(!r.d)r.d=[];return r;};
const peek=k=>S.days[k]||{d:[],x:[]};
function habitRate(ids,n=30){const live=ids.filter(id=>S.nonneg.some(h=>h.id===id));if(!live.length)return 0;let hit=0,tot=0;const t=today();for(let i=0;i<n;i++){const k=addDays(t,-i);if(k<S.started)break;tot+=live.length;const r=S.days[k];if(r)hit+=live.filter(id=>(r.d||[]).includes(id)).length;}return tot?hit/tot:0;}
function habitFrac(k){const r=S.days[k];if(!r||!S.nonneg.length)return 0;return (r.d||[]).filter(id=>S.nonneg.some(h=>h.id===id)).length/S.nonneg.length;}
function streak(){let s=0,k=today();if(habitFrac(k)<.75)k=addDays(k,-1);while(k>=S.started&&habitFrac(k)>=.75){s++;k=addDays(k,-1);}return s;}
const cad=t=>t===1?14:35;
function friendsDue(){const tk=today();return S.people.map(p=>({p,over:p.last?diff(p.last,tk)-cad(p.t):999})).filter(x=>x.over>=0).sort((a,b)=>b.over-a.over||a.p.t-b.p.t);}
function isSerious(wk){const n=Math.floor(diff('2027-01-04',wk)/7);return ((n%2)+2)%2===0;}
const target=()=>S.loans.length?S.loans.reduce((a,b)=>a.bal<=b.bal?a:b):null;
const pmt=(P,rate,n)=>{const r=rate/1200;return P*r/(1-Math.pow(1+r,-n));};
const nper=(P,rate,pay)=>{const r=rate/1200;if(pay<=P*r)return Infinity;return Math.ceil(-Math.log(1-P*r/pay)/Math.log(1+r));};
const monthsOut=n=>{const d=new Date();d.setMonth(d.getMonth()+n);return MONTHS[d.getMonth()]+' '+d.getFullYear();};

const METRIC={
outings:()=>{const c=S.outings.length;return{p:c/36,l:`${c} of 36 outings logged (3 a month)`};},
phone:()=>{const r=habitRate(['phone','read']);return{p:r,l:`${pc(r)} of phone and reading habits hit, last 30 days`};},
loan:()=>{const l=S.loans.find(x=>x.id==='pf26')||target();if(!l)return{p:0,l:'No loans added'};const p=l.start?(l.start-l.bal)/l.start:0;return{p,l:`${money0(l.bal)} left of ${money0(l.start)}`};},
safety:()=>{const f=S.funds.find(x=>x.id==='em');const p=f&&f.goal?f.saved/f.goal:0;return{p,l:`${money0(f?f.saved:0)} of ${money0(f?f.goal:0)} emergency fund`};},
move:()=>{const r=habitRate(['move','water']);return{p:r,l:`${pc(r)} of movement habits hit, last 30 days`};},
glow:()=>{const r=habitRate(['am','pm','body']);return{p:r,l:`${pc(r)} of skin and body habits hit, last 30 days`};},
wins:()=>{const c=S.wins.length;return{p:c/48,l:`${c} wins logged. Aim for one a week.`};},
brock:()=>{const c=S.brock.visits.filter(v=>v.done).length;return{p:c/3,l:`${c} of 3 visits before August`};},
friends:()=>{const n=S.people.length;const ok=n-friendsDue().length;return{p:n?ok/n:0,l:`${ok} of ${n} friends caught up`};},
home:()=>{const d=S.reset.filter(x=>x.done).length;return{p:S.reset.length?d/S.reset.length:0,l:`${d} of ${S.reset.length} reset items done`};}};
function gstat(g){const m=(METRIC[g.metric]||(()=>({p:0,l:''})))();const ms=g.ms.filter(x=>x.done).length/4;const p=Math.min(1,Math.max(0,m.p))*.5+ms*.5;const yf=yearFrac();const pre=today()<'2027-01-01';const ok=pre?null:p>=yf-.12;return{p,m,ms,ok,pre};}
function overall(){const st=S.goals.map(gstat);return{p:st.reduce((s,x)=>s+x.p,0)/Math.max(1,st.length),on:st.filter(x=>x.ok).length,pre:st[0]?st[0].pre:true};}

/* ---------- the docket: automatic tasks ---------- */
function tasksFor(k){const d=fromKey(k),dow=d.getDay(),dm=d.getDate(),m=d.getMonth(),wk=weekStart(d),isToday=k===today(),out=[];
const mmdd=k.slice(5);
if(dow===0){out.push({k:'sunreset',t:'Sunday reset check-in',sub:'Plan the week, own the last one',tag:'Coach',act:'flow',id:'weekly'});out.push({k:'tidy',t:'Tidy room and laundry'});
if(Math.floor(diff('2027-01-03',k)/7)%2===0)out.push({k:'bedding',t:'Fresh bedding',sub:'Every other Sunday'});out.push({k:'nails',t:'Nails'});}
if(dm===1){out.push({k:'loanday',t:'Log loan balances and check the budget',tag:'Money',act:'life',id:'money'});out.push({k:'monthly',t:'Monthly reflection and audit re-score',tag:'Coach',act:'flow',id:'monthly'});out.push({k:'backup',t:'Back up your app data',sub:'One tap in Coach, Settings',act:'backup'});}
if(m%3===0&&dm<=3&&k>='2027-01-01')out.push({k:'quarterly',t:'Quarterly era review',tag:'Coach',act:'flow',id:'quarterly',red:1});
if(m%3===2&&dm>=24&&k<'2028-01-01'){const q=Math.floor(m/3)+1;const left=S.goals.filter(g=>!g.ms[q-1].done).length;if(left)out.push({k:'msq',t:`Q${q} milestones: ${left} still open`,sub:'Finish strong or decide to move them',tag:'Goals',act:'goals',id:'map',red:1});}
if((dow===6&&dm<=7)||(dow===0&&dm>=2&&dm<=8))out.push({k:'nospend',t:'No-spend weekend',tag:'Money'});
if(partner()&&[4,5,6,0].includes(dow)&&(!S.brock.weeks[wk]||(isToday&&(peek(k).x||[]).includes('brock')))){out.push({k:'brock',t:`${partner()}: ${isSerious(wk)?'serious':'casual'} date this week`,sub:isSerious(wk)?'Planned, on the calendar, show up like it matters':'Low key: watch something or call while you cook',tag:'Date',special:'brock'});}
S.people.forEach(p=>{if(!p.bday)return;if(p.bday===mmdd)out.push({k:'bday:'+p.id,t:`${p.n}'s birthday today`,tag:'People',red:1});else if(addDays(k,3).slice(5)===p.bday)out.push({k:'bday3:'+p.id,t:`${p.n}'s birthday in 3 days`,sub:'Card, text, or gift',tag:'People'});});
S.wish.forEach(w=>{const unlock=addDays(w.added,30);if(unlock===k||(isToday&&unlock<k))out.push({k:'wish:'+w.id,t:`Decide on ${w.n}`,sub:'30 days are up. Still want it?',tag:'Money',act:'life',id:'money'});});
if(k<'2027-01-01'){const r=S.reset.find(x=>!x.done);if(r)out.push({k:'pre',t:'Pre-season: knock out one reset item',sub:`Next up: ${r.t}`,tag:'Home',act:'life',id:'home'});}
if(isToday){const dk=(peek(k).x||[]).find(x=>x.startsWith('friend:'));const dp=dk&&S.people.find(p=>'friend:'+p.id===dk);const f=dp?{p:dp}:friendsDue()[0];if(f)out.push({k:'friend:'+f.p.id,t:`Reach out to ${f.p.n}`,sub:dp?'Done today':f.p.last?`Last time: ${fmt(f.p.last)}`:'Not logged yet',tag:'People',special:'friend',pid:f.p.id});
if((dow===5||dow===6)&&!S.outings.some(o=>o.date>=wk))out.push({k:'out',t:'Get out of the room this weekend',sub:'Pick one from your ideas list',tag:'Life',act:'life',id:'people'});
const bi=out.findIndex(x=>x.k==='backup');if(bi>=0&&S.settings.lastBackup&&diff(S.settings.lastBackup,k)<5&&!peek(k).x.includes('backup'))out.splice(bi,1);}
return out;}

function toggleTask(t){const k=today(),r=day(k),i=r.x.indexOf(t.k);if(i<0){r.x.push(t.k);if(t.special==='brock')S.brock.weeks[weekStart(new Date())]=true;if(t.special==='friend'){const p=S.people.find(x=>x.id===t.pid);if(p)p.last=k;}}else{r.x.splice(i,1);if(t.special==='brock')S.brock.weeks[weekStart(new Date())]=false;}save();render();}

/* ---------- background digest for reminders ---------- */
async function writeDigest(){if(!('caches' in window))return;try{const t=today(),dates={};for(let i=0;i<7;i++){const k=addDays(t,i);dates[k]=tasksFor(k).map(x=>x.t);}
const c=await caches.open('cg-data');await c.put('./cg-digest',new Response(JSON.stringify({dates,habits:S.nonneg.length,era:S.era.name}),{headers:{'content-type':'application/json'}}));}catch(e){}}

/* ---------- render ---------- */
function ring(p,size=64){const r=27,c=2*Math.PI*r;return `<div class="ring"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--chip)" stroke-width="7"/><circle cx="32" cy="32" r="${r}" fill="none" stroke="var(--red)" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.min(1,p))}"/></svg><b>${Math.round(p*100)}</b></div>`;}

function vTop(){const q=quarter();const d=new Date().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
let h=`<div class="trow"><div><h1>${esc(S.era.name)}</h1><p class="sub">${esc(d)}</p></div><span class="qb">${esc(q.short)}</span></div><p class="sub">${esc(q.label)}</p>`;
if(tab==='goals'){const o=overall();return h+`<div class="sotu"><p class="big">${Math.round(o.p*100)}%</p><p>State of the union: average progress across your ${S.goals.length} goals. ${o.pre?'The clock starts January 1.':`${o.on} of ${S.goals.length} on track for this point in the year.`}</p></div>`;}
if(tab!=='today')return h;
const tk=today(),hab=S.nonneg.length,ts=tasksFor(tk),r=peek(tk);const done=(r.d||[]).filter(id=>S.nonneg.some(x=>x.id===id)).length+ts.filter(t=>(r.x||[]).includes(t.k)).length;
const n=hab||1,M='JFMAMJJASOND';let c='';
for(let m=0;m<12;m++){c+=`<span class="ml">${M[m]}</span>`;const dim=new Date(2027,m+1,0).getDate();
for(let x=1;x<=31;x++){if(x>dim){c+='<i class="x"></i>';continue;}const k='2027-'+pad(m+1)+'-'+pad(x);const f=habitFrac(k);const lv=f===0?0:f<.4?1:f<.7?2:f<1?3:4;c+=`<i class="l${lv}${k===tk?' now':''}${k>tk?' f':''}"></i>`;}}
const perfect=Object.keys(S.days).filter(k=>k.startsWith('2027')&&habitFrac(k)>=1).length;
const line=tk<'2027-01-01'?`Session opens January 1. ${diff(tk,'2027-01-01')} days of pre-season.`:`${perfect} perfect ${perfect===1?'day':'days'} in 2027.`;
return h+`<div class="stats"><div><b>${done}/${hab+ts.length}</b><span>on today's docket</span></div><div><b>${streak()}</b><span>day streak</span></div><div><b>${S.wins.length}</b><span>wins logged</span></div></div><div class="yg" role="img" aria-label="2027 calendar of daily non-negotiables">${c}</div><p class="yl"><span>${line}</span><span class="key"><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i> all done</span></p>`;}

function vToday(){const tk=today(),r=peek(tk),ts=tasksFor(tk);
let h=`<section class="blk"><div class="hd"><h2>The docket</h2><span class="ct">${fmt(tk)}</span></div><h3>Non-negotiables</h3><div class="checks">`;
S.nonneg.forEach(x=>{const on=(r.d||[]).includes(x.id);h+=`<button class="chk${on?' on':''}" data-a="nn" data-id="${esc(x.id)}" aria-pressed="${on}"><span class="box"></span><span class="tx">${esc(x.t)}</span></button>`;});
h+=`</div>`;
if(ts.length){h+=`<h3>Also on the docket</h3><div class="checks">`;ts.forEach((t,i)=>{const on=(r.x||[]).includes(t.k);h+=`<button class="chk${on?' on':''}" data-a="task" data-i="${i}" aria-pressed="${on}"><span class="box"></span><span class="tx">${esc(t.t)}${t.sub?`<small>${esc(t.sub)}</small>`:''}</span>${t.tag?`<span class="tag${t.red?' red':''}">${esc(t.tag)}</span>`:''}</button>`;if(t.act&&!on)h+=`<button class="link" data-a="go" data-i="${i}" style="padding:0 0 6px 46px;text-align:left">Open ${esc(t.act==='flow'?'the check-in':t.act==='backup'?'backup':t.act==='goals'?'goals':t.id)}</button>`;});h+=`</div>`;}
h+=`</section>`;
h+=`<section class="blk rut"><div><h2>Rotting?</h2><p>Scrolling, in bed, skipping errands. Tap before it eats the night.</p></div><button class="btn red" data-a="rut">Get me out</button></section>`;
const tw=S.wins.filter(w=>w.date===tk);
h+=`<section class="blk"><div class="hd"><h2>Done list</h2><span class="ct">${S.wins.length} this year</span></div><p class="mute small">Wins, big or small. Work wins build your bonus case.</p><form class="add" id="winadd"><input id="winin" placeholder="What did you get done?" autocomplete="off"><select id="winarea" style="max-width:6.5em;padding-inline:8px"><option value="career">Work</option><option value="life">Life</option></select><button class="btn sm">Log</button></form>${tw.map(w=>`<div class="fr"><span>${esc(w.t)}<small>${w.area==='career'?'Work win':'Life win'}</small></span><button class="rm" data-a="winrm" data-id="${w.id}" aria-label="Remove">×</button></div>`).join('')}</section>`;
const qi=QBANK[dayOfYear()%QBANK.length];const a=S.journal.find(e=>e.type==='daily'&&e.date===tk);
h+=`<section class="blk"><h2>Today's question</h2><p class="qq">${esc(qi)}</p>${a?`<p class="ans">${esc(a.qa[0][1])}</p><p class="note">Saved to the record.</p>`:`<textarea id="dq" rows="3" placeholder="Be honest. Nobody else reads this."></textarea><div class="row"><button class="btn" data-a="savedq">Save to the record</button></div>`}</section>`;
let up='';for(let i=1;i<=7;i++){const k=addDays(tk,i);const t=tasksFor(k).filter(x=>!x.k.startsWith('brock'));if(t.length)up+=`<div class="fr"><span><b>${fromKey(k).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})}</b><small>${t.map(x=>esc(x.t)).join(', ')}</small></span></div>`;}
h+=`<section class="blk"><h2>Coming up this week</h2><p class="mute small">The docket fills itself. This is what's queued.</p>${up||'<p class="mute">A quiet week. Use it.</p>'}</section>`;
return h;}

function listEd(k,title){const a=S.lists[k]||[];return `<div class="le"><h3>${esc(title)}</h3><ul>${a.map((t,i)=>`<li><span>${esc(t)}</span><button class="rm" data-a="lrm" data-k="${k}" data-i="${i}" aria-label="Remove">×</button></li>`).join('')}</ul><form class="add" data-k="${k}"><input id="add-${k}" placeholder="Add one" autocomplete="off"><button class="btn sm">Add</button></form></div>`;}
const segBar=(cur,items,act)=>`<nav class="seg">${items.map(([k,l])=>`<button data-a="${act}" data-id="${k}" aria-pressed="${cur===k}">${l}</button>`).join('')}</nav>`;

function vGoals(){let h=segBar(gseg,[['map','Goal map'],['score','Scoreboard'],['time','Timeline'],['vision','Vision'],['side','Side quests']],'gseg');
const cq=quarter().q;
if(gseg==='map'){if(!S.goals.length)h+=emptyPlan();S.goals.forEach((g,gi)=>{const st=gstat(g);const hr=g.habits.length?habitRate(g.habits,7):null;
h+=`<section class="blk goal">${ring(st.p)}<div><h2>${esc(g.title)}</h2><div class="meta">${g.areas.map(a=>`<span class="tag">${esc(AREA_NAME[a])}</span>`).join('')}<span class="pace ${st.ok===null?'':st.ok?'ok':'bad'}">${st.ok===null?'Pre-season':st.ok?'On track':'Behind pace'}</span></div><p class="why">${esc(g.why)}</p><p class="small"><b>${esc(st.m.l)}</b>${hr!==null?`. This week: ${pc(hr)}.`:''}</p><div class="pips">${g.ms.map((m,i)=>`<button class="pip${m.done?' on':''}${cq===i+1?' now':''}" data-a="ms" data-g="${gi}" data-i="${i}" aria-pressed="${m.done}"><b>Q${i+1}${m.done?', done':''}</b>${esc(m.t)}</button>`).join('')}</div></div></section>`;});
h+=`<p class="note">Each ring is half milestones you tick, half a number the app tracks for you. Pace compares it to how far into 2027 you are.</p>`;}
if(gseg==='score'){const sorted=AREAS.map(([k])=>k).sort((a,b)=>S.audit[a]-S.audit[b]),focus=sorted.slice(0,3),first=S.auditHist[0];
h+=`<section class="blk"><div class="hd"><h2>Life scoreboard</h2><button class="btn sm" data-a="flow" data-id="monthly">Re-score</button></div><p class="mute small">Red marks your three focus areas. Each area shows the goals that move it.</p>`;
AREAS.forEach(([k,l])=>{const v=S.audit[k],d=first?v-first.s[k]:0;const gs=S.goals.filter(g=>g.areas.includes(k));const gp=gs.length?gs.reduce((s,g)=>s+gstat(g).p,0)/gs.length:0;const hist=S.auditHist.slice(-8).map(x=>x.s[k]);
h+=`<div class="sc${focus.includes(k)?' focus':''}"><div class="sct"><b>${l}</b><span class="num"><b>${v}</b>/10${d?` <span class="${d>0?'pace ok':'pace bad'}">${d>0?'+':''}${d}</span>`:''}</span></div><div class="dots">${Array.from({length:10},(_,i)=>`<i class="${i<v?'f':''}"></i>`).join('')}</div>${hist.length>1?`<div class="spark" aria-label="Score history">${hist.map(x=>`<i style="height:${x*10}%"></i>`).join('')}</div>`:''}<p class="small mute">${gs.length?`Moved by: ${gs.map(g=>esc(g.title)).join(', ')}. Goals ${pc(gp)} done.`:'No goal feeds this yet.'}</p></div>`;});
h+=`</section>`;}
if(gseg==='time'){const cm=new Date().getFullYear()===2027?new Date().getMonth():(today()<'2027-01-01'?-1:12);
h+=`<section class="blk"><h2>The 2027 session</h2><p class="mute small">Red dots are your quarterly milestones. They land at the end of each quarter.</p>`;
for(let m=0;m<12;m++){if(m%3===0){const Q=QUARTERS[m/3];h+=`<p class="qband">Q${Q.q}: ${esc(Q.theme)} <span>${Q.months}</span></p>`;}
const items=[];(S.events||[]).filter(f=>f.m===m).forEach(f=>items.push(`<li>${esc(f.t)}</li>`));
S.brock.visits.forEach((v,i)=>{if(v.date&&v.date.startsWith('2027-'+pad(m+1)))items.push(`<li class="${v.done?'done':''}">${fmt(v.date)}: ${esc(partner()||'Partner')} visit ${i+1}</li>`);});
S.people.forEach(p=>{if(p.bday&&+p.bday.slice(0,2)===m+1)items.push(`<li>${esc(p.n)}'s birthday, ${MONTHS[m].slice(0,3)} ${+p.bday.slice(3)}</li>`);});
if(m%3===2){const q=m/3|0;S.goals.forEach(g=>{const x=g.ms[q];items.push(`<li class="ms${x.done?' done':''}">${esc(x.t)}</li>`);});}
h+=`<div class="tm${m===cm?' now':''}"><span class="m">${MONTHS[m].slice(0,3)}</span><ul>${items.join('')||'<li class="mute">Room to breathe</li>'}</ul></div>`;}
const yr=Math.max(new Date().getFullYear(),2027);
h+=`</section><section class="blk"><div class="hd"><h2>Beyond 2027</h2><button class="btn sm" data-a="flow" data-id="longview">Long view</button></div><p class="mute small">A draft, not a contract. Revisit it every quarter.</p><ol class="tl">${(S.road.length?S.road:[{y:String(yr),t:'Write your long view',d:'Do the Long view check-in and turn it into a 2 to 5 year plan.'}]).map(r=>`<li class="${r.y.startsWith(String(yr))?'now':''}"><span class="y">${r.y}</span><div><b>${esc(r.t)}</b>${esc(r.d)}</div></li>`).join('')}</ol></section>`;}
if(gseg==='vision'){h+=`<section class="blk"><h2>Vision board</h2><p class="mute small">Only things you actually want. Be specific.</p><div class="two">${listEd('v_style','Style and beauty')}${listEd('v_body','Body and wellness')}${listEd('v_career','Career and income')}${listEd('v_people','Relationships and social life')}${listEd('v_home','Home and lifestyle')}</div></section>`;
h+=`<section class="blk"><h2>One goal, 64 habits</h2><p class="mute small">The center is the goal. Each square is something it depends on. Tap one for its 8 habits.</p><div class="grid9">${grid().map((g,i)=>g[0]==='CENTER'?`<button class="c" data-a="grid" data-i="${i}">${esc(S.era.name)}</button>`:`<button data-a="grid" data-i="${i}">${esc(g[0])}</button>`).join('')}</div></section>`;}
if(gseg==='side'){const done=S.side.filter(g=>g.n?g.k>=g.n:g.done).length;h+=`<section class="blk"><div class="hd"><h2>Side quests</h2><span class="ct">${done} of ${S.side.length}</span></div><p class="mute small">The tiny goals that don't need a whole ring.</p>`;
['Mind','Body','Money','People','Life'].forEach(c=>{const list=S.side.filter(g=>g.c===c);if(!list.length)return;h+=`<h3>${c}</h3>`;list.forEach(g=>{h+=g.n?`<div class="gl"><span>${esc(g.t)}</span><span class="cnt"><button data-a="gm" data-id="${g.id}" aria-label="Minus one">−</button><b>${g.k}/${g.n}</b><button data-a="gp" data-id="${g.id}" aria-label="Plus one">+</button></span></div>`:`<div class="gl"><button class="chk${g.done?' on':''}" data-a="side" data-id="${g.id}"><span class="box"></span><span class="tx">${esc(g.t)}</span></button></div>`;});});
h+=`</section>`;}
return h;}

function vLife(){let h=segBar(lseg,[['money','Money'],['people','People'],['home','Home and standards']],'lseg');
if(lseg==='money'&&!S.loans.length)h+=emptyPlan();
if(lseg==='money'&&S.loans.length){const L=S.loans,t=target(),total=L.reduce((s,l)=>s+l.bal,0),daily=L.reduce((s,l)=>s+l.bal*l.rate/36500,0);
const need=pmt(t.bal,t.rate,12),plan=num(S.budget.plan)||0,mo=plan?nper(t.bal,t.rate,plan):0,hi=L.every(l=>l.rate<=t.rate);const tp=t.start?Math.max(0,Math.min(1,(t.start-t.bal)/t.start)):0;
const rest=L.filter(l=>l.id!==t.id);const aval=rest.slice().sort((a,b)=>b.rate-a.rate)[0],snow=rest.slice().sort((a,b)=>a.bal-b.bal)[0];
h+=`<section class="blk"><h2>School loans</h2><p class="big">${money0(total)}</p><p class="mute">Interest costs you about <strong>${money(daily)}</strong> a day, about <strong>${money0(daily*30.4)}</strong> a month. Balances as of ${fmt(S.loanAsOf)}.</p></section>`;
h+=`<section class="blk target"><h2>Kill this one first</h2><p class="big">${esc(t.n)}</p><p class="mute">${money(t.bal)} at ${t.rate}%. It's your smallest balance${hi?' and your highest rate':''}.</p><div class="bar"><i style="width:${tp*100}%"></i></div><p>${pc(tp)} paid down. About <strong class="num">${money0(need)} a month</strong> clears it in 12 months.</p><div class="fields"><label>Your monthly payment toward it<input id="plan" data-f="plan" inputmode="decimal" value="${esc(S.budget.plan)}" placeholder="$"></label></div>${plan?`<p>${mo===Infinity?'That doesn\'t cover the interest. Go higher.':`At ${money0(plan)} a month it's gone in <strong>${mo} ${mo===1?'month':'months'}</strong>, around <strong>${monthsOut(mo)}</strong>.`}</p>`:''}${aval&&snow?`<p class="mute small">After this one: the avalanche method says ${esc(aval.n)} next (highest rate, saves the most interest). The snowball method says ${esc(snow.n)} (smallest, fastest win).</p>`:''}</section>`;
h+=`<section class="blk"><h2>Update balances</h2><p class="mute small">On the 1st the docket reminds you. Log into your servicer, type the balances, hit Log.</p>`;
L.forEach(l=>{const p=l.start?Math.max(0,(l.start-l.bal)/l.start):0;h+=`<div class="ln"><div class="lt"><b>${esc(l.n)}</b><span class="num">${money(l.bal)}</span></div><p class="mute small">${l.rate}% interest, ${money(l.bal*l.rate/36500)} a day. ${pc(p)} paid down.</p><div class="add"><input id="lb-${l.id}" inputmode="decimal" placeholder="New balance"><button class="btn sm" data-a="loanlog" data-id="${l.id}">Log</button></div></div>`;});
h+=`</section><section class="blk"><h2>Savings</h2>`;
S.funds.forEach(f=>{const p=f.goal?Math.min(1,f.saved/f.goal):0;h+=`<div class="ln"><div class="lt"><b>${esc(f.n)}</b><span class="num">${money0(f.saved)}${f.goal?' of '+money0(f.goal):''}</span></div><div class="bar blue"><i style="width:${p*100}%"></i></div><div class="fields"><label>Goal<input id="fg-${f.id}" data-f="fgoal" data-id="${f.id}" inputmode="decimal" value="${f.goal||''}" placeholder="Set a goal"></label><label>Add money<span class="add" style="margin:0"><input id="fa-${f.id}" inputmode="decimal" placeholder="$"><button class="btn sm" data-a="fundadd" data-id="${f.id}">Add</button></span></label></div></div>`;});
h+=`<p class="note">Coach note: emergency fund to $1,000 first. After that, every extra dollar goes to the loan.</p></section>`;
const th=num(S.budget.takeHome)||0,rent=num(S.budget.rent)||0;
h+=`<section class="blk"><h2>Monthly budget</h2><p class="mute small">Start with two numbers.</p><div class="fields"><label>Take-home pay<input id="th" data-f="takeHome" inputmode="decimal" value="${esc(S.budget.takeHome)}" placeholder="$ per month"></label><label>Rent<input id="rent" data-f="rent" inputmode="decimal" value="${esc(S.budget.rent)}" placeholder="$ per month"></label></div>${th?`<div class="wk"><div><b>After rent</b><p class="num">${money0(th-rent)}</p></div><div><b>Loan payment</b><p class="num">${plan?money0(plan):'Not set'}</p></div><div><b>Left for life</b><p class="num">${money0(th-rent-plan)}</p></div></div><p class="mute small">A common starting split of take-home pay: needs ${money0(th*.5)}, wants ${money0(th*.3)}, savings and extra loan payments ${money0(th*.2)}.${rent>th*.5?' Rent alone is over half, so wants get squeezed first.':''}</p>`:''}</section>`;
h+=`<section class="blk"><div class="hd"><h2>30 day wishlist</h2><span class="ct">${money0(S.skipped)} not spent</span></div><p class="mute small">It waits 30 days. The docket tells you when to decide.</p><form class="add" id="wadd"><input id="wn" placeholder="Item" autocomplete="off"><input id="wp" inputmode="decimal" placeholder="$" style="max-width:6em"><button class="btn sm">Add</button></form>`;
S.wish.forEach(w=>{const left=30-diff(w.added,today());h+=`<div class="fr"><span>${esc(w.n)}${w.p?' <span class="num">'+money0(w.p)+'</span>':''}<small>${left>0?left+' days to go':'Waited 30 days. Decide.'}</small></span><span class="row" style="margin:0">${left<=0?`<button class="btn sm" data-a="wbuy" data-id="${w.id}">Buy</button>`:''}<button class="btn sm" data-a="wskip" data-id="${w.id}">Skip</button></span></div>`;});
h+=`</section>`;}
if(lseg==='people'){const tk=today(),wk=weekStart(new Date()),ser=isSerious(wk),toProg=S.partner.milestoneDate?diff(tk,S.partner.milestoneDate):0,nv=S.brock.visits.filter(v=>v.date&&v.date>=tk&&!v.done).sort((a,b)=>a.date<b.date?-1:1)[0];
if(partner()){h+=`<section class="blk"><h2>${esc(partner())}</h2><div class="wk"><div><b>This week</b><p>${ser?'Serious date':'Casual date'}${S.brock.weeks[wk]?', done':''}</p></div><div><b>Next visit</b><p>${nv?`${fmt(nv.date)}, ${diff(tk,nv.date)} days`:'Not booked'}</p></div>${S.partner.milestoneDate?`<div><b>${esc(S.partner.milestoneLabel||'Countdown')}</b><p>${toProg>0?`About ${toProg} days`:'Here'}</p></div>`:''}</div><button class="chk${S.brock.weeks[wk]?' on':''}" data-a="bweek" style="margin-top:10px"><span class="box"></span><span class="tx">This week's date happened</span></button><h3>Visits</h3><p class="mute small">Aim for long weekends.</p>`;
S.brock.visits.forEach((v,i)=>{h+=`<div class="fr"><button class="chk${v.done?' on':''}" data-a="visit" data-i="${i}" style="border:0;background:none;padding:0;width:auto"><span class="box"></span><span class="tx">Visit ${i+1}</span></button><input type="date" id="vd${i}" data-f="vdate" data-i="${i}" value="${esc(v.date)}" style="max-width:11em"></div>`;});
h+=`</section>`;}const fd=friendsDue();
h+=`<section class="blk"><div class="hd"><h2>Keep in touch</h2><span class="ct">${fd.length} due</span></div><p class="mute small">Tier 1 every 2 weeks, tier 2 every 5. The docket hands you one a day. Add birthdays and they show up 3 days early.</p>`;
const rows=S.people.slice().sort((a,b)=>a.t-b.t||a.n.localeCompare(b.n));
[1,2].forEach(t=>{h+=`<h3>Tier ${t}</h3>`;rows.filter(p=>p.t===t).forEach(p=>{const over=p.last?diff(p.last,tk)-cad(t):1;h+=`<div class="fr"><span><b>${esc(p.n)}</b><small class="${over>=0?'due':''}">${p.last?'Last reached '+fmt(p.last)+(over>=0?', due':''):'Not logged yet, due'}${p.bday?`. Birthday ${MONTHS[+p.bday.slice(0,2)-1].slice(0,3)} ${+p.bday.slice(3)}`:''}</small></span><span class="row" style="margin:0"><button class="btn sm" data-a="reach" data-id="${p.id}">Reached</button><button class="btn sm" data-a="pedit" data-id="${p.id}">Edit</button></span></div>`;});});
h+=`<form class="add" id="fadd"><input id="fn" placeholder="Name" autocomplete="off"><select id="ft" style="max-width:7em"><option value="1">Tier 1</option><option value="2">Tier 2</option></select><button class="btn sm">Add</button></form></section>`;
const mo=S.outings.filter(o=>o.date.startsWith(tk.slice(0,7)));
h+=`<section class="blk"><h2>Out of the room</h2><p class="mute small">Monthly targets. Free counts.</p><div class="wk">${OUT.slice(0,3).map(([k,l])=>{const c=mo.filter(o=>o.type===k).length;return `<div><b>${l}</b><p>${c?c+' done':'Not yet'}</p></div>`;}).join('')}</div><form class="add" id="oadd" style="flex-wrap:wrap"><select id="ot" style="max-width:12em">${OUT.map(([k,l])=>`<option value="${k}">${l}</option>`).join('')}</select><input id="on" placeholder="Where or with who" autocomplete="off" style="min-width:10em"><button class="btn sm">Log it</button></form>`;
S.outings.slice(0,8).forEach(o=>{h+=`<div class="fr"><span>${esc((OUT.find(x=>x[0]===o.type)||[0,o.type])[1])}${o.note?': '+esc(o.note):''}<small>${fmt(o.date)}</small></span><button class="rm" data-a="outrm" data-id="${o.id}" aria-label="Remove">×</button></div>`;});
h+=`</section><section class="blk">${listEd('dc','Ideas to try')}</section>`;}
if(lseg==='home'){const rd=S.reset.filter(x=>x.done).length;
h+=`<section class="blk"><div class="hd"><h2>The reset</h2><span class="ct">${rd} of ${S.reset.length}</span></div><div class="bar blue"><i style="width:${S.reset.length?rd/S.reset.length*100:0}%"></i></div><p class="mute small">Pre-season and Q1. Feeds the minimal home goal.</p>`;
['Phone','Home'].forEach(g=>{h+=`<h3>${g}</h3><div class="checks">${S.reset.filter(x=>x.g===g).map(x=>`<button class="chk${x.done?' on':''}" data-a="reset" data-id="${x.id}"><span class="box"></span><span class="tx">${esc(x.t)}</span></button>`).join('')}</div>`;});
h+=`</section><section class="blk"><h2>Start, stop, learn</h2><div class="two">${listEd('start','Start')}${listEd('stop','Stop')}${listEd('learn','Learn')}${listEd('experience','Experience')}</div></section>`;
h+=`<section class="blk rules"><h2>Consumption rules</h2><p class="mute small">Theme: make it last.</p><div class="two"><div><h3>Clothes</h3><ul><li>Shop my closet first. Restyle before buying.</li><li>Buy only to fill a gap.</li><li>Everything goes on the 30 day wishlist.</li><li>Repeat outfits.</li></ul></div><div><h3>Beauty</h3><ul><li>Use it up before replacing.</li><li>No viral skincare. Signature products only.</li><li>Planned indulgences, like facials.</li></ul></div><div><h3>Mine</h3><ul><li>Wash bedding every 2 weeks.</li><li>Make my own coffee. No store coffee.</li><li>Pajama sets that make me feel put together.</li><li>Skincare with music.</li><li>Use the candle warmer.</li><li>Phone is a tool, not a hobby.</li></ul></div><div><h3>Coach adds</h3><ul><li>Your weak-spot snacks stay out of the grocery cart. Treats get planned, not grabbed.</li><li>The phone charges outside the bedroom.</li><li>One free thing out of the house every weekend.</li></ul></div></div></section>`;
h+=`<section class="blk rules"><h2>Routines</h2><p class="mute small">These show up on your docket automatically.</p><div class="two"><div><h3>Every Sunday</h3><ul><li>Sunday reset check-in</li><li>Tidy room and laundry</li><li>Fresh bedding every other Sunday</li><li>Nails</li></ul></div><div><h3>Every month</h3><ul><li>1st: loan balances, budget, monthly reflection, backup</li><li>First weekend: no-spend weekend</li><li>One new place, one friend date, one solo date</li><li>Quarter starts: era review</li></ul></div></div></section>`;}
return h;}

function vCoach(){const dueF=k=>{const t=today(),d=new Date(),dow=d.getDay(),dm=d.getDate(),m=d.getMonth();const l=S.journal.find(e=>e.type===k);const since=l?diff(l.date,t):999;if(k==='weekly')return(dow===0||dow===6||dow===1)&&since>=5;if(k==='monthly')return(dm>=27||dm<=3)&&since>=20;if(k==='quarterly')return((m%3===2&&dm>=20)||(m%3===0&&dm<=7))&&since>=60;return false;};
let h=`<section class="blk"><h2>Check-ins</h2><p class="mute small">Answer here. Then send it to Claude for the tough-coach read, and paste the reply back to keep it.</p><div class="flows">${Object.entries(FLOWS).map(([k,f])=>`<button data-a="flow" data-id="${k}">${dueF(k)?'<span class="pill">Due</span>':''}<b>${f.title}</b><span>${f.sub}</span></button>`).join('')}</div></section>`;
h+=`<section class="blk"><h2>Ask the coach</h2><p class="mute small">Opens Claude with your whole plan and this week's numbers already loaded.</p><textarea id="askin" rows="3" placeholder="What's going on?"></textarea><div class="row"><button class="btn navy" data-a="ask">Open in Claude</button></div></section>`;
const rec=S.journal.slice().sort((a,b)=>b.ts-a.ts);
h+=`<section class="blk"><div class="hd"><h2>The record</h2><span class="ct">${rec.length} ${rec.length===1?'entry':'entries'}</span></div>${rec.length?'':'<p class="mute">Your answers and the coach\'s replies land here.</p>'}`;
rec.slice(0,80).forEach(e=>{const t=e.type==='daily'?'Daily question':(FLOWS[e.type]||{}).title||'Note';h+=`<details class="rec"><summary>${esc(t)}, ${fmt(e.date)}${e.reply?', coached':''}</summary>${(e.qa||[]).filter(x=>x[1]).map(([q,a])=>`<div class="qa"><b>${esc(q)}</b>${esc(a)}</div>`).join('')}${e.reply?`<div class="reply">${esc(e.reply)}</div>`:''}${e.type!=='daily'?`<div class="row"><button class="btn sm" data-a="recoach" data-id="${e.id}">${e.reply?'Coach again':'Get coached'}</button><button class="btn sm" data-a="paste" data-id="${e.id}">${e.reply?'Replace reply':'Paste reply'}</button></div>`:''}</details>`;});
h+=`</section>`;
const notifTxt=S.settings.notif==='periodic'?'On. Android sends your docket in the morning when it can.':S.settings.notif==='open'?'On, but this phone can only remind you while the app is open.':'Off.';
h+=`<section class="blk"><h2>Settings</h2><h3>Era</h3><div class="fields"><label>Name<input id="eraname" data-f="eraname" value="${esc(S.era.name)}"></label><label>Motto<input id="motto" data-f="motto" value="${esc(S.era.motto)}"></label></div>
<h3>Non-negotiables</h3>${S.nonneg.map(x=>`<div class="fr"><span>${esc(x.t)}</span><button class="rm" data-a="nnrm" data-id="${esc(x.id)}" aria-label="Remove">×</button></div>`).join('')}<form class="add" id="nnadd"><input id="nnin" placeholder="New non-negotiable" autocomplete="off"><button class="btn sm">Add</button></form>
<h3>Reminders</h3><p class="small">${notifTxt}</p><div class="row"><button class="btn sm" data-a="notif">${S.settings.notif?'Test a reminder':'Turn on reminders'}</button></div>
${vSync()}<h3>What the coach knows about you</h3><p class="small mute">Sent along whenever you open the coach in Claude. Keep it current.</p><textarea id="profile" data-f="profile" rows="6">${esc(S.profile)}</textarea>
<h3>Backup</h3><p class="small mute">A file copy of everything, separate from sync. ${S.settings.lastBackup?'Last backup: '+fmt(S.settings.lastBackup)+'.':'No backup yet.'}</p><div class="row"><button class="btn sm navy" data-a="backup">Download backup</button><button class="btn sm" data-a="import">Restore from file</button></div>
<p class="note">Capitol Girl ${VERSION}. <span id="persist"></span></p></section>`;
return h;}

function emptyPlan(){return `<section class="blk"><h2>Your plan isn't loaded yet</h2><p>Your goals, money, and people live in your private Google Sheet. Connect this device to load them.</p><div class="row"><button class="btn navy" data-a="tab" data-id="coach">Go to sync settings</button></div></section>`;}
const VIEWS={today:vToday,goals:vGoals,life:vLife,coach:vCoach};
function render(){const keep={};document.querySelectorAll('#main textarea[id],#main input[id]').forEach(el=>{if(!el.dataset.f&&el.type!=='range'&&el.type!=='file')keep[el.id]=el.value;});const fid=document.activeElement&&document.activeElement.id;
$('#top').innerHTML=vTop();$('#main').innerHTML=VIEWS[tab]();
for(const id in keep){const el=document.getElementById(id);if(el&&keep[id])el.value=keep[id];}
if(fid){const el=document.getElementById(fid);if(el&&el.focus&&el.tagName!=='BUTTON')el.focus({preventScroll:true});}
document.querySelectorAll('#tabs button').forEach(b=>b.toggleAttribute('aria-current',false));const cur=document.querySelector(`#tabs [data-id="${tab}"]`);if(cur)cur.setAttribute('aria-current','page');
if(tab==='coach'&&navigator.storage&&navigator.storage.persisted){navigator.storage.persisted().then(p=>{const el=$('#persist');if(el)el.textContent=p?'Storage is protected on this phone.':'Install to your home screen so Android protects your data.';}).catch(()=>{});}}

/* ---------- sheets ---------- */
function openSheet(h){const s=$('#sheet');s.innerHTML=`<div class="sh-bg" data-a="close"></div><div class="sh" role="dialog" aria-modal="true"><button class="btn sm shx" data-a="close">Close</button>${h}</div>`;s.hidden=false;}
function closeSheet(){$('#sheet').hidden=true;$('#sheet').innerHTML='';}
let toastT=null;function toast(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');t.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(76px + env(safe-area-inset-bottom,0px));background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:10px;font-weight:600;z-index:20;max-width:90vw;text-align:center';document.body.appendChild(t);}t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{t.hidden=true;},2600);}

function context(){const tk=today(),n=S.nonneg.length;let done=0;for(let i=0;i<7;i++){const r=S.days[addDays(tk,-i)];if(r)done+=(r.d||[]).length;}
let ruts=0;for(let i=0;i<14;i++){const r=S.days[addDays(tk,-i)];if(r&&r.rut)ruts++;}
const q=quarter(),wk=weekStart(new Date()),mo=S.outings.filter(o=>o.date.startsWith(tk.slice(0,7)));
return `MY APP NUMBERS (today is ${tk}):
Era: ${S.era.name}. Motto: ${S.era.motto}. ${q.label}
Audit now: ${AREAS.map(([k,l])=>l+' '+S.audit[k]).join(', ')}
Daily non-negotiables hit in the last 7 days: ${done} of ${n*7}. Current streak: ${streak()} days.
Rut button pressed on ${ruts} of the last 14 days.
Goals (progress, pace, milestones):
${S.goals.map(g=>{const s=gstat(g);return `- ${g.title}: ${pc(s.p)}, ${s.ok===null?'pre-season':s.ok?'on track':'behind'}. ${s.m.l}. Milestones done: ${g.ms.filter(m=>m.done).map(m=>'Q'+m.q).join(', ')||'none'}`;}).join('\n')}
Outings this month: ${mo.length}. Wins logged: ${S.wins.length}. Latest wins: ${S.wins.slice(0,5).map(w=>w.t).join('; ')||'none'}
Friends overdue: ${friendsDue().map(x=>x.p.n).join(', ')||'none'}
${partner()||'Partner'}: ${isSerious(wk)?'serious':'casual'} date week, ${S.brock.weeks[wk]?'done':'not done yet'}. Visits: ${S.brock.visits.map(v=>(v.date||'no date')+(v.done?' (done)':'')).join(', ')}
Loans: ${S.loans.map(l=>`${l.n} ${money(l.bal)} at ${l.rate}%`).join('; ')}. Planned monthly payment: ${S.budget.plan||'not set'}
Savings: ${S.funds.map(f=>`${f.n} ${money0(f.saved)}${f.goal?' of '+money0(f.goal):''}`).join('; ')}
Take-home: ${S.budget.takeHome||'not set'}, rent: ${S.budget.rent||'not set'}`;}
const claudeUrl=t=>'https://claude.ai/new?q='+encodeURIComponent(t);
function openClaude(t){const u=claudeUrl(t);const w=window.open(u,'_blank','noopener');if(!w)location.href=u;}
function flowPrompt(e){const f=FLOWS[e.type];return rules()+'\n\n'+context()+`\n\nI just finished my ${f.title}. My answers:\n`+e.qa.map(([q,a])=>`Q: ${q}\nA: ${a||'(skipped)'}`).join('\n\n')+(e.audit?'\nNew audit scores: '+AREAS.map(([k,l])=>l+' '+e.audit[k]).join(', '):'')+`\n\nCoach me: a blunt two-sentence read of where I am, the one thing I'm avoiding or rationalizing (quote me), three specific commitments for the next ${f.horizon} with days or dates, and one question to sit with.`;}

function openFlow(id){const f=FLOWS[id],qs=f.qs();let h=`<h2>${f.title}</h2><p class="mute">${f.sub}. Skip what you need to. Short answers are fine, vague ones are not.</p>`;
if(f.audit){h+='<h3>Re-score, 1 to 10</h3>';AREAS.forEach(([k,l])=>{h+=`<label class="sl"><span>${l}</span><input type="range" min="1" max="10" id="au-${k}" value="${S.audit[k]}"><b id="auv-${k}">${S.audit[k]}</b></label>`;});}
qs.forEach((q,i)=>{h+=`<label class="fq"><span>${esc(q)}</span><textarea id="fq${i}" rows="3"></textarea></label>`;});
h+=`<div class="row"><button class="btn navy" data-a="flowsave" data-id="${id}">Save</button></div><div id="flowout"></div>`;openSheet(h);}
function flowSave(id){const f=FLOWS[id],qs=f.qs(),qa=qs.map((q,i)=>[q,(($('#fq'+i)||{}).value||'').trim()]);const out=$('#flowout');
if(!f.audit&&!qa.some(x=>x[1])){out.innerHTML='<p class="note">Answer at least one. That\'s the whole point.</p>';return;}
const e={id:uid(),type:id,date:today(),ts:Date.now(),qa,reply:''};
if(f.audit){const s={};AREAS.forEach(([k])=>s[k]=Number($('#au-'+k).value));e.audit=s;S.audit=s;S.auditHist.push({date:today(),s});}
S.journal.push(e);const r=day(today());const map={weekly:'sunreset',monthly:'monthly',quarterly:'quarterly'};if(map[id]&&!r.x.includes(map[id]))r.x.push(map[id]);save();render();
openCoachSheet(e,'Saved to the record. Now get the coach\'s read.');}
function openCoachSheet(e,lead){openSheet(`<h2>${esc((FLOWS[e.type]||{}).title||'Coach')}</h2><p class="mute">${esc(lead)}</p><ol class="steps"><li>Tap the button. Claude opens with your answers and your numbers loaded.</li><li>Send it and read the coach's reply.</li><li>Copy the reply, come back, paste it below to keep it.</li></ol><div class="row"><button class="btn navy" data-a="recoach" data-id="${e.id}">Get coached in Claude</button></div><label class="fq"><span>Paste the coach's reply</span><textarea id="replyin" rows="6">${esc(e.reply||'')}</textarea></label><div class="row"><button class="btn" data-a="savereply" data-id="${e.id}">Save reply</button></div>`);}

function openRut(){openSheet(`<h2>Get out. Now.</h2><p class="mute">Don't think. Just do the next line.</p><ol class="steps"><li>Phone goes across the room, face down. Right now.</li><li>Feet on the floor. Stand up.</li><li>Drink a glass of water. Open the blinds.</li><li>Pick one: shower, one errand, or a 10 minute walk.</li><li>Text one person something real.</li></ol><div class="row"><button class="btn red" data-a="rutdone">I'm up</button></div><p class="note">Pressing this gets logged, quietly. The coach sees how often.</p>`);}

/* ---------- reminders, backup ---------- */
async function enableNotif(){if(!('Notification' in window)||!('serviceWorker' in navigator)){toast('This browser can\'t send reminders.');return;}
let p=Notification.permission;if(p==='default')p=await Notification.requestPermission();if(p!=='granted'){toast('Reminders are blocked in Chrome settings.');return;}
const reg=await navigator.serviceWorker.ready;let mode='open';
if('periodicSync' in reg){try{await reg.periodicSync.register('cg-docket',{minInterval:12*60*60*1000});mode='periodic';}catch(e){}}
S.settings.notif=mode;save();await writeDigest();const ts=tasksFor(today()).map(x=>x.t);
reg.showNotification(S.era.name,{body:ts.length?'Today: '+ts.slice(0,3).join(', '):'Reminders are on. Your docket will come to you.',icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:'cg-test'});render();}
function backup(){const blob=new Blob([JSON.stringify(S,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`capitol-girl-backup-${today()}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1000);S.settings.lastBackup=today();const r=day(today());if(!r.x.includes('backup'))r.x.push('backup');save();render();toast('Backup downloaded. Keep it in Google Drive.');}
let pendingImport=null;
$('#importf').addEventListener('change',async ev=>{const f=ev.target.files&&ev.target.files[0];ev.target.value='';if(!f)return;try{const d=JSON.parse(await f.text());if(!d||!d.goals||!d.nonneg)throw 0;pendingImport=d;openSheet(`<h2>Restore this backup?</h2><p>It replaces everything in the app right now with the backup${d.settings&&d.settings.lastBackup?' from '+esc(fmt(d.settings.lastBackup)):''}.</p><div class="row"><button class="btn red" data-a="doimport">Replace my data</button><button class="btn" data-a="close">Cancel</button></div>`);}catch(e){toast('That file isn\'t a Capitol Girl backup.');}});

/* ---------- events ---------- */
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id,tk=today();
switch(a){
case 'tab':tab=id;try{history.replaceState(null,'','#'+id);}catch(e){}render();window.scrollTo(0,0);break;
case 'gseg':gseg=id;render();break;
case 'lseg':lseg=id;render();break;
case 'nn':{const r=day(tk),i=r.d.indexOf(id);if(i<0)r.d.push(id);else r.d.splice(i,1);save();render();if(habitFrac(tk)>=1&&i<0)toast('Perfect day. That\'s the standard.');break;}
case 'task':{const t=tasksFor(tk)[Number(b.dataset.i)];if(t)toggleTask(t);break;}
case 'go':{const t=tasksFor(tk)[Number(b.dataset.i)];if(!t)break;if(t.act==='flow')openFlow(t.id);else if(t.act==='life'){tab='life';lseg=t.id;render();window.scrollTo(0,0);}else if(t.act==='goals'){tab='goals';gseg=t.id;render();window.scrollTo(0,0);}else if(t.act==='backup')backup();break;}
case 'rut':openRut();break;
case 'rutdone':day(tk).rut=1;save();closeSheet();render();toast('Good. Now the next line on the list.');break;
case 'winrm':tombstone(id);S.wins=S.wins.filter(w=>w.id!==id);save();render();break;
case 'savedq':{const v=(($('#dq')||{}).value||'').trim();if(!v)break;$('#dq').value='';S.journal.push({id:uid(),type:'daily',date:tk,ts:Date.now(),qa:[[QBANK[dayOfYear()%QBANK.length],v]]});save();render();break;}
case 'flow':openFlow(id);break;
case 'flowsave':flowSave(id);break;
case 'recoach':{const e=S.journal.find(x=>x.id===id);if(e)openClaude(flowPrompt(e));break;}
case 'paste':{const e=S.journal.find(x=>x.id===id);if(e)openCoachSheet(e,'Paste the coach\'s reply to keep it with your answers.');break;}
case 'savereply':{const e=S.journal.find(x=>x.id===id);if(e){e.reply=(($('#replyin')||{}).value||'').trim();save();closeSheet();render();toast('Saved to the record.');}break;}
case 'ask':{const v=(($('#askin')||{}).value||'').trim();if(!v){toast('Tell the coach what\'s going on first.');break;}openClaude(rules()+'\n\n'+context()+'\n\nHere\'s what\'s going on:\n'+v);break;}
case 'close':closeSheet();break;
case 'ms':{const g=S.goals[Number(b.dataset.g)],m=g.ms[Number(b.dataset.i)];m.done=!m.done;save();render();if(m.done)toast('Milestone down.');break;}
case 'grid':{const g=grid()[Number(b.dataset.i)];if(g[0]==='CENTER')openSheet(`<h2>${esc(S.era.name)}</h2><p class="qq">${esc(S.era.motto)}</p><p class="mute">Everything around this square feeds it. Focus areas right now: ${AREAS.map(([k])=>k).sort((x,y)=>S.audit[x]-S.audit[y]).slice(0,3).map(k=>AREA_NAME[k].toLowerCase()).join(', ')}.</p>`);else openSheet(`<h2>${esc(g[0])}</h2><ol class="steps">${g[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`);break;}
case 'lrm':S.lists[b.dataset.k].splice(Number(b.dataset.i),1);save();render();break;
case 'side':{const g=S.side.find(x=>x.id===id);g.done=!g.done;save();render();break;}
case 'gp':case 'gm':{const g=S.side.find(x=>x.id===id);g.k=Math.max(0,Math.min(g.n,g.k+(a==='gp'?1:-1)));save();render();break;}
case 'reset':{const x=S.reset.find(r=>r.id===id);x.done=!x.done;save();render();break;}
case 'loanlog':{const el=$('#lb-'+id),v=num(el.value);if(!(v>=0))break;const l=S.loans.find(x=>x.id===id);const was=l.bal;l.bal=v;S.loanAsOf=tk;S.loanLog.push({date:tk,id,bal:v});el.value='';const r=day(tk);if(tasksFor(tk).some(t=>t.k==='loanday')&&!r.x.includes('loanday'))r.x.push('loanday');save();render();toast(v<was?`Down ${money0(was-v)}. Keep going.`:'Logged.');break;}
case 'fundadd':{const el=$('#fa-'+id),v=num(el.value);if(!v)break;const f=S.funds.find(x=>x.id===id);f.saved=Math.max(0,Math.round((f.saved+v)*100)/100);el.value='';save();render();break;}
case 'wbuy':tombstone(id);S.wish=S.wish.filter(w=>w.id!==id);save();render();break;
case 'wskip':{const w=S.wish.find(x=>x.id===id);S.skipped+=Number(w.p)||0;tombstone(id);S.wish=S.wish.filter(x=>x.id!==id);save();render();toast('Money stays put.');break;}
case 'reach':{const p=S.people.find(x=>x.id===id);p.last=tk;const r=day(tk);const k='friend:'+id;if(tasksFor(tk).some(t=>t.k===k)&&!r.x.includes(k))r.x.push(k);save();render();break;}
case 'pedit':{const p=S.people.find(x=>x.id===id);openSheet(`<h2>${esc(p.n)}</h2><div class="fields"><label>Name<input id="pe-n" value="${esc(p.n)}"></label><label>Tier<select id="pe-t"><option value="1"${p.t===1?' selected':''}>Tier 1</option><option value="2"${p.t===2?' selected':''}>Tier 2</option></select></label><label>Birthday<input id="pe-b" type="date" value="${p.bday?'2027-'+p.bday:''}"></label></div><div class="row"><button class="btn navy" data-a="psave" data-id="${p.id}">Save</button><button class="btn" data-a="pdel" data-id="${p.id}">Remove</button></div>`);break;}
case 'psave':{const p=S.people.find(x=>x.id===id);p.n=$('#pe-n').value.trim()||p.n;p.t=Number($('#pe-t').value);const bd=$('#pe-b').value;p.bday=bd?bd.slice(5):'';save();closeSheet();render();break;}
case 'pdel':tombstone(id);S.people=S.people.filter(x=>x.id!==id);save();closeSheet();render();break;
case 'bweek':{const wk=weekStart(new Date());S.brock.weeks[wk]=!S.brock.weeks[wk];save();render();break;}
case 'visit':{const v=S.brock.visits[Number(b.dataset.i)];v.done=!v.done;save();render();break;}
case 'outrm':tombstone(id);S.outings=S.outings.filter(o=>o.id!==id);save();render();break;
case 'nnrm':S.nonneg=S.nonneg.filter(x=>x.id!==id);save();render();break;
case 'notif':enableNotif();break;
case 'syncnow':SY.dirty=true;syncNow();break;
case 'syncoff':SY.url='';SY.rev=0;SY.dirty=false;setSync('off');render();toast('This device is disconnected. Your sheet still has everything.');break;
case 'backup':backup();break;
case 'import':$('#importf').click();break;
case 'doimport':if(pendingImport){S=normalize(pendingImport);pendingImport=null;save();closeSheet();render();toast('Restored.');}break;
}});
document.addEventListener('input',ev=>{const t=ev.target;if(t.id&&t.id.startsWith('au-')){const o=document.getElementById('auv-'+t.id.slice(3));if(o)o.textContent=t.value;}});
document.addEventListener('change',ev=>{const t=ev.target,f=t.dataset.f;if(!f)return;const v=t.value.trim();
if(f==='motto')S.era.motto=v||DEF.era.motto;else if(f==='eraname')S.era.name=v||DEF.era.name;
else if(f==='plan'||f==='takeHome'||f==='rent')S.budget[f]=v.replace(/[$,\s]/g,'');
else if(f==='fgoal'){const x=S.funds.find(z=>z.id===t.dataset.id);x.goal=num(v)||0;}
else if(f==='vdate')S.brock.visits[Number(t.dataset.i)].date=v;
else if(f==='profile')S.profile=t.value;
save();render();});
document.addEventListener('submit',ev=>{ev.preventDefault();const fm=ev.target,tk=today();
if(fm.dataset.k){const inp=fm.querySelector('input'),v=inp.value.trim();if(!v)return;inp.value='';(S.lists[fm.dataset.k]=S.lists[fm.dataset.k]||[]).push(v);}
else if(fm.id==='nnadd'){const inp=$('#nnin'),v=inp.value.trim();if(!v)return;inp.value='';S.nonneg.push({id:uid(),t:v});}
else if(fm.id==='fadd'){const inp=$('#fn'),v=inp.value.trim();if(!v)return;inp.value='';S.people.push({id:uid(),n:v,t:Number($('#ft').value),last:'',bday:''});}
else if(fm.id==='oadd'){const inp=$('#on');S.outings.unshift({id:uid(),date:tk,type:$('#ot').value,note:inp.value.trim()});inp.value='';toast('Out of the room. Logged.');}
else if(fm.id==='wadd'){const n=$('#wn'),p=$('#wp'),v=n.value.trim();if(!v)return;S.wish.push({id:uid(),n:v,p:num(p.value)||0,added:tk});n.value='';p.value='';toast('On the list. Decide in 30 days.');}
else if(fm.id==='syncform'){const v=$('#syncurl').value;if(connectSync(v))$('#syncurl').value='';render();return;}
else if(fm.id==='winadd'){const inp=$('#winin'),v=inp.value.trim();if(!v)return;inp.value='';S.wins.unshift({id:uid(),date:tk,t:v,area:$('#winarea').value});toast('Win logged.');}
else return;save();render();});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!$('#sheet').hidden)closeSheet();});
let lastDay=today();document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;if(today()!==lastDay){lastDay=today();render();writeDigest();}syncNow();});
window.addEventListener('online',()=>syncNow());
setInterval(()=>{if(document.visibilityState==='visible')syncNow();},5*60*1000);


/* ---------- sync with Zoe's private Google Sheet (Apps Script web app) ---------- */
const SK='cg2-sync';
let SY={url:'',rev:0,dirty:false,last:'',status:'off',err:'',device:''},syncing=false,pushT=null,syncAgain=false;
function loadSync(){try{Object.assign(SY,JSON.parse(localStorage.getItem(SK)||'{}'));}catch(e){}if(!SY.device)SY.device=(/Android|iPhone|iPad/i.test(navigator.userAgent)?'phone':'computer')+'-'+uid();saveSync();}
function saveSync(){try{localStorage.setItem(SK,JSON.stringify(SY));}catch(e){}}
function markDirty(){if(!SY.url)return;SY.dirty=true;saveSync();clearTimeout(pushT);pushT=setTimeout(syncNow,2500);}
const validUrl=u=>/^https:\/\/script\.google(usercontent)?\.com\/.+/.test(u||'');
function setSync(st,err){SY.status=st;SY.err=err||'';saveSync();const el=$('#syncline');if(el)el.textContent=syncLine();}
function syncLine(){if(!SY.url)return 'Not connected. This device keeps its own copy.';const t=SY.last?new Date(SY.last).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'}):'never';
return SY.status==='syncing'?'Syncing...':SY.status==='error'?`Couldn't sync (${SY.err}). Changes are safe on this device and will sync later.`:SY.status==='offline'?'Offline. Will sync when you\'re back online.':`Synced with your Google Sheet. Last sync: ${t}.`+(SY.dirty?' Changes waiting.':'');}
async function apiGet(){const r=await fetch(SY.url+(SY.url.includes('?')?'&':'?')+'op=pull',{redirect:'follow'});return r.json();}
async function apiPush(){const r=await fetch(SY.url,{method:'POST',redirect:'follow',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({op:'push',baseRev:SY.rev,device:SY.device,state:S,summary:buildSummary()})});return r.json();}
function adopt(state,keepActivityFrom){const local=S;S=normalize(state);if(!S.started||(local.started&&local.started<S.started))S.started=local.started||today();if(keepActivityFrom)S=mergeState(S,keepActivityFrom);persist();}
async function syncNow(){if(!validUrl(SY.url))return;if(syncing){syncAgain=true;return;}if(!navigator.onLine){setSync('offline');return;}
syncing=true;setSync('syncing');let changed=false;
try{
 if(!SY.dirty){const r=await apiGet();if(r.error)throw new Error(r.error);
  if(r.rev&&r.rev!==SY.rev){const first=SY.rev===0,keep=first&&!isFresh(S);adopt(r.state,keep?S:null);SY.rev=r.rev;changed=true;if(keep)SY.dirty=true;}
  else if(!r.rev){SY.dirty=true;}}
 if(SY.dirty){let r=await apiPush();
  if(r.conflict){S=mergeState(S,normalize(r.state));SY.rev=r.rev;persist();changed=true;r=await apiPush();}
  if(r.error)throw new Error(r.error);if(r.ok){SY.rev=r.rev;SY.dirty=false;}}
 SY.last=new Date().toISOString();setSync('ok');
}catch(e){setSync('error',String(e&&e.message||e).slice(0,80));}
syncing=false;saveSync();if(changed)render();else{const el=$('#syncline');if(el)el.textContent=syncLine();}
if(syncAgain){syncAgain=false;syncNow();}}
function isFresh(x){return !x.journal.length&&!x.wins.length&&!x.outings.length&&!x.loanLog.length&&Object.keys(x.days).length<=3;}
// Merge two copies: keep everything logged on either side. Settings-type fields come from A.
function mergeState(A,B){const o=structuredClone(A);const tomb=Object.assign({},B.tomb||{},A.tomb||{});o.tomb=tomb;
for(const k in (B.days||{})){const b=B.days[k],a=o.days[k];if(!a){o.days[k]=structuredClone(b);continue;}a.d=[...new Set([...(a.d||[]),...(b.d||[])])];a.x=[...new Set([...(a.x||[]),...(b.x||[])])];if(b.rut)a.rut=1;}
const byKey=(arr1,arr2,kf,pick)=>{const m=new Map();(arr2||[]).forEach(x=>m.set(kf(x),x));(arr1||[]).forEach(x=>{const k=kf(x),y=m.get(k);m.set(k,y&&pick?pick(x,y):x);});return [...m.values()].filter(x=>!(x.id&&tomb[x.id]));};
o.journal=byKey(o.journal,B.journal,x=>x.id,(a,b)=>(!a.reply&&b.reply)?b:a);
o.wins=byKey(o.wins,B.wins,x=>x.id).sort((a,b)=>a.date<b.date?1:-1);
o.outings=byKey(o.outings,B.outings,x=>x.id).sort((a,b)=>a.date<b.date?1:-1);
o.wish=byKey(o.wish,B.wish,x=>x.id);
o.people=byKey(o.people,B.people,x=>String(x.n).trim().toLowerCase(),(a,b)=>Object.assign({},b,a,{last:(a.last||'')>(b.last||'')?a.last:b.last,bday:a.bday||b.bday}));
o.loanLog=byKey(o.loanLog,B.loanLog,x=>x.date+x.id);
o.auditHist=byKey(o.auditHist,B.auditHist,x=>x.date+JSON.stringify(x.s)).sort((a,b)=>a.date<b.date?-1:1);
for(const w in (B.brock&&B.brock.weeks||{}))if(B.brock.weeks[w])o.brock.weeks[w]=true;
(B.brock&&B.brock.visits||[]).forEach((v,i)=>{const a=o.brock.visits[i];if(!a)o.brock.visits[i]=v;else{a.done=a.done||v.done;a.date=a.date||v.date;}});
(B.goals||[]).forEach(g=>{const a=o.goals.find(x=>x.id===g.id);if(!a)o.goals.push(g);else g.ms.forEach((m,i)=>{if(a.ms[i]&&m.done)a.ms[i].done=true;});});
(B.reset||[]).forEach(r=>{const a=o.reset.find(x=>x.id===r.id);if(!a)o.reset.push(r);else if(r.done)a.done=true;});
(B.side||[]).forEach(g=>{const a=o.side.find(x=>x.id===g.id);if(!a)o.side.push(g);else{if(g.done)a.done=true;if(g.n)a.k=Math.max(a.k||0,g.k||0);}});
if(B.loanAsOf&&B.loanAsOf>(o.loanAsOf||'')){o.loans=structuredClone(B.loans);o.loanAsOf=B.loanAsOf;}
['profile','road','events','grid'].forEach(k=>{const e=v=>!v||(Array.isArray(v)&&!v.length);if(e(o[k])&&!e(B[k]))o[k]=structuredClone(B[k]);});
if(!o.partner.name&&B.partner&&B.partner.name)o.partner=structuredClone(B.partner);
['loans','funds','side','reset','goals'].forEach(k=>{if(!o[k].length&&B[k]&&B[k].length)o[k]=structuredClone(B[k]);});
for(const k in DEF.lists){if(!(o.lists[k]||[]).length&&(B.lists&&B.lists[k]||[]).length)o.lists[k]=B.lists[k].slice();}
if(B.started&&B.started<o.started)o.started=B.started;
return o;}
function connectSync(u){u=(u||'').trim();if(!validUrl(u)){toast('That isn\'t a Google Apps Script web app link.');return false;}SY.url=u;SY.rev=0;SY.dirty=false;saveSync();toast('Connected. Syncing your plan...');syncNow();return true;}
function vSync(){return `<h3>Sync</h3><p class="small" id="syncline">${esc(syncLine())}</p>${SY.url?`<div class="row"><button class="btn sm navy" data-a="syncnow">Sync now</button><button class="btn sm" data-a="syncoff">Disconnect this device</button></div>`:`<p class="small mute">Follow the <a href="setup.html">sync setup steps</a>, then tap the link in your sheet on each device. Or paste the web app URL here.</p><form class="add" id="syncform"><input id="syncurl" placeholder="https://script.google.com/macros/s/.../exec" autocomplete="off"><button class="btn sm">Connect</button></form>`}`;}

/* rows for the readable tabs in the sheet (and for the coach) */
function buildSummary(){const tk=today(),o=overall(),t=target(),wk=weekStart(new Date());let h7=0;for(let i=0;i<7;i++){const r=S.days[addDays(tk,-i)];if(r)h7+=(r.d||[]).filter(id=>S.nonneg.some(h=>h.id===id)).length;}
let ruts=0;for(let i=0;i<14;i++){const r=S.days[addDays(tk,-i)];if(r&&r.rut)ruts++;}
const ts=tasksFor(tk),r0=peek(tk),done=(r0.d||[]).filter(id=>S.nonneg.some(x=>x.id===id)).length+ts.filter(x=>(r0.x||[]).includes(x.k)).length;
const nv=S.brock.visits.filter(v=>v.date&&v.date>=tk&&!v.done).sort((a,b)=>a.date<b.date?-1:1)[0];const em=S.funds.find(f=>f.id==='em');
const dashboard=[['Era',S.era.name],['Motto',S.era.motto],['Quarter',quarter().label],['Last synced from',SY.device],['Synced at',new Date().toLocaleString('en-US')],
['Current streak (days)',streak()],["Today's docket",`${done} of ${S.nonneg.length+ts.length} done`],['Non-negotiables hit, last 7 days',pc(S.nonneg.length?h7/(S.nonneg.length*7):0)],['Non-negotiables hit, last 30 days',pc(habitRate(S.nonneg.map(x=>x.id)))],
['Rut button presses, last 14 days',ruts],['Goals: average progress',pc(o.p)],['Goals on track',o.pre?'Pre-season':`${o.on} of ${S.goals.length}`],
['Outings this month',S.outings.filter(x=>x.date.startsWith(tk.slice(0,7))).length],['Outings logged in total',S.outings.length],['Wins logged',S.wins.length],
['Total loan balance',S.loans.reduce((s,l)=>s+l.bal,0)],['Target loan',t?t.n:''],['Target loan balance',t?t.bal:''],['Planned monthly loan payment',num(S.budget.plan)||''],
['Emergency fund saved',em?em.saved:''],['Friends overdue',friendsDue().map(x=>x.p.n).join(', ')||'None'],
[`${partner()||'Partner'} this week`,partner()?`${isSerious(wk)?'Serious':'Casual'} date week, ${S.brock.weeks[wk]?'done':'not done yet'}`:''],['Next visit',nv?nv.date:'Not booked'],
['Latest audit',AREAS.map(([k,l])=>`${l} ${S.audit[k]}`).join(', ')]];
const goals=S.goals.map(g=>{const st=gstat(g);return [g.title,g.areas.map(a=>AREA_NAME[a]).join(', '),st.p,st.ok===null?'Pre-season':st.ok?'On track':'Behind pace',st.m.l,...g.ms.map(m=>(m.done?'Done: ':'')+m.t),g.why];});
const daily=[];for(let i=0;i<180;i++){const k=addDays(tk,-i);if(k<S.started&&!S.days[k])break;const r=S.days[k]||{d:[],x:[]};const hd=(r.d||[]).filter(id=>S.nonneg.some(h=>h.id===id));
daily.push([k,hd.length,S.nonneg.length,S.nonneg.length?hd.length/S.nonneg.length:0,(r.x||[]).length,r.rut?'Yes':'',S.wins.filter(w=>w.date===k).length,hd.map(id=>(S.nonneg.find(h=>h.id===id)||{}).t).join('; ')]);}
const loans=S.loans.map(l=>[l.n,l.bal,l.rate/100,l.start,l.start?Math.max(0,(l.start-l.bal)/l.start):0,l.bal*l.rate/36500]);
const funds=S.funds.map(f=>[f.n,f.saved,f.goal||'',f.goal?Math.min(1,f.saved/f.goal):'']);
const budget=[['Take-home pay (monthly)',num(S.budget.takeHome)||''],['Rent (monthly)',num(S.budget.rent)||''],['Loan payment (monthly)',num(S.budget.plan)||''],['Wishlist money not spent',S.skipped]];
const loanLog=S.loanLog.slice().reverse().map(x=>[x.date,(S.loans.find(l=>l.id===x.id)||{}).n||x.id,x.bal]);
const people=S.people.map(p=>[p.n,p.t,p.last||'',p.last?diff(p.last,tk):'',(p.last?diff(p.last,tk)-cad(p.t):1)>=0?'Due':'',p.bday?MONTHS[+p.bday.slice(0,2)-1].slice(0,3)+' '+(+p.bday.slice(3)):'']);
const visits=S.brock.visits.map((v,i)=>[`Visit ${i+1}`,v.date||'',v.done?'Done':'']);
const outings=S.outings.map(x=>[x.date,(OUT.find(y=>y[0]===x.type)||[0,x.type])[1],x.note||'']);
const journal=S.journal.slice().sort((a,b)=>b.ts-a.ts).slice(0,150).map(e=>[e.date,e.type==='daily'?'Daily question':(FLOWS[e.type]||{}).title||e.type,(e.qa||[]).filter(x=>x[1]).map(([q,a])=>`Q: ${q}\nA: ${a}`).join('\n\n'),e.reply||'']);
const wins=S.wins.map(w=>[w.date,w.t,w.area==='career'?'Work':'Life']);
const audit=S.auditHist.map(x=>[x.date,...AREAS.map(([k])=>x.s[k])]);
const wish=S.wish.map(w=>[w.added,w.n,w.p||'',addDays(w.added,30)]);
return {dashboard,goals,daily,loans,funds,budget,loanLog,people,visits,outings,journal,wins,audit,wish,areaNames:AREAS.map(a=>a[1]),partner:partner()};}

/* ---------- boot ---------- */
loadSync();
function syncFromHash(){try{const m=location.hash.match(/^#sync=(.+)$/);if(m){const u=decodeURIComponent(m[1]);history.replaceState(null,'',location.pathname);tab='coach';setTimeout(()=>{connectSync(u);render();},300);}}catch(e){}}
syncFromHash();window.addEventListener('hashchange',syncFromHash);
load();persist();render();if(SY.url)syncNow();
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(()=>{});}
if(navigator.storage&&navigator.storage.persist){navigator.storage.persist().catch(()=>{});}
}
