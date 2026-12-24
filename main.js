const $=s=>document.getElementById(s),app=$('app'),icons={
book:'M12 6C8 3 5 4 2 4v15c3-1 6-1 10 1 4-2 7-2 10-1V4c-3 0-6-1-10 2v14',
quiz:'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 14l3 3 5-6',
cards:'M4 16L1 7l13-5 1 3M5 9l15-3 3 13-15 3z',
save:'M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1z',
moon:'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z',
sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0',
star:'M12 2l3 6 7 1-5 5 1.2 7L12 18l-6.2 3L7 14 2 9l7-1z',
orn:'M12 1l3 5 5-2-2 5 5 3-5 3 2 5-5-2-3 5-3-5-5 2 2-5-5-3 5-3-2-5 5 2z',
right:'M4 12h16m-7-7 7 7-7 7',left:'M20 12H4m7-7-7 7 7 7',check:'M3 12l6 6L21 6',
find:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6',
pen:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4',
oral:'M3 9v6m4-10v14m5-17v20m5-16v12m4-9v6',user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a8 6 0 0 1 16 0v2',
lang:'M2 5h12M8 2v3M5 9q2 5 8 7M12 5Q10 14 3 17m10 4 4.5-12L22 21m-7-4h5',ask:'M21 11a9 9 0 0 1-12 9l-6 1 1-6a9 9 0 1 1 17-4M10 8a2 2 0 1 1 3 2l-1 1v1m0 3v.1',
mix:'M3 6h3c6 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3M14 9q2-3 4-3h3m-3 3 3-3-3-3'
};
const I=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`,esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;'),btn=(t,cmd,cl='')=>`<button class="btn ${cl}" onclick="${cmd}">${t}</button>`,ico=(k,t,cmd,on=false)=>`<button aria-label="${t}" title="${t}" class="icon ${on?'on':''}" onclick="${cmd}">${I(k)}</button>`,norm=s=>s.toLowerCase().normalize('NFC').replace(/[\u064b-\u065f\u0670ـﷺ]/g,'').replace(/[إأآٱ]/g,'ا').replace(/[‘’']/g,'').replace(/[^а-яёa-z0-9\u0621-\u064a]+/g,' ').trim(),clean=s=>s.replace(/[.،؟!«»:؛،()]/g,''),pick=a=>a[Math.floor(Math.random()*a.length)],shuffle=a=>{a=[...a];for(let j=a.length-1;j>0;j--){let i=Math.floor(Math.random()*(j+1));[a[i],a[j]]=[a[j],a[i]]}return a},ch=n=>C[n-46],hd=n=>H[n-126];
let state={saved:[],done:[],mine:[],know:[],passed:[],dark:false},mode='all',section=0,search='',route='',tip=$('tip'),timeout;
try{Object.assign(state,JSON.parse(localStorage.matn1||'{}'))}catch{}
function persist(){try{localStorage.matn1=JSON.stringify(state)}catch{notify('Хранилище браузера недоступно')}}
function notify(t){clearTimeout(timeout);$('toast').hidden=false;$('toast').textContent=t;timeout=setTimeout(()=>$('toast').hidden=true,2100)}
function toggle(key,n){let a=state[key];if(a.includes(n))a.splice(a.indexOf(n),1);else a.push(n);persist()}
const sections=[[46,'Нрав и сердце'],[70,'Власть и ответственность'],[76,'Этикет общения'],[92,'Еда и питьё'],[106,'Одежда'],[115,'Сон и собрания'],[119,'Приветствие'],[132,'Посещение больного и похороны']];
const allWords={};
function tokens(h,key,s){h.tokens=s.split(/\s+/).map((w,i)=>{let g=h.gl[i],word={id:key+'_'+i,w,ar:clean(w),gl:g.replace(/^\*/,''),hard:g[0]==='*',c:h.c||h.id,h:h.c?h.id:null};allWords[word.id]=word;return word})}
H.forEach(h=>tokens(h,'h'+h.id,h.ar));C.forEach(c=>{c.hs=H.filter(h=>h.c===c.id);c.important=c.hs.filter(h=>h.mem);c.group=sections.filter(x=>x[0]<=c.id).at(-1)[0];if(c.q)tokens(c,'a'+c.id,c.q);c.index=norm([c.title,c.ar,c.q,c.translation,...c.hs.flatMap(h=>[h.ar,h.nr,h.na,h.ru,h.sh])].join(' '))})
const mark=n=>ico('save',state.saved.includes(n)?'Убрать из закладок':'Добавить в закладки',`saveMark(${n},this)`,state.saved.includes(n));
function saveMark(n,b){toggle('saved',n);if(route==='saved')refreshCatalog();else b.outerHTML=mark(n);notify(state.saved.includes(n)?'Глава в закладках':'Закладка удалена')}
function theme(){state.dark=!state.dark;persist();header()}
function header(){document.documentElement.classList.toggle('dark',state.dark);$('nav').innerHTML=[['home','book','Главы'],['practice','quiz','Практика'],['cards','cards','Карточки']].map(([r,k,t])=>`<a href="#${r}" class="${r===(route==='read'?'home':route)?'on':''}">${I(k)}${t}</a>`).join('');$('icons').innerHTML=ico('save','Закладки',"location.hash='saved'",route==='saved')+'<i></i>'+ico(state.dark?'sun':'moon','Сменить тему','theme()')}
const back=(where='home',title='Все главы')=>`<a class="tiny" href="#${where}">${I('left')}${title}</a>`,tag=`<span class="chip star">${I('star')} Наизусть</span>`,empty=t=>`<div class="empty">${t}<br>${btn('Ко всем главам',`resetList()`)}</div>`;
function resetList(){mode='all';search='';section=0;if(route==='home')home();else location.hash='home'}
function home(){
let saved=route==='saved';
app.innerHTML=`${saved?back():`<section class="hero"><div class="label">${I('orn')} Подготовка к экзамену</div><h1>Изучение хадисов</h1><p>98 глав<i></i>166 хадисов<i></i>43 наизусть</p><a class="btn" href="#read/${state.last||46}">${state.last?'Продолжить':'Начать изучение'} ${I('right')}</a></section>`}
<div class="split heading"><div class="row"><h2>${saved?'Закладки':'Главы книги'}</h2><span id="count" class="count"></span></div><label class="search">${I('find')}<input type="search" aria-label="Поиск" oninput="search=this.value;refreshCatalog()" value="${esc(search)}" placeholder="Поиск по главе, хадису или слову"></label></div>
<div class="filters" id="filters"></div><div class="grid" id="list"></div>`;refreshCatalog()}
function refreshCatalog(){
let needle=norm(search),result=C.filter(c=>(route!=='saved'||state.saved.includes(c.id))&&(!section||c.group===section)&&(mode==='all'||mode==='mem'&&c.important.length||mode==='q'&&c.q||mode==='done'&&c.hs.every(h=>state.done.includes(h.id)))&&(!needle||(/^\d+$/.test(needle)?c.id===+needle||c.hs.some(h=>h.id===+needle):c.index.includes(needle))));
$('count').textContent=result.length;$('filters').innerHTML=[['all','Все главы'],['mem','Наизусть','star'],['q','С аятами','book'],['done','Изучено','check']].map(([m,t,k])=>`<button class="tab ${m===mode?'on':''}" onclick="mode='${m}';refreshCatalog()">${k?I(k):''}${t}</button>`).join('')+`<select class="sort" aria-label="Раздел" onchange="section=+this.value;refreshCatalog()"><option value="0">Все разделы</option>${sections.map(([i,t])=>`<option value="${i}" ${i===section?'selected':''}>${t}</option>`).join('')}</select>`;
$('list').innerHTML=result.map(c=>{let n=c.hs.length,d=c.hs.filter(h=>state.done.includes(h.id)).length;return `<section class="chapter"><div class="row"><span class="chip">Глава ${c.id}</span>${c.important.length?tag:''}</div><a href="#read/${c.id}${c.hs.some(h=>h.id===+needle)?'/'+needle:''}"><h3>${c.title}</h3></a><p class="ar" lang="ar">${c.ar}</p><div class="meta">${I('book')}${n} хадис${n===1?'':n<=4?'а':'ов'} · № ${c.start}${n>1?'–'+c.hs.at(-1).id:''}${d?`<b class="good">✓ ${d}/${n}</b>`:''}${I('right')}</div>${mark(c.id)}</section>`}).join('')||empty(route==='saved'&&!state.saved.length?'Сохраняй главы значком закладки.':'Глав не найдено. Попробуй убрать фильтр.')}
function hide(){tip.hidden=true;document.querySelector('.active')?.classList.remove('active')}
function showTip(el){
if(!el)return;hide();let w=allWords[el.dataset.word];if(!w)return;el.classList.add('active');tip.hidden=false;
tip.innerHTML=`${w.gl}<button onclick="personal('${w.id}')">${state.mine.includes(w.id)?'✓ Убрать из своих':'+ В мои карточки'}</button>`;
let b=el.getBoundingClientRect();tip.style.left=Math.max(9,Math.min(innerWidth-tip.offsetWidth-9,b.left+b.width/2-tip.offsetWidth/2))+'px';tip.style.top=(b.top>tip.offsetHeight+80?b.top-tip.offsetHeight-9:b.bottom+9)+'px'}
function personal(id){toggle('mine',id);hide();notify(state.mine.includes(id)?'Добавлено в «Мои слова»':'Убрано из своих слов')}
app.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'&&e.target.dataset.word)showTip(e.target)})
app.addEventListener('focusin',e=>{if(e.target.dataset.word)showTip(e.target)})
document.addEventListener('click',e=>{if(e.target.dataset.word)showTip(e.target);else if(!tip.contains(e.target))hide()})
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||tip.hidden||e.target.dataset.word||tip.contains(e.target))return;let b=document.querySelector('.active')?.getBoundingClientRect();if(!b||e.clientX<b.left-65||e.clientX>b.right+65||e.clientY<b.top-95||e.clientY>b.bottom+95)hide()})
window.addEventListener('scroll',hide,{passive:true});window.addEventListener('resize',hide)
function textAr(h){return `<div class="ar text" lang="ar">${h.tokens.map(w=>w.w==='۝'||w.w.includes('ﷺ')?w.w:`<span tabindex="0" data-word="${w.id}">${w.w}</span>`).join(' ')}</div>`}
const vocab=h=>{let words=h.tokens.filter(w=>w.hard);return words.length?`<details><summary>Сложные слова · ${words.length}</summary><div class="vocab">${words.map(w=>`<div class="entry"><span class="ar" lang="ar">${w.ar}</span><span>${w.gl}</span><button aria-label="В мои карточки" onclick="personal('${w.id}')">${I('cards')}</button></div>`).join('')}</div><a class="tiny" href="#cards/${h.c?'h':'a'}${h.id}">${I('cards')} Учить эти слова</a></details>`:''};
const narrator=h=>`<div class="narr">Передатчик · ${h.nr} <span class="ar" lang="ar">${h.na}</span></div>`,meaning=h=>`<p class="para">${h.ru}</p><div class="explain"><h3>Краткий шарх</h3><p class="para">${h.sh}</p></div>`;
function doneBtn(n){return btn(state.done.includes(n)?I('check')+' Изучено':'Отметить изученным',`toggle('done',${n});this.outerHTML=doneBtn(${n})`,state.done.includes(n)?'good':'')}
function read(c,n){
state.last=c.id;persist();
app.innerHTML=`<div class="narrow"><div class="split">${back()}${mark(c.id)}</div><div class="intro"><span class="label">Глава ${c.id}</span><h1>${c.title}</h1><p class="ar" lang="ar">${c.ar}</p></div>
<p class="muted">Наведи курсор или нажми на арабское слово, чтобы увидеть перевод и добавить его в карточки.</p>
<div class="row sub">${c.hs.map(h=>`<button class="tab" onclick="$('h${h.id}').scrollIntoView()">${h.mem?I('star'):''} № ${h.id}</button>`).join('')}<a class="tab" href="#cards/c${c.id}">${I('cards')} Слова главы</a></div>
${c.q?`<section class="panel ayah"><div class="split"><div class="label">Коран · ${c.ref}</div><a href="#practice/verse/${c.id}" class="tiny">${I('quiz')} Повторить аят</a></div>${textAr(c)}<p class="para">${c.translation}</p>${vocab(c)}</section>`:''}
${c.hs.map(h=>`<article id="h${h.id}" class="panel"><div class="split"><div class="row"><h3>Хадис № ${h.id}</h3>${h.mem?tag:''}</div>${h.mem?`<a class="tiny" href="#practice/oral/${h.id}">${I('quiz')} Наизусть</a>`:''}</div>${narrator(h)}${textAr(h)}<h3>Перевод</h3>${meaning(h)}${vocab(h)}
<p class="source">${h.src} · <a target="_blank" rel="noopener" href="${h.url}">Сопоставить с источником ↗</a></p><div class="split">${doneBtn(h.id)}<a class="tiny" href="#practice/meaning/${h.id}">Вопрос по смыслу ${I('right')}</a></div></article>`).join('')}
<div class="split">${c.id>46?`<a class="btn" href="#read/${c.id-1}">${I('left')} Глава ${c.id-1}</a>`:''}${back()}${c.id<143?`<a class="btn primary" href="#read/${c.id+1}">Глава ${c.id+1} ${I('right')}</a>`:''}</div></div>`;
if(n)$('h'+n)?.scrollIntoView()
}
const M={
oral:['oral','Рассказать наизусть','Назови передатчика и прочитай матн по памяти.'],
gap:['pen','Пропущенное слово','Впиши пропущенное слово на арабском.'],
end:['book','Продолжить хадис','Допиши продолжение от указанного места.'],
name:['user','Кто передал?','Прочитай матн и выбери имя передатчика.'],
verse:['orn','Аяты по главам','Вспомни фрагмент Корана по названию главы.'],
translate:['lang','Перевести хадис','Переведи арабский текст, затем сравни с переводом.'],
meaning:['ask','Вопросы по смыслу','Ответь своими словами и сверься с шархом.']
};
let test,deck;
const pool=k=>k==='verse'?C.filter(c=>c.q):['translate','meaning'].includes(k)?H:H.filter(h=>h.mem);
const progress=(d,n)=>`<div class="track"><div style="width:${100*d/n}%"></div></div>`;
function practice(){
app.innerHTML=`<div class="intro"><span class="label">Подготовка к экзамену</span><h1>Практика</h1><p>Выбери формат. Внутри можно открыть конкретный номер или перемешать задания.</p></div><div class="grid">${Object.entries(M).map(([k,[i,t,d]])=>{let a=pool(k),v=a.filter(h=>state.passed.includes(k+h.id)).length;return `<a class="mode" href="#practice/${k}"><span>${I(i)}</span><h3>${t}</h3><p>${d}</p><b>${v} из ${a.length} ${k==='verse'?'глав':'хадисов'} ${I('right')}${progress(v,a.length)}</b></a>`}).join('')}<a class="mode" href="#cards"><span>${I('cards')}</span><h3>Перевести слова</h3><p>Повтори трудные слова из хадисов и аятов.</p><b>К карточкам ${I('right')}</b></a></div>`
}
function start(k,n,random=false,redo=false){
let items=pool(k);if(redo)items=items.filter(h=>!state.passed.includes(k+h.id));if(!items.length)items=pool(k);
if(random)items=shuffle(items);
test={k,items,idx:Math.max(0,items.findIndex(h=>h.id===n)),random,redo,score:0,attempts:0};
exercise()
}
function exercise(){
let {k,items,idx,random,redo}=test,h=items[idx],v=k==='verse',c=v?h:ch(h.c),a=(v?h.q:h.ar).split(/\s+/),prompt='',cue='',options='',written=k==='gap'||k==='end';
test.open=false;test.h=h;test.written=written;test.result=null;
let raw=t=>`<div lang="ar" class="ar text">${t}</div>`;
if(written){
 let valid=a.map((x,i)=>norm(x).length>1?i:-1).filter(i=>i>=0),p=k==='gap'?pick(valid):Math.min(a.length-1,Math.max(1,Math.floor(a.length*(.38+Math.random()*.38))));
 while(p>0&&!norm(a.slice(p).join(' ')))p--;
 let e=k==='gap'?p+1:a.length;
 test.expected=a.slice(p,e).join(' ');test.highlight=[...a.slice(0,p),`<mark>${test.expected}</mark>`,...a.slice(e)].join(' ');
 prompt=raw([...a.slice(0,p),'<mark>······</mark>',...a.slice(e)].join(' '));
 options=`<p class="muted">Можно без харакятов. Знаки препинания и ﷺ не учитываются.</p><form onsubmit="event.preventDefault();answer(true)">${k==='gap'?'<input id="guess" class="field" placeholder="الكلمة"':'<textarea rows="3" id="guess" placeholder="أكمل الحديث"'} lang="ar" dir="rtl" autocomplete="off" spellcheck="false" aria-label="Ответ на арабском">${k==='end'?'</textarea>':''}<div class="row"><button class="btn primary" type="submit">Проверить</button><button type="button" class="btn" onclick="answer()">Показать ответ</button><button type="button" class="tiny" onclick="exercise()">Другой пропуск</button></div></form>`
}else if(k==='name'){
 prompt=raw(h.ar);
 let other=shuffle([...new Set(pool('name').map(x=>x.nr))].filter(x=>x!==h.nr&&!x.includes(h.nr)&&!h.nr.includes(x))).slice(0,3);
 test.answers=shuffle([h.nr,...other]);options=`<div class="row">${test.answers.map((x,i)=>btn(x,`answer(true,${i})`)).join('')}</div>`;
}else if(k==='meaning')prompt=`<div class="question">${h.quiz}</div>`;
else if(k==='translate')prompt=raw(h.ar);
else{cue=a.slice(0,Math.min(4,Math.max(1,Math.floor(a.length/4)))).join(' ');prompt=`<details><summary>Подсказка · начало ${v?'аята':'хадиса'}</summary>${raw(cue+' …')}</details><div class="sub"></div>`}
let l=items.filter(x=>state.passed.includes(k+x.id)).length;
app.innerHTML=`<div class="narrow">${back('practice','Все упражнения')}<div class="intro"><h1>${M[k][1]}</h1><p>${M[k][2]}</p></div>
<div class="options"><select aria-label="Режим" onchange="location.hash='practice/'+this.value+((this.value==='verse')===${v}?'/'+${h.id}:'')">${Object.keys(M).map(x=>`<option value="${x}" ${k===x?'selected':''}>${M[x][1]}</option>`).join('')}</select>
<select aria-label="Номер" onchange="test.idx=+this.value;exercise()">${items.map((x,i)=>`<option value="${i}" ${i===idx?'selected':''}>${v?'Глава '+x.id+' · '+x.ref:'№ '+x.id+' · '+ch(x.c).title}${state.passed.includes(k+x.id)?' ✓':''}</option>`).join('')}</select></div>
<div class="split"><span class="muted">Пройдено ${l} из ${items.length}</span><button class="tiny" onclick="start('${k}',0,${!random},${redo})">${I('mix')}${random?'По порядку':'Перемешать'}</button></div>${progress(l,items.length)}
<section class="panel"><div class="label">Глава ${c.id} · ${v?'Коран '+c.ref:'Хадис № '+h.id}</div><h3 style="margin-top:8px">${c.title}</h3>
${prompt}<div id="actions">${options||btn('Показать ответ','answer()','primary')}</div><div id="solution" aria-live="polite"></div></section>
<div class="split">${btn(I('left')+' Назад','step(-1)')}<a class="tiny" href="#read/${c.id}${v?'':'/'+h.id}">В главу</a>${btn('Пропустить '+I('right'),'step(1)')}</div>
<p class="sub"><button class="tiny" onclick="start('${k}',0,false,${!redo})">${redo?'Вернуть весь список':l<items.length?'Оставить непройденные':'Повторить весь список'}</button></p></div>`
}
function answer(check=false,i){
let {k,h,expected,highlight,answers}=test;if(test.open)return;
let typed=$('guess')?.value||'',ok=null;
if(check){
 if(k==='name'){typed=answers[i];ok=typed===h.nr}
 else{if(!norm(typed)){notify('Сначала введи ответ');return}ok=norm(typed)===norm(expected)}
}
test.open=true;test.result=ok;
let v=k==='verse';
$('actions').innerHTML=ok===null?'':`<h3 class="${ok?'good':'bad'}">${ok?'Верно!':'Есть расхождение'}</h3>${ok?'':`<p class="muted sub">Твой ответ</p><p class="${k==='name'?'':'ar text'}">${esc(typed)}</p>`}`;
$('solution').innerHTML=`<div class="answer">${v?textAr(h)+`<p class="para">${h.translation}</p>`:narrator(h)+(highlight?`<div class="ar text" lang="ar">${highlight}</div>`:textAr(h))+meaning(h)}
<div class="row sub">${ok===null?btn('Нужно повторить','rate(false)')+btn(I('check')+' Знаю','rate(true)','primary'):btn('Дальше '+I('right'),`rate(${ok})`,'primary')}</div></div>`;
if(ok!==null)record(ok);
if($('actions').getBoundingClientRect().top>innerHeight*.72)$('actions').scrollIntoView()
}
function record(ok){let key=test.k+test.h.id;if(state.passed.includes(key)!==ok)toggle('passed',key)}
function rate(ok){
record(ok);test.attempts++;if(ok)test.score++;
if(test.idx===test.items.length-1){
let {k,items}=test,n=pool(k).filter(h=>state.passed.includes(k+h.id)).length;
app.innerHTML=`<div class="deck">${back('practice','Все упражнения')}<div class="panel"><h2>Конец подборки</h2><p class="para sub">За этот подход верно ${test.score} из ${test.attempts}. Всего пройдено ${n} из ${pool(k).length}.</p><div class="row sub">${btn('Ещё раз',`start('${k}',0,true)`)}${n<pool(k).length?btn('Повторить непройденные',`start('${k}',0,true,true)`,'primary'):''}</div></div></div>`;scrollTo(0,0)
}else step(1)
}
function step(n){test.idx=(test.idx+n+test.items.length)%test.items.length;exercise();scrollTo(0,0)}
function available(f){
let bag=new Map();
for(let w of Object.values(allWords)){
let mine=state.mine.includes(w.id);
if(!w.hard&&!mine)continue;
if(f==='personal'&&!mine||f==='mem'&&!hd(w.h)?.mem||f==='verses'&&w.h||f==='new'&&state.know.includes(w.id)||f==='known'&&!state.know.includes(w.id))continue;
if(/^c\d/.test(f)&&w.c!==+f.slice(1)||/^[ah]\d/.test(f)&&!w.id.startsWith(f+'_'))continue;
let key=w.ar+'#'+w.gl;if(!bag.has(key))bag.set(key,w)
}
return [...bag.values()]
}
function makeDeck(f='all',random=false){let items=available(f);deck={f,items:random?shuffle(items):items,idx:0,open:false};card()}
function card(){
let {items,idx,f,open}=deck,w=items[idx],opts=[['all','Все слова'],['new','Ещё учу'],['known','Знаю'],['personal','Мои слова'],['mem','Хадисы наизусть'],['verses','Слова из аятов']];
if(/^[ah]\d/.test(f))opts.push([f,f[0]==='a'?'Аят главы '+f.slice(1):'Хадис № '+f.slice(1)]);
let known=items.filter(x=>state.know.includes(x.id)).length;
app.innerHTML=`<div class="deck"><div class="intro"><span class="label">Словарь</span><h1>Карточки</h1><p>Вспомни перевод слова. Открой ответ и отметь, удалось ли его вспомнить.</p></div>
<div class="options"><select aria-label="Набор слов" onchange="location.hash='cards/'+this.value">${opts.map(([i,t])=>`<option value="${i}" ${f===i?'selected':''}>${t}</option>`).join('')}<optgroup label="По главам">${C.map(c=>`<option value="c${c.id}" ${f==='c'+c.id?'selected':''}>${c.id}. ${c.title}</option>`).join('')}</optgroup></select>${btn(I('mix')+' Перемешать',`makeDeck('${f}',true)`)}</div>
${!w?`<div class="panel empty">${f==='personal'?'Нажми на слово при чтении и добавь его в свои карточки.':'В этой подборке пока нет слов.'}<br><a class="btn" href="#cards/all">Все слова</a></div>`:`<div class="split muted"><span>Карточка ${idx+1} из ${items.length}</span><span>Знаю ${known} из ${items.length}</span></div>${progress(idx+1,items.length)}
<div class="flash panel"><a class="tiny" href="#read/${w.c}${w.h?'/'+w.h:''}">Глава ${w.c} · ${w.h?'Хадис № '+w.h:'Коран '+ch(w.c).ref}</a><div lang="ar" class="ar">${w.ar}</div>
${open?`<p class="para">${w.gl}</p><div class="row">${btn('Повторить','grade(false)')}${btn('Знаю '+I('check'),'grade(true)')}</div>`:btn('Показать перевод','deck.open=true;card()','primary')}</div>
<div class="split">${btn(I('left')+' Назад','turn(-1)')}<small>${state.know.includes(w.id)?'✓ Знаю':''}</small>${btn('Дальше '+I('right'),'turn(1)')}</div>`}</div>`
}
function turn(n){deck.idx=(deck.idx+n+deck.items.length)%deck.items.length;deck.open=false;card()}
function grade(yes){
let w=deck.items[deck.idx];
for(let o of Object.values(allWords)){if(o.ar===w.ar&&o.gl===w.gl&&state.know.includes(o.id)!==yes)toggle('know',o.id)}
if(deck.idx===deck.items.length-1){
let count=deck.items.filter(x=>!state.know.includes(x.id)).length;
app.innerHTML=`<div class="deck"><section class="panel"><h2>Круг завершён</h2><p class="para sub">Знакомых слов в этом наборе — ${deck.items.length-count} из ${deck.items.length}.</p><div class="row sub">${count?btn('Повторить трудные','deck.finished=false;deck.items=deck.items.filter(x=>!state.know.includes(x.id));deck.idx=0;deck.open=false;card()','primary'):''}${btn('Новый круг','makeDeck(deck.f,true)')}<a href="#cards" class="btn" onclick="makeDeck()">Все слова</a></div></section></div>`;deck.finished=true
}else turn(1)
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide();if(e.target.matches('input,textarea,select,button')||$('about').open)return;if(route==='cards'&&deck?.items.length&&!deck.finished){if(e.key==='ArrowRight')turn(1);if(e.key==='ArrowLeft')turn(-1);if(e.key===' '){e.preventDefault();if(deck.open)turn(1);else{deck.open=true;card()}}}})
function render(){
let [r,k,n]=location.hash.slice(1).split('/');if(r==='saved'||route==='saved'){mode='all';section=0;search=''}
route=r||'home';header();hide();window.scrollTo(0,0);
if(r==='read'&&ch(+k))read(ch(+k),+n);
else if(r==='practice')Object.hasOwn(M,k)?start(k,+n):practice();
else if(r==='cards')makeDeck(/^(personal|all|new|known|mem|verses|[cah]\d+)$/.test(k)?k:'all');
else home()
}
window.addEventListener('hashchange',render);render();
