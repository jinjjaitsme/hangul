//CORE
const IN=[...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'],ME=[...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'],FI=['',...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
const IR=['g','kk','n','d','tt','r','m','b','pp','s','ss','','j','jj','ch','k','t','p','h'];
const MR=['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
const FR={'':'','ㄱ':'k','ㄴ':'n','ㄷ':'t','ㄹ':'l','ㅁ':'m','ㅂ':'p','ㅇ':'ng'};
function compose(i,m,f=''){const a=IN.indexOf(i),b=ME.indexOf(m),c=FI.indexOf(f);return(a<0||b<0||c<0)?'':String.fromCharCode(0xAC00+(a*21+b)*28+c)}
function romSyl(i,m,f=''){const a=IN.indexOf(i),b=ME.indexOf(m);return(a<0||b<0)?'':IR[a]+MR[b]+(FR[f]??'')}
function shuffle(a){const r=a.slice();for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}
function options(correct,pool,n=4){const o=shuffle([...new Set(pool.filter(x=>x!==correct))]).slice(0,n-1);return shuffle([correct,...o])}
const DAY=864e5,STEPS=[0,1,3,7,21];
function grade(c,good,now){c=c||{box:0,due:0};const box=good?Math.min(4,c.box+1):0;return{box,due:now+(good?STEPS[box]*DAY:6e4)}}
const CONS=[['ㄱ','g / k'],['ㄴ','n'],['ㄷ','d / t'],['ㄹ','r / l'],['ㅁ','m'],['ㅂ','b / p'],['ㅅ','s'],['ㅇ','silent / ng'],['ㅈ','j'],['ㅊ','ch'],['ㅋ','k'],['ㅌ','t'],['ㅍ','p'],['ㅎ','h'],['ㄲ','kk'],['ㄸ','tt'],['ㅃ','pp'],['ㅆ','ss'],['ㅉ','jj']];
const VOWS=[['ㅏ','a'],['ㅑ','ya'],['ㅓ','eo'],['ㅕ','yeo'],['ㅗ','o'],['ㅛ','yo'],['ㅜ','u'],['ㅠ','yu'],['ㅡ','eu'],['ㅣ','i'],['ㅐ','ae'],['ㅔ','e'],['ㅘ','wa'],['ㅝ','wo'],['ㅢ','ui']];
const V=[['안녕하세요','annyeonghaseyo','hello'],['감사합니다','gamsahamnida','thank you'],['네','ne','yes'],['아니요','aniyo','no'],['죄송합니다','joesonghamnida','I am sorry'],['괜찮아요','gwaenchanayo','it is okay'],['도와주세요','dowajuseyo','please help me'],['안녕히 가세요','annyeonghi gaseyo','goodbye (to one leaving)'],['천천히','cheoncheonhi','slowly'],['얼마예요','eolmayeyo','how much is it'],['이름','ireum','name'],['물','mul','water'],['밥','bap','rice, meal'],['커피','keopi','coffee'],['맛있다','masitda','to be delicious'],['학교','hakgyo','school'],['학생','haksaeng','student'],['공부','gongbu','study'],['친구','chingu','friend'],['사람','saram','person'],['엄마','eomma','mom'],['아빠','appa','dad'],['집','jip','house'],['책','chaek','book'],['지하철','jihacheol','subway'],['화장실','hwajangsil','toilet'],['오늘','oneul','today'],['내일','naeil','tomorrow'],['어디','eodi','where'],['뭐','mwo','what'],['하나','hana','one'],['둘','dul','two'],['셋','set','three'],['고양이','goyangi','cat'],['강아지','gangaji','puppy'],['한국','hanguk','Korea'],['사랑','sarang','love'],['좋아요','joayo','I like it / good'],['보고 싶다','bogo sipda','to miss someone'],['잘 먹겠습니다','jal meokgetseumnida','thank you for the meal']];
//ENDCORE
const $=s=>document.querySelector(s);
let S={srs:{},best:0,theme:''};
try{S=Object.assign(S,JSON.parse(localStorage.getItem('hangeul-studio')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('hangeul-studio',JSON.stringify(S))}catch(e){}};
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
function speak(t){
  if(!('speechSynthesis' in window)){toast('Audio is not supported in this browser.');return}
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=.8;
    const v=speechSynthesis.getVoices().find(v=>/^ko/i.test(v.lang.replace('_','-')));
    if(v)u.voice=v;else if(speechSynthesis.getVoices().length)toast('No Korean voice installed on this device.');
    speechSynthesis.speak(u)}catch(e){toast('Audio failed to play.')}}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TABS=[['alpha','Alphabet'],['build','Syllable builder'],['cards','Flashcards'],['quiz','Quiz'],['guide','Guide']];
let tab='alpha';
function renderTabs(){$('#tabs').innerHTML=TABS.map(([k,n])=>`<button role="tab" aria-selected="${k===tab}" data-t="${k}">${n}</button>`).join('')}
let viewId=0;
function go(t){viewId++;tab=t;try{history.replaceState(null,'','#'+t)}catch(e){}renderTabs();({alpha,build,cards,quiz,guide})[t]()}
$('#tabs').onclick=e=>{const b=e.target.closest('[data-t]');if(b)go(b.dataset.t)};
function applyTheme(){if(S.theme)document.documentElement.dataset.theme=S.theme;else delete document.documentElement.dataset.theme}
$('#theme').onclick=()=>{const dark=document.documentElement.dataset.theme?document.documentElement.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;S.theme=dark?'light':'dark';applyTheme();save()};
$('#reset').onclick=()=>{if($('#reset').dataset.arm){S.srs={};S.best=0;save();$('#reset').textContent='Reset progress';delete $('#reset').dataset.arm;toast('Progress cleared.');go(tab)}else{$('#reset').dataset.arm=1;$('#reset').textContent='Tap again to confirm';setTimeout(()=>{delete $('#reset').dataset.arm;$('#reset').textContent='Reset progress'},3000)}};

function alpha(){
  const t=(c,h,say,sample)=>`<button class="tile" data-say="${say}"><span class="kr">${c}</span><small>${h}</small>${sample?`<small>${sample}</small>`:''}</button>`;
  $('#view').innerHTML=`<h2>The Hangul alphabet</h2><p class="sub">Tap any tile to hear it. Consonants are shown with the vowel ㅏ so you can hear them as a syllable.</p>
  <div class="lab">Consonants</div><div class="grid">${CONS.map(([c,h])=>{const s=compose(c,'ㅏ');return t(c,h,s,s+' '+romSyl(c,'ㅏ'))}).join('')}</div>
  <div class="lab">Vowels</div><div class="grid">${VOWS.map(([c,h])=>{const s=compose('ㅇ',c);return t(c,h,s,s)}).join('')}</div>`;
  $('#view').onclick=e=>{const b=e.target.closest('[data-say]');if(b)speak(b.dataset.say)};
}

function build(){
  let i='ㅎ',m='ㅏ',f='ㄴ';
  const ini=[...'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎㄲㄸㅃㅆㅉ'],fin=['',...'ㄱㄴㄷㄹㅁㅂㅇ'];
  const chips=(arr,sel,k)=>arr.map(x=>`<button class="chip kr" data-k="${k}" data-v="${x}" aria-pressed="${x===sel}" ${x===''?'aria-label="no final consonant"':''}>${x||'∅'}</button>`).join('');
  const draw=()=>{
    const s=compose(i,m,f);
    $('#view').innerHTML=`<div class="hero"><div class="big kr" id="syl">${s}</div><div class="rom">${romSyl(i,m,f)}</div><button class="btn" data-say="${s}">Listen</button></div>
    <div class="lab">Starting consonant</div><div class="row">${chips(ini,i,'i')}</div>
    <div class="lab">Vowel</div><div class="row">${chips(ME,m,'m')}</div>
    <div class="lab">Final consonant (batchim)</div><div class="row">${chips(fin,f,'f')}</div>
    <p class="sub">A syllable is a block: starting consonant, vowel, and an optional final consonant. ㅇ at the start is silent, so 아 is just “a”. Romanization here is simplified; real pronunciation shifts between neighbouring sounds.</p>`;
  };
  draw();
  $('#view').onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.say)return speak(b.dataset.say);
    const {k,v}=b.dataset;if(k==='i')i=v;if(k==='m')m=v;if(k==='f')f=v;draw();
    const n=$(`[data-k="${k}"][aria-pressed="true"]`);if(n)n.focus()};
}

