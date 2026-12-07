'use strict';
{
const VERSION='2.0.0';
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

const ROAD=[
{y:'2027',t:'Capitol Girl',d:'Foundation year. Crush the Staff Assistant job without letting it eat your life. Routines, one loan gone, real DC friends.'},
{y:'2028',t:'The move',d:'Chamber was built for 1 to 2 years. Start moving toward political analysis. Master\'s only if the ROI is clear or someone else pays. Law school not before early 2028, and only if paid for.'},
{y:'2029',t:'Go deeper',d:'Build a real specialty, maybe defense and national security. Next loan gone. Your DC circle feels like home.'},
{y:'2030',t:'Stack it',d:'Known for something at work. Savings that let you say no. Remote-friendly options mapped out in case they matter.'},
{y:'2031 to 32',t:'Brock is out',d:'His program ends around here, maybe early with SkillBridge. The target: DC fully set up, career and money, when he gets here.'}];

const FIXED=[{m:0,t:'Jan 6: first day at Chamber of Progress'},{m:4,t:'Brock graduates from Georgia Tech'},{m:5,t:'Brock\'s Navy program starts (June or July)'},{m:6,t:'Last month to fit in Brock visits before August'},{m:11,t:'Year-end: re-score the audit and write the 2028 plan'}];

const GRID=[
['Phone',['Charges outside the bedroom','No phone at the table','Phone down mid-conversation','Time limits on TikTok and Instagram','Grayscale after 9pm','A book in my bag','Clean out TikTok saves','Try a dumb phone weekend']],
['Sleep',['Same bedtime','Read instead of scroll','Bedding every 2 weeks','Pajama sets I feel good in','Alarm across the room','Up early, I\'m a morning person','No videos after 10','Room tidy every Sunday']],
['Body',['Morning stretch','Long walk','Mat workouts 2 to 3 times a week','8k steps most days','Walk after dinner','Water before coffee','Daylight before 10','Try one yoga class']],
['Skin and hair',['AM and PM face wash','Signature products only','Use it up first','Lotion every day','Dry brush on shower days','Heat protectant on hair','Wash and dry all the way','Nails painted']],
['CENTER'],
['Money',['Track every purchase','Monthly budget check','Log loan balances','Save $20 a week','30 day wishlist','No-spend weekend','Sell 10 things','Coffee made at home']],
['People',['Tier 1 check-ins','Brock date rhythm','A friend date every month','Remember birthdays','12 real letters','Call a grandparent','Host one dinner','Gift list all year']],
['DC life',['One new place a month','Free museums','Trivia night','Try a book club','Find a church home','Join a professional group','Take myself out','Read the weekly DC events lists']],
['Career',['Log a win every week','Events that run smooth','Leave work at work','One coffee chat a month','Build writing samples','Learn the policy area cold','Know who does analysis work','Plan the 2028 move']]];

const QBANK=['What did you avoid today, and what did avoiding it cost you?','If 2031 you watched today, what would she say?','Where did your phone win today? Name the exact moment.','Who did you actually talk to today, not text?','What did you buy or want today? Need, want, or makes you happy?','What would make tomorrow a 7 instead of a 5?','What boundary did you hold or drop at work today?','What are you pretending not to know right now?','What did you do today just for you?','When did you feel most like Capitol Girl today?','What is the smallest thing you can do tonight that tomorrow-you will thank you for?','What story are you telling yourself about making friends in DC? Is it true?','What drained you today, and was it worth it?','If a friend had your exact week, what would you tell her?','What is one thing in your space you are keeping out of guilt?','What did you eat today because you were bored, not hungry?','What are you proud of that nobody saw?','What is the next real step toward political analysis work, and when will you take it?','Where are you waiting for permission you do not need?','What would you do this weekend if you were not scared of doing it alone?','What does Brock need to hear from you this week? What do you need from him?','What did you say yes to that you meant no?','What did the rut want from you today, and did you give it?','What did you learn today that you want to remember in five years?','What are you comparing yourself to right now, and is it even real?','Which friend have you been meaning to call? Why haven\'t you?','If money was not scary, what would you look at first?','Which goal have you quietly given up on? Say it out loud.'];

const FLOWS={
weekly:{title:'Sunday reset',sub:'Plan the week, own the last one',horizon:'week',qs:()=>['Done list: what did you actually get done this week?','Where did your phone win this week? Be specific.','How many times did you leave your room for something that was not work or errands?','Money: anything you spent that you did not plan?','This week: your one outing, your Brock date, and the friend you are reaching out to.','What are you avoiding right now?']},
monthly:{title:'Monthly reflection',sub:'Re-score the audit, go deeper',horizon:'month',audit:true,qs:()=>['What changed this month that you are proud of?','What kept repeating that needs to stop?','Loans and budget: what did the numbers tell you?','Who did you get closer to this month? Who drifted?','Next month\'s one focus. Just one.']},
quarterly:{title:'Quarterly era review',sub:'Shift quarters, check the long plan',horizon:'quarter',qs:()=>{const q=quarter();return['This quarter\'s theme was "'+(q.theme||'the reset')+'". Did you live it? Prove it.','Look at your milestones for this quarter. What got done and what did not?','Still DC? Anything shifting with Brock, Charleston, or remote options?','Career: what did you build toward political analysis this quarter?','Master\'s or law school: any new information on ROI or someone paying?','What does next quarter\'s Capitol Girl do differently?'];}},
longview:{title:'The long view',sub:'2 to 5 years out',horizon:'year',qs:()=>['It is December 2031. Describe a normal Tuesday. Where, what job, who is around?','What has to be true by the end of 2028 for that Tuesday to happen?','What are you most afraid will go wrong? What would you do if it did?','What would you regret not trying in your twenties?']}};

const OUT=[['friend','Friend date'],['solo','Took myself out'],['new','New place'],['event','Event or group'],['church','Church']];

const G=(id,title,areas,why,metric,ms,habits)=>({id,title,areas,why,metric,habits:habits||[],ms:ms.map((t,i)=>({q:i+1,t,done:false}))});
const DEF={
v:2,started:'',
era:{name:'Capitol Girl',motto:'Out of the room. Phone down. Built to last.'},
audit:{appearance:5,health:3,career:7,finances:4,relationships:5,mindset:1,lifestyle:2},
auditHist:[{date:'2026-12-06',s:{appearance:5,health:3,career:7,finances:4,relationships:5,mindset:1,lifestyle:2}}],
nonneg:[{id:'am',t:'AM face wash and skincare, music on'},{id:'move',t:'Stretch or a long walk, 10 min minimum'},{id:'water',t:'Water before coffee'},{id:'coffee',t:'Coffee made at home'},{id:'body',t:'Lotion, dry brush on shower days'},{id:'pm',t:'PM face wash and skincare'},{id:'phone',t:'Phone out of bed an hour before sleep'},{id:'read',t:'Read or a puzzle before bed'}],
days:{},
goals:[
G('dc','Build a real DC life',['relationships','lifestyle','mindset'],'"I cannot stress enough finding people in DC."','outings',['Find one recurring thing: trivia, a book club, or a church','One DC friend you can text to hang last minute','A regular group you actually show up to','Host one dinner or event']),
G('phone','Phone down, book up',['mindset'],'"I used to not be able to put a book down and now I can\'t stop looking at my phone."','phone',['Phone charges outside the bedroom, app limits on','Try a dumb phone weekend','Decide: dumb phone or not','12 books read this year'],['phone','read']),
G('loan','Pay off the Fall 2026 Parent PLUS loan',['finances'],'"Paying off at least one of my school loans completely."','loan',['Budget set, monthly payment picked','Halfway paid','75% paid','Paid in full']),
G('safety','Build a safety net',['finances'],'"Backup money in case of an emergency, and saving for a car on the side."','safety',['Emergency fund started','$500 saved','$1,000 emergency fund done','Car fund started']),
G('body','Move every day',['health'],'"I do not work out and I am certainly not healthy."','move',['Stretch or walk daily, no thinking','Mat workouts 3 times a week','Try a yoga class or cheap gym','5 healthy dinners you actually like'],['move','water']),
G('glow','Glow routine on autopilot',['appearance'],'"Use up things I don\'t care about and be consistent with things I know work."','glow',['AM and PM face routine locked in','Hair routine: protect, wash, dry all the way','Body plan: lotion, dry brush, bumps fading','Signature products only, nothing viral'],['am','pm','body']),
G('career','Crush Chamber, keep my life',['career'],'"Not a ton of cries or crashouts, successful events, maybe a bonus, and it doesn\'t take over my whole life."','wins',['Set a log-off time and keep it','Run a big event well','Make the bonus case, start coffee chats','Write the 2028 move plan']),
G('brock','Long distance done right',['relationships'],'"Do my hardest to make my relationship with Brock work."','brock',['Visit 1 and the date rhythm going','Visits 2 and 3 before his program','New rhythm for training season','Holiday plans set together']),
G('friends','Keep my people close',['relationships'],'"Calling to check in, sending them videos, making sure we don\'t lose touch."','friends',['Every tier 1 friend reached','All their birthdays saved','6 real letters sent','See one school friend in person']),
G('home','Minimal home, need vs want',['lifestyle'],'"Very minimal, anti-junk, pro-declutter."','home',['Reset list done','Sell 5 things','The 30 day rule is automatic','Only things you need or love'])],
wins:[],
side:[{id:'g1',c:'Mind',t:'Read 12 books',n:12,k:0},{id:'g2',c:'Mind',t:'Learn 5 words a day'},{id:'g3',c:'Mind',t:'A museum every season',n:4,k:0},{id:'g5',c:'Body',t:'Walk 8k steps most days'},{id:'g7',c:'Body',t:'Same bedtime'},{id:'g9',c:'Body',t:'Learn one sport'},{id:'g10',c:'Body',t:'Daylight before 10am'},{id:'g11',c:'Body',t:'10 min walk after dinner'},{id:'g12',c:'Money',t:'Save $20 a week'},{id:'g14',c:'Money',t:'One no-spend weekend a month',n:12,k:0},{id:'g18',c:'Money',t:'Sell 10 things I don\'t use',n:10,k:0},{id:'g19',c:'Money',t:'Track every purchase'},{id:'g20',c:'People',t:'Call a grandparent weekly'},{id:'g23',c:'People',t:'Send 12 real letters',n:12,k:0},{id:'g25',c:'People',t:'Keep a gift list all year'},{id:'g27',c:'Life',t:'Take a solo trip',n:1,k:0},{id:'g28',c:'Life',t:'Learn to cook 5 new dishes',n:5,k:0},{id:'g29',c:'Life',t:'See a concert',n:1,k:0}],
lists:{
start:['Going for walks','Reading before bed, or paper sudoku and puzzles','Taking myself out once a month','Planning my week every Sunday','Stretching or exercising more'],
stop:['Scrolling an hour before sleep','Buying things I never use','Saying yes when I want to say no','Putting everything off','Checking my phone during conversations','Comparing my progress with others','Staying up late watching random videos','Wasting weekends doing nothing I enjoy','Staying in my room all night and weekend'],
learn:['How to manage my money','How to budget on a real paycheck','5 new dishes I actually like'],
experience:['A solo trip','A concert','One new place in DC every month','A museum every season','Trivia night','A book club'],
v_style:['A face routine I actually follow, morning and night','Healthy, shiny hair with no breakage','Smooth skin on my back and legs','Nails done','Pajama sets that make me feel put together'],
v_body:['Morning stretches','Long walks','Home mat workouts 2 to 3 times a week','Dinners I love that are good for me','Chocolate, gummies and chips as treats, not habits'],
v_career:['Events at Chamber that go great','A year-end bonus','Work stays at work','A clear path into political analysis'],
v_people:['Visits with Brock and a real date rhythm','DC friends I can call to do things','School friends who stay close'],
v_home:['A minimal apartment with only what I need or love','Candle warmer on','Coffee made at home','Fresh bedding every two weeks'],
dc:['Free Smithsonian museums','Trivia night','Try a book club','Painting, solo or with a friend','Find a Greek or Antiochian Orthodox parish','A young professionals group in policy','Weekly free events lists for DC']},
reset:[['Phone','Delete apps I don\'t use'],['Phone','Delete unwanted photos and videos'],['Phone','Move Google Photos into OneDrive, organized by date'],['Phone','Sort photos and videos into albums'],['Phone','Merge Spotify and YouTube Music playlists'],['Phone','Clean out email'],['Phone','Fix contact names, delete unused ones'],['Phone','Organize alarms'],['Phone','Clean TikTok drafts and saved videos'],['Phone','New wallpaper and photo reel'],['Phone','Set up Google Calendar and the reMarkable calendar'],['Phone','New Instagram look (maybe)'],['Home','Sweep and mop'],['Home','Wash clothes and bedding'],['Home','Clean surfaces'],['Home','Organize shelves'],['Home','Organize the closet'],['Home','Move-in: buy needs only, wants go on the 30 day list']].map(([g,t],i)=>({id:'r'+i,g,t,done:false})),
loans:[{id:'pf26',n:'Parent PLUS (Fall 2026)',bal:3760.90,start:3760.90,rate:9.07},{id:'pp25',n:'Parent PLUS (2025 to 2026)',bal:14532.97,start:14532.97,rate:8.94},{id:'du',n:'Direct Unsubsidized',bal:3807.57,start:3807.57,rate:6.52}],
loanAsOf:'2026-11-11',loanLog:[],
funds:[{id:'em',n:'Emergency fund',goal:1000,saved:0},{id:'car',n:'Car fund',goal:0,saved:0},{id:'xmas',n:'Christmas fund ($20 a week)',goal:1040,saved:0}],
budget:{takeHome:'',rent:'',plan:''},
wish:[],skipped:0,
people:[['Rachel',1],['Amelia',1],['Talia',1],['Marin',1],['Garrett',1],['Maggie',2],['Madeleine',2],['Ann',2],['Ailey',2],['Madison',2],['Leah',2],['Emory',2]].map(([n,t])=>({id:uid(),n,t,last:'',bday:''})),
brock:{visits:[{date:'',done:false},{date:'',done:false},{date:'',done:false}],weeks:{}},
outings:[],journal:[],
settings:{notif:'',lastBackup:''}};

const PROFILE=`About Zoe:
- Just graduated Georgia Tech (International Affairs, December 2026). Lives in DC.
- Starts as Staff Assistant at Chamber of Progress on January 6, 2027. Does a bit of everything, including events. The role is built for 1 to 2 years. Crushing it means: few cries or crashouts, events that go great, maybe a year-end bonus, and the job not taking over her life. Works from home part of the week, including Fridays.
- Next career move, around 2028: the political analysis world, maybe a firm like Cornerstone where she interned. Interests: defense, national security, government contracts. Law school only if an employer pays, not before early 2028. A master's only with clear ROI.
- Long distance with boyfriend Brock. He finishes at Georgia Tech in May 2027, then starts a 5 year Navy nuclear sub training program in June or July 2027. He hopes SkillBridge gets him out about half a year early and into DC. Her goals: visit at least 3 times before August 2027; while he is in school, a serious date every other week and a casual one in between. DC is the long-term goal. Charleston only came up as an option with him.
- Starting audit (Dec 2026): mindset 1, lifestyle 2, health 3, finances 4, appearance 5, relationships 5, career 7.
- Rut pattern: she scrolls or rots in bed, does not go to bed, skips errands. She snaps out when something jolts her or she notices the time. Phone is the big one. Considering a dumb phone.
- Health: does not work out yet. Minimum on a bad day is stretching or a long walk. Morning person. Does not run. Picky but open to most cuisines except Indian. Finds recipes on Recime and Instagram. Likes dark meat chicken and easy rice bowls. Weak spots: chocolate, gummies, salty chips.
- Money: two Parent PLUS loans and a Direct Unsubsidized loan. 2027 goal: pay off at least one loan completely, start an emergency fund, maybe a car fund. Has never budgeted.
- People: needs real DC friends so she does not only talk to Brock and get down when alone. Likes reading, painting, free museums, trivia. Open to book clubs and professional groups. Looking for a Greek or Antiochian Orthodox church. Wants to stay close with school friends.
- Lifestyle: minimal, anti-junk, pro-declutter. Learning need vs want vs makes me happy.`;
const RULES=`Be my coach for my 2027 "Capitol Girl" plan. Style: tough coach. Direct, honest, short sentences. Hold me to what I said I wanted. Call out avoidance, excuses and vague answers, and push for specifics with dates. Be clearly on my side, never mean or shaming. Casual and real, no corporate phrasing, no emojis, never use em dashes. Keep it under about 200 words unless I ask for more. Concrete next steps beat pep talk. Think in three horizons: today, 2027, and the next 2 to 5 years. If I describe something heavier than a rut, drop the tough act and point me to a real person or 988.

${PROFILE}`;

const LK='cg2-state';
let S=structuredClone(DEF),tab='today',gseg='map',lseg='money',editHabits=false,lastFlow=null;
function load(){try{const s=localStorage.getItem(LK);if(s){const d=JSON.parse(s);S=Object.assign(structuredClone(DEF),d);S.settings=Object.assign({},DEF.settings,d.settings||{});S.lists=Object.assign({},DEF.lists,d.lists||{});}}catch(e){}if(!S.started)S.started=today();}
let saveT=null;
function save(){try{localStorage.setItem(LK,JSON.stringify(S));}catch(e){toast('Could not save. Is storage full?');}clearTimeout(saveT);saveT=setTimeout(writeDigest,800);}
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
const target=()=>S.loans.reduce((a,b)=>a.bal<=b.bal?a:b);
const pmt=(P,rate,n)=>{const r=rate/1200;return P*r/(1-Math.pow(1+r,-n));};
const nper=(P,rate,pay)=>{const r=rate/1200;if(pay<=P*r)return Infinity;return Math.ceil(-Math.log(1-P*r/pay)/Math.log(1+r));};
const monthsOut=n=>{const d=new Date();d.setMonth(d.getMonth()+n);return MONTHS[d.getMonth()]+' '+d.getFullYear();};

const METRIC={
outings:()=>{const c=S.outings.length;return{p:c/36,l:`${c} of 36 outings logged (3 a month)`};},
phone:()=>{const r=habitRate(['phone','read']);return{p:r,l:`${pc(r)} of phone and reading habits hit, last 30 days`};},
loan:()=>{const l=S.loans.find(x=>x.id==='pf26')||target();const p=l.start?(l.start-l.bal)/l.start:0;return{p,l:`${money0(l.bal)} left of ${money0(l.start)}`};},
safety:()=>{const f=S.funds.find(x=>x.id==='em');const p=f&&f.goal?f.saved/f.goal:0;return{p,l:`${money0(f?f.saved:0)} of ${money0(f?f.goal:0)} emergency fund`};},
move:()=>{const r=habitRate(['move','water']);return{p:r,l:`${pc(r)} of movement habits hit, last 30 days`};},
glow:()=>{const r=habitRate(['am','pm','body']);return{p:r,l:`${pc(r)} of skin and body habits hit, last 30 days`};},
wins:()=>{const c=S.wins.length;return{p:c/48,l:`${c} wins logged. Aim for one a week.`};},
brock:()=>{const c=S.brock.visits.filter(v=>v.done).length;return{p:c/3,l:`${c} of 3 visits before August`};},
friends:()=>{const n=S.people.length;const ok=n-friendsDue().length;return{p:n?ok/n:0,l:`${ok} of ${n} friends caught up`};},
home:()=>{const d=S.reset.filter(x=>x.done).length;return{p:d/S.reset.length,l:`${d} of ${S.reset.length} reset items done`};}};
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
if([4,5,6,0].includes(dow)&&(!S.brock.weeks[wk]||(isToday&&(peek(k).x||[]).includes('brock')))){out.push({k:'brock',t:`Brock: ${isSerious(wk)?'serious':'casual'} date this week`,sub:isSerious(wk)?'Planned, on the calendar, show up like it matters':'Low key: watch something or call while you cook',tag:'Brock',special:'brock'});}
S.people.forEach(p=>{if(!p.bday)return;if(p.bday===mmdd)out.push({k:'bday:'+p.id,t:`${p.n}'s birthday today`,tag:'People',red:1});else if(addDays(k,3).slice(5)===p.bday)out.push({k:'bday3:'+p.id,t:`${p.n}'s birthday in 3 days`,sub:'Card, text, or gift',tag:'People'});});
S.wish.forEach(w=>{const unlock=addDays(w.added,30);if(unlock===k||(isToday&&unlock<k))out.push({k:'wish:'+w.id,t:`Decide on ${w.n}`,sub:'30 days are up. Still want it?',tag:'Money',act:'life',id:'money'});});
if(k<'2027-01-01'){const r=S.reset.find(x=>!x.done);if(r)out.push({k:'pre',t:'Pre-season: knock out one reset item',sub:`Next up: ${r.t}`,tag:'Home',act:'life',id:'home'});}
if(isToday){const dk=(peek(k).x||[]).find(x=>x.startsWith('friend:'));const dp=dk&&S.people.find(p=>'friend:'+p.id===dk);const f=dp?{p:dp}:friendsDue()[0];if(f)out.push({k:'friend:'+f.p.id,t:`Reach out to ${f.p.n}`,sub:dp?'Done today':f.p.last?`Last time: ${fmt(f.p.last)}`:'Not logged yet',tag:'People',special:'friend',pid:f.p.id});
if((dow===5||dow===6)&&!S.outings.some(o=>o.date>=wk))out.push({k:'out',t:'Get out of the room this weekend',sub:'Pick one from your DC ideas',tag:'Life',act:'life',id:'people'});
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
if(gseg==='map'){S.goals.forEach((g,gi)=>{const st=gstat(g);const hr=g.habits.length?habitRate(g.habits,7):null;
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
const items=[];FIXED.filter(f=>f.m===m).forEach(f=>items.push(`<li>${esc(f.t)}</li>`));
S.brock.visits.forEach((v,i)=>{if(v.date&&v.date.startsWith('2027-'+pad(m+1)))items.push(`<li class="${v.done?'done':''}">${fmt(v.date)}: Brock visit ${i+1}</li>`);});
S.people.forEach(p=>{if(p.bday&&+p.bday.slice(0,2)===m+1)items.push(`<li>${esc(p.n)}'s birthday, ${MONTHS[m].slice(0,3)} ${+p.bday.slice(3)}</li>`);});
if(m%3===2){const q=m/3|0;S.goals.forEach(g=>{const x=g.ms[q];items.push(`<li class="ms${x.done?' done':''}">${esc(x.t)}</li>`);});}
h+=`<div class="tm${m===cm?' now':''}"><span class="m">${MONTHS[m].slice(0,3)}</span><ul>${items.join('')||'<li class="mute">Room to breathe</li>'}</ul></div>`;}
const yr=Math.max(new Date().getFullYear(),2027);
h+=`</section><section class="blk"><div class="hd"><h2>Beyond 2027</h2><button class="btn sm" data-a="flow" data-id="longview">Long view</button></div><p class="mute small">A draft, not a contract. Revisit it every quarter.</p><ol class="tl">${ROAD.map(r=>`<li class="${r.y.startsWith(String(yr))?'now':''}"><span class="y">${r.y}</span><div><b>${esc(r.t)}</b>${esc(r.d)}</div></li>`).join('')}</ol></section>`;}
if(gseg==='vision'){h+=`<section class="blk"><h2>Vision board</h2><p class="mute small">Only things you actually want. Be specific.</p><div class="two">${listEd('v_style','Style and beauty')}${listEd('v_body','Body and wellness')}${listEd('v_career','Career and income')}${listEd('v_people','Relationships and social life')}${listEd('v_home','Home and lifestyle')}</div></section>`;
h+=`<section class="blk"><h2>One goal, 64 habits</h2><p class="mute small">The center is the goal. Each square is something it depends on. Tap one for its 8 habits.</p><div class="grid9">${GRID.map((g,i)=>g[0]==='CENTER'?`<button class="c" data-a="grid" data-i="${i}">${esc(S.era.name)}</button>`:`<button data-a="grid" data-i="${i}">${esc(g[0])}</button>`).join('')}</div></section>`;}
if(gseg==='side'){const done=S.side.filter(g=>g.n?g.k>=g.n:g.done).length;h+=`<section class="blk"><div class="hd"><h2>Side quests</h2><span class="ct">${done} of ${S.side.length}</span></div><p class="mute small">The tiny goals that don't need a whole ring.</p>`;
['Mind','Body','Money','People','Life'].forEach(c=>{const list=S.side.filter(g=>g.c===c);if(!list.length)return;h+=`<h3>${c}</h3>`;list.forEach(g=>{h+=g.n?`<div class="gl"><span>${esc(g.t)}</span><span class="cnt"><button data-a="gm" data-id="${g.id}" aria-label="Minus one">−</button><b>${g.k}/${g.n}</b><button data-a="gp" data-id="${g.id}" aria-label="Plus one">+</button></span></div>`:`<div class="gl"><button class="chk${g.done?' on':''}" data-a="side" data-id="${g.id}"><span class="box"></span><span class="tx">${esc(g.t)}</span></button></div>`;});});
h+=`</section>`;}
return h;}

function vLife(){let h=segBar(lseg,[['money','Money'],['people','People'],['home','Home and standards']],'lseg');
if(lseg==='money'){const L=S.loans,t=target(),total=L.reduce((s,l)=>s+l.bal,0),daily=L.reduce((s,l)=>s+l.bal*l.rate/36500,0);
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
if(lseg==='people'){const tk=today(),wk=weekStart(new Date()),ser=isSerious(wk),toProg=diff(tk,'2027-06-01'),nv=S.brock.visits.filter(v=>v.date&&v.date>=tk&&!v.done).sort((a,b)=>a.date<b.date?-1:1)[0];
h+=`<section class="blk"><h2>Brock</h2><div class="wk"><div><b>This week</b><p>${ser?'Serious date':'Casual date'}${S.brock.weeks[wk]?', done':''}</p></div><div><b>Next visit</b><p>${nv?`${fmt(nv.date)}, ${diff(tk,nv.date)} days`:'Not booked'}</p></div><div><b>Until his program</b><p>${toProg>0?`About ${toProg} days`:'Started'}</p></div></div><button class="chk${S.brock.weeks[wk]?' on':''}" data-a="bweek" style="margin-top:10px"><span class="box"></span><span class="tx">This week's date happened</span></button><h3>Visits before August</h3><p class="mute small">Goal: 3. You're home Fridays, so aim for long weekends.</p>`;
S.brock.visits.forEach((v,i)=>{h+=`<div class="fr"><button class="chk${v.done?' on':''}" data-a="visit" data-i="${i}" style="border:0;background:none;padding:0;width:auto"><span class="box"></span><span class="tx">Visit ${i+1}</span></button><input type="date" id="vd${i}" data-f="vdate" data-i="${i}" value="${esc(v.date)}" style="max-width:11em"></div>`;});
h+=`</section>`;const fd=friendsDue();
h+=`<section class="blk"><div class="hd"><h2>Keep in touch</h2><span class="ct">${fd.length} due</span></div><p class="mute small">Tier 1 every 2 weeks, tier 2 every 5. The docket hands you one a day. Add birthdays and they show up 3 days early.</p>`;
const rows=S.people.slice().sort((a,b)=>a.t-b.t||a.n.localeCompare(b.n));
[1,2].forEach(t=>{h+=`<h3>Tier ${t}</h3>`;rows.filter(p=>p.t===t).forEach(p=>{const over=p.last?diff(p.last,tk)-cad(t):1;h+=`<div class="fr"><span><b>${esc(p.n)}</b><small class="${over>=0?'due':''}">${p.last?'Last reached '+fmt(p.last)+(over>=0?', due':''):'Not logged yet, due'}${p.bday?`. Birthday ${MONTHS[+p.bday.slice(0,2)-1].slice(0,3)} ${+p.bday.slice(3)}`:''}</small></span><span class="row" style="margin:0"><button class="btn sm" data-a="reach" data-id="${p.id}">Reached</button><button class="btn sm" data-a="pedit" data-id="${p.id}">Edit</button></span></div>`;});});
h+=`<form class="add" id="fadd"><input id="fn" placeholder="Name" autocomplete="off"><select id="ft" style="max-width:7em"><option value="1">Tier 1</option><option value="2">Tier 2</option></select><button class="btn sm">Add</button></form></section>`;
const mo=S.outings.filter(o=>o.date.startsWith(tk.slice(0,7)));
h+=`<section class="blk"><h2>Out of the room</h2><p class="mute small">Monthly targets. Free counts.</p><div class="wk">${OUT.slice(0,3).map(([k,l])=>{const c=mo.filter(o=>o.type===k).length;return `<div><b>${l}</b><p>${c?c+' done':'Not yet'}</p></div>`;}).join('')}</div><form class="add" id="oadd" style="flex-wrap:wrap"><select id="ot" style="max-width:12em">${OUT.map(([k,l])=>`<option value="${k}">${l}</option>`).join('')}</select><input id="on" placeholder="Where or with who" autocomplete="off" style="min-width:10em"><button class="btn sm">Log it</button></form>`;
S.outings.slice(0,8).forEach(o=>{h+=`<div class="fr"><span>${esc((OUT.find(x=>x[0]===o.type)||[0,o.type])[1])}${o.note?': '+esc(o.note):''}<small>${fmt(o.date)}</small></span><button class="rm" data-a="outrm" data-id="${o.id}" aria-label="Remove">×</button></div>`;});
h+=`</section><section class="blk">${listEd('dc','DC ideas to try')}</section>`;}
if(lseg==='home'){const rd=S.reset.filter(x=>x.done).length;
h+=`<section class="blk"><div class="hd"><h2>The reset</h2><span class="ct">${rd} of ${S.reset.length}</span></div><div class="bar blue"><i style="width:${rd/S.reset.length*100}%"></i></div><p class="mute small">Pre-season and Q1. Feeds the minimal home goal.</p>`;
['Phone','Home'].forEach(g=>{h+=`<h3>${g}</h3><div class="checks">${S.reset.filter(x=>x.g===g).map(x=>`<button class="chk${x.done?' on':''}" data-a="reset" data-id="${x.id}"><span class="box"></span><span class="tx">${esc(x.t)}</span></button>`).join('')}</div>`;});
h+=`</section><section class="blk"><h2>Start, stop, learn</h2><div class="two">${listEd('start','Start')}${listEd('stop','Stop')}${listEd('learn','Learn')}${listEd('experience','Experience')}</div></section>`;
h+=`<section class="blk rules"><h2>Consumption rules</h2><p class="mute small">Theme: make it last.</p><div class="two"><div><h3>Clothes</h3><ul><li>Shop my closet first. Restyle before buying.</li><li>Buy only to fill a gap.</li><li>Everything goes on the 30 day wishlist.</li><li>Repeat outfits.</li></ul></div><div><h3>Beauty</h3><ul><li>Use it up before replacing.</li><li>No viral skincare. Signature products only.</li><li>Planned indulgences, like facials.</li></ul></div><div><h3>Mine</h3><ul><li>Wash bedding every 2 weeks.</li><li>Make my own coffee. No store coffee.</li><li>Pajama sets that make me feel put together.</li><li>Skincare with music.</li><li>Use the candle warmer.</li><li>Phone is a tool, not a hobby.</li></ul></div><div><h3>Coach adds</h3><ul><li>Chocolate, gummies and chips stay out of the grocery cart. Treats get planned, not grabbed.</li><li>The phone charges outside the bedroom.</li><li>One free thing out of the house every weekend.</li></ul></div></div></section>`;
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
<h3>Backup</h3><p class="small mute">Your data lives on this phone. Back it up monthly (the docket reminds you). ${S.settings.lastBackup?'Last backup: '+fmt(S.settings.lastBackup)+'.':'No backup yet.'}</p><div class="row"><button class="btn sm navy" data-a="backup">Download backup</button><button class="btn sm" data-a="import">Restore from file</button></div>
<p class="note">Capitol Girl ${VERSION}. <span id="persist"></span></p></section>`;
return h;}

function vStatus(){return '';}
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
Brock: ${isSerious(wk)?'serious':'casual'} date week, ${S.brock.weeks[wk]?'done':'not done yet'}. Visits: ${S.brock.visits.map(v=>(v.date||'no date')+(v.done?' (done)':'')).join(', ')}
Loans: ${S.loans.map(l=>`${l.n} ${money(l.bal)} at ${l.rate}%`).join('; ')}. Planned monthly payment: ${S.budget.plan||'not set'}
Savings: ${S.funds.map(f=>`${f.n} ${money0(f.saved)}${f.goal?' of '+money0(f.goal):''}`).join('; ')}
Take-home: ${S.budget.takeHome||'not set'}, rent: ${S.budget.rent||'not set'}`;}
const claudeUrl=t=>'https://claude.ai/new?q='+encodeURIComponent(t);
function openClaude(t){const u=claudeUrl(t);const w=window.open(u,'_blank','noopener');if(!w)location.href=u;}
function flowPrompt(e){const f=FLOWS[e.type];return RULES+'\n\n'+context()+`\n\nI just finished my ${f.title}. My answers:\n`+e.qa.map(([q,a])=>`Q: ${q}\nA: ${a||'(skipped)'}`).join('\n\n')+(e.audit?'\nNew audit scores: '+AREAS.map(([k,l])=>l+' '+e.audit[k]).join(', '):'')+`\n\nCoach me: a blunt two-sentence read of where I am, the one thing I'm avoiding or rationalizing (quote me), three specific commitments for the next ${f.horizon} with days or dates, and one question to sit with.`;}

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
case 'winrm':S.wins=S.wins.filter(w=>w.id!==id);save();render();break;
case 'savedq':{const v=(($('#dq')||{}).value||'').trim();if(!v)break;$('#dq').value='';S.journal.push({id:uid(),type:'daily',date:tk,ts:Date.now(),qa:[[QBANK[dayOfYear()%QBANK.length],v]]});save();render();break;}
case 'flow':openFlow(id);break;
case 'flowsave':flowSave(id);break;
case 'recoach':{const e=S.journal.find(x=>x.id===id);if(e)openClaude(flowPrompt(e));break;}
case 'paste':{const e=S.journal.find(x=>x.id===id);if(e)openCoachSheet(e,'Paste the coach\'s reply to keep it with your answers.');break;}
case 'savereply':{const e=S.journal.find(x=>x.id===id);if(e){e.reply=(($('#replyin')||{}).value||'').trim();save();closeSheet();render();toast('Saved to the record.');}break;}
case 'ask':{const v=(($('#askin')||{}).value||'').trim();if(!v){toast('Tell the coach what\'s going on first.');break;}openClaude(RULES+'\n\n'+context()+'\n\nHere\'s what\'s going on:\n'+v);break;}
case 'close':closeSheet();break;
case 'ms':{const g=S.goals[Number(b.dataset.g)],m=g.ms[Number(b.dataset.i)];m.done=!m.done;save();render();if(m.done)toast('Milestone down.');break;}
case 'grid':{const g=GRID[Number(b.dataset.i)];if(g[0]==='CENTER')openSheet(`<h2>${esc(S.era.name)}</h2><p class="qq">${esc(S.era.motto)}</p><p class="mute">Everything around this square feeds it. Focus areas this year: mindset, lifestyle, health.</p>`);else openSheet(`<h2>${esc(g[0])}</h2><ol class="steps">${g[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`);break;}
case 'lrm':S.lists[b.dataset.k].splice(Number(b.dataset.i),1);save();render();break;
case 'side':{const g=S.side.find(x=>x.id===id);g.done=!g.done;save();render();break;}
case 'gp':case 'gm':{const g=S.side.find(x=>x.id===id);g.k=Math.max(0,Math.min(g.n,g.k+(a==='gp'?1:-1)));save();render();break;}
case 'reset':{const x=S.reset.find(r=>r.id===id);x.done=!x.done;save();render();break;}
case 'loanlog':{const el=$('#lb-'+id),v=num(el.value);if(!(v>=0))break;const l=S.loans.find(x=>x.id===id);const was=l.bal;l.bal=v;S.loanAsOf=tk;S.loanLog.push({date:tk,id,bal:v});el.value='';const r=day(tk);if(tasksFor(tk).some(t=>t.k==='loanday')&&!r.x.includes('loanday'))r.x.push('loanday');save();render();toast(v<was?`Down ${money0(was-v)}. Keep going.`:'Logged.');break;}
case 'fundadd':{const el=$('#fa-'+id),v=num(el.value);if(!v)break;const f=S.funds.find(x=>x.id===id);f.saved=Math.max(0,Math.round((f.saved+v)*100)/100);el.value='';save();render();break;}
case 'wbuy':S.wish=S.wish.filter(w=>w.id!==id);save();render();break;
case 'wskip':{const w=S.wish.find(x=>x.id===id);S.skipped+=Number(w.p)||0;S.wish=S.wish.filter(x=>x.id!==id);save();render();toast('Money stays put.');break;}
case 'reach':{const p=S.people.find(x=>x.id===id);p.last=tk;const r=day(tk);const k='friend:'+id;if(tasksFor(tk).some(t=>t.k===k)&&!r.x.includes(k))r.x.push(k);save();render();break;}
case 'pedit':{const p=S.people.find(x=>x.id===id);openSheet(`<h2>${esc(p.n)}</h2><div class="fields"><label>Name<input id="pe-n" value="${esc(p.n)}"></label><label>Tier<select id="pe-t"><option value="1"${p.t===1?' selected':''}>Tier 1</option><option value="2"${p.t===2?' selected':''}>Tier 2</option></select></label><label>Birthday<input id="pe-b" type="date" value="${p.bday?'2027-'+p.bday:''}"></label></div><div class="row"><button class="btn navy" data-a="psave" data-id="${p.id}">Save</button><button class="btn" data-a="pdel" data-id="${p.id}">Remove</button></div>`);break;}
case 'psave':{const p=S.people.find(x=>x.id===id);p.n=$('#pe-n').value.trim()||p.n;p.t=Number($('#pe-t').value);const bd=$('#pe-b').value;p.bday=bd?bd.slice(5):'';save();closeSheet();render();break;}
case 'pdel':S.people=S.people.filter(x=>x.id!==id);save();closeSheet();render();break;
case 'bweek':{const wk=weekStart(new Date());S.brock.weeks[wk]=!S.brock.weeks[wk];save();render();break;}
case 'visit':{const v=S.brock.visits[Number(b.dataset.i)];v.done=!v.done;save();render();break;}
case 'outrm':S.outings=S.outings.filter(o=>o.id!==id);save();render();break;
case 'nnrm':S.nonneg=S.nonneg.filter(x=>x.id!==id);save();render();break;
case 'notif':enableNotif();break;
case 'backup':backup();break;
case 'import':$('#importf').click();break;
case 'doimport':if(pendingImport){S=Object.assign(structuredClone(DEF),pendingImport);pendingImport=null;save();closeSheet();render();toast('Restored.');}break;
}});
document.addEventListener('input',ev=>{const t=ev.target;if(t.id&&t.id.startsWith('au-')){const o=document.getElementById('auv-'+t.id.slice(3));if(o)o.textContent=t.value;}});
document.addEventListener('change',ev=>{const t=ev.target,f=t.dataset.f;if(!f)return;const v=t.value.trim();
if(f==='motto')S.era.motto=v||DEF.era.motto;else if(f==='eraname')S.era.name=v||DEF.era.name;
else if(f==='plan'||f==='takeHome'||f==='rent')S.budget[f]=v.replace(/[$,\s]/g,'');
else if(f==='fgoal'){const x=S.funds.find(z=>z.id===t.dataset.id);x.goal=num(v)||0;}
else if(f==='vdate')S.brock.visits[Number(t.dataset.i)].date=v;
save();render();});
document.addEventListener('submit',ev=>{ev.preventDefault();const fm=ev.target,tk=today();
if(fm.dataset.k){const inp=fm.querySelector('input'),v=inp.value.trim();if(!v)return;inp.value='';(S.lists[fm.dataset.k]=S.lists[fm.dataset.k]||[]).push(v);}
else if(fm.id==='nnadd'){const inp=$('#nnin'),v=inp.value.trim();if(!v)return;inp.value='';S.nonneg.push({id:uid(),t:v});}
else if(fm.id==='fadd'){const inp=$('#fn'),v=inp.value.trim();if(!v)return;inp.value='';S.people.push({id:uid(),n:v,t:Number($('#ft').value),last:'',bday:''});}
else if(fm.id==='oadd'){const inp=$('#on');S.outings.unshift({id:uid(),date:tk,type:$('#ot').value,note:inp.value.trim()});inp.value='';toast('Out of the room. Logged.');}
else if(fm.id==='wadd'){const n=$('#wn'),p=$('#wp'),v=n.value.trim();if(!v)return;S.wish.push({id:uid(),n:v,p:num(p.value)||0,added:tk});n.value='';p.value='';toast('On the list. Decide in 30 days.');}
else if(fm.id==='winadd'){const inp=$('#winin'),v=inp.value.trim();if(!v)return;inp.value='';S.wins.unshift({id:uid(),date:tk,t:v,area:$('#winarea').value});toast('Win logged.');}
else return;save();render();});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!$('#sheet').hidden)closeSheet();});
let lastDay=today();document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&today()!==lastDay){lastDay=today();render();writeDigest();}});

/* ---------- boot ---------- */
load();save();render();
if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(()=>{});}
if(navigator.storage&&navigator.storage.persist){navigator.storage.persist().catch(()=>{});}
}