function cards(){
  const now=Date.now();
  let q=shuffle(V.filter(w=>(S.srs[w[0]]?.due||0)<=now)),shown=false;
  const known=V.filter(w=>(S.srs[w[0]]?.box||0)>=3).length;
  const draw=()=>{
    if(!q.length){const next=Math.min(...V.map(w=>S.srs[w[0]]?.due||Infinity));
      $('#view').innerHTML=`<h2>All caught up</h2><p class="sub">${known} of ${V.length} words are well known. ${isFinite(next)?'Next review: '+new Date(next).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})+'.':''} Try a quiz in the meantime.</p><div class="acts" style="justify-content:flex-start"><button class="btn" data-go="quiz">Take a quiz</button></div>`;return}
    const [k,r,e]=q[0];
    $('#view').innerHTML=`<p class="stat"><span>${q.length} to review</span><span>${known} / ${V.length} well known</span></p>
    <button class="card" id="flip" aria-label="Flip card"><span class="kr">${esc(k)}</span>${shown?`<span class="rom">${esc(r)}</span><span style="font-size:1.4rem">${esc(e)}</span>`:'<span class="rom">Tap or press Space to reveal</span>'}</button>
    <div class="acts"><button class="btn alt" data-say="${esc(k)}">Listen</button>${shown?'<button class="btn bad" data-g="0">Again</button><button class="btn" data-g="1">Got it</button>':''}</div>`;
  };
  draw();
  $('#view').onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.go)return go(b.dataset.go);
    if(b.dataset.say)return speak(b.dataset.say);
    if(b.id==='flip'){shown=!shown;if(shown&&q[0])speak(q[0][0]);return draw()}
    if(b.dataset.g!==undefined&&q.length&&shown){const c=q.shift(),good=b.dataset.g==='1';S.srs[c[0]]=grade(S.srs[c[0]],good,Date.now());save();if(!good)q.push(c);shown=false;draw()}};
  cards.key=e=>{if(e.target.tagName==='BUTTON')return;if(e.code==='Space'&&$('#flip')){e.preventDefault();$('#flip').click()}};
}

function quiz(){
  const modes={sound:'Letter → sound',letter:'Sound → letter',vocab:'Word → meaning',rev:'Meaning → word'};
  const all=[...CONS,...VOWS];
  const mk=m=>{
    if(m==='sound')return shuffle(all).slice(0,10).map(([c,h])=>({q:c,a:h,pool:all.map(x=>x[1]),kr:1}));
    if(m==='letter')return shuffle(all).slice(0,10).map(([c,h])=>({q:h,a:c,pool:all.filter(x=>x[1]!==h).map(x=>x[0]),kr:1,ans:1}));
    if(m==='vocab')return shuffle(V).slice(0,10).map(w=>({q:w[0],a:w[2],pool:V.map(x=>x[2]),kr:1,say:w[0]}));
    return shuffle(V).slice(0,10).map(w=>({q:w[2],a:w[0],pool:V.map(x=>x[0]),ans:1,say:w[0]}));
  };
  const menu=()=>{$('#view').innerHTML=`<h2>Quiz</h2><p class="sub">Ten questions per round. Keys 1–4 pick an answer. Best streak: ${S.best}.</p><div class="opts">${Object.entries(modes).map(([k,n])=>`<button class="opt" data-m="${k}">${n}</button>`).join('')}</div>`};
  let Q,n,score,streak,locked;
  const ask=()=>{
    if(n>=Q.length){S.best=Math.max(S.best,streak);save();
      $('#view').innerHTML=`<div class="hero"><div class="big kr">${score}/${Q.length}</div><p class="rom">${score>=9?'Excellent.':score>=6?'Good progress.':'Keep practising, the alphabet comes fast.'}</p><button class="btn" data-m="${Q.mode}">Play again</button> <button class="btn alt" data-menu="1">Change mode</button></div>`;return}
    const c=Q[n],o=options(c.a,c.pool);locked=false;
    $('#view').innerHTML=`<div class="bar"><i style="width:${n/Q.length*100}%"></i></div><p class="stat"><span>Question ${n+1} of ${Q.length}</span><span>Streak ${streak}</span></p>
    <div class="q ${c.kr?'kr':''}">${esc(c.q)}</div><div class="opts">${o.map((x,i)=>`<button class="opt ${c.ans?'kr':''}" data-a="${esc(x)}">${i+1}. ${esc(x)}</button>`).join('')}</div>`;
  };
  const pick=b=>{if(locked)return;locked=true;const c=Q[n],right=b.dataset.a===c.a;
    b.classList.add(right?'ok':'no');if(!right)document.querySelectorAll('.opt').forEach(x=>{if(x.dataset.a===c.a)x.classList.add('ok')});
    if(right){score++;streak++}else streak=0;
    S.best=Math.max(S.best,streak);if(c.say)speak(c.say);n++;const id=viewId;setTimeout(()=>{if(id===viewId)ask()},right?700:1500)};
  menu();
  $('#view').onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.menu)return menu();
    if(b.dataset.m){Q=mk(b.dataset.m);Q.mode=b.dataset.m;n=0;score=0;streak=0;return ask()}
    if(b.dataset.a!==undefined)pick(b)};
  quiz.key=e=>{if(/^[1-4]$/.test(e.key)){const o=document.querySelectorAll('.opt[data-a]')[e.key-1];if(o)o.click()}};
}

function guide(){
  const N=[['Hangul is a designed alphabet','King Sejong’s scholars created it in 1443 and it was promulgated in 1446. It has 14 basic consonants and 10 basic vowels; the doubled and combined letters bring the total to 40. Consonant shapes mimic the mouth or tongue when making the sound.'],
  ['Syllables are blocks','Letters are stacked into square syllables. Vowels like ㅏ ㅣ sit to the right, ㅗ ㅜ ㅡ sit underneath.'],
  ['Word order is subject, object, verb','“저는 커피를 마셔요” is literally “I coffee drink”. The verb always comes last.'],
  ['Particles mark roles','은/는 marks the topic, 이/가 the subject, 을/를 the object, 에 a place or time, 에서 where an action happens.'],
  ['Politeness levels','Use the -요 ending (해요, 가요) in daily speech with strangers. -습니다 (합니다) is formal. Drop both only with close friends or younger people.'],
  ['Study plan that works','Learn the alphabet in 2–3 days using the Alphabet and Builder tabs. Then review 10 new words a day with flashcards, and quiz yourself in short sessions. Sentences and listening practice come after that.']];
  $('#view').innerHTML=`<h2>Guide</h2><p class="sub">The few ideas that make Korean click.</p>${N.map(([h,p])=>`<div class="note"><b>${h}</b>${p}</div>`).join('')}`;
}
document.addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea'))return;if(tab==='cards'&&cards.key)cards.key(e);if(tab==='quiz'&&quiz.key)quiz.key(e)});
if('speechSynthesis' in window)speechSynthesis.onvoiceschanged=()=>{};
applyTheme();
const h=location.hash.slice(1);go(TABS.some(t=>t[0]===h)?h:'alpha');
