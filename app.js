const main=document.querySelector('main'), dialog=document.querySelector('dialog')
const paths={
 menu:'M3 5h18M3 11h18M3 17h10',
 plus:'M4 12h16M12 4v16',back:'M15 5l-7 7 7 7',x:'M5 5l14 14M19 5L5 19',
 mic:'M6 11a6 6 0 0 0 12 0M12 17v4',lens:'M3 10V7q0-3 3-3h3l1-2h4l1 2h3q3 0 3 3v3M3 15v2q0 3 3 3h5',
 ai:'M12 5a7 7 0 1 0 4 10m-1 1 6 6',wave:'M2 11v2m5-6v10m5-14v18m5-14v10m5-6v2',
 gallery:'M11 4H4q-1 0-1 2v14h17v-6M6 17l4-6 3 4 2-2 3 4zM19 9l3 3',
 search:'M16.5 16.5 22 22',tabs:'M15 6l4.6 1q3 .6 2.4 4l-2 9q-.7 3-4 2l-6-2',
 clock:'M12 6v6l4 2',share:'M12 15V2m-4 4 4-4 4 4M7 9H4v13h16V9h-3',
 book:'M6 3h12v18l-6-4-6 4z',trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
 hidden:'M2 6h20q-1 15-10 15T2 6M7 11h2m6 0h2',
 down:'M12 2v13m-5-5 5 5 5-5M3 15v6h18v-6',
 all:'M12 12C6 3 3 17 8 15Q10 15 12 12C18 3 21 17 16 15Q14 15 12 12',
 go:'M4 12h16m-7-7 7 7-7 7'
}
const extras={
 mic:'<rect x="9" y="1" width="6" height="13" rx="3" fill="currentColor" stroke="none"/>',
 lens:'<g fill="currentColor" stroke="none"><circle cx="12" cy="12" r="3.6"/><circle cx="19" cy="19" r="2.5"/></g>',
 ai:'<path fill="currentColor" stroke="none" d="M18 0Q19 5 24 6Q19 7 18 12Q17 7 12 6Q17 5 18 0"/>',
 gallery:'<circle cx="17" cy="6" r="4"/>',search:'<circle cx="10.5" cy="10.5" r="8.3"/>',
 tabs:'<rect x="2" y="2" width="13" height="17" rx="4"/>',clock:'<circle cx="12" cy="12" r="10"/>',
 all:'<rect x="2" y="2" width="20" height="20" rx="5"/>',
 v:'<path stroke="none" fill="currentColor" d="M12 9.5 9 5C5.4-.4-2 4.4 1.6 10l6 9.2c2 3.1 6.8 3.1 8.8 0l6-9.2C26 4.4 18.6-.4 15 5z"/>',
 more:'<path d="M5 12h.1m7 0h.1m7 0h.1" stroke-width="3"/>'
}
const icon=k=>k?'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(['mic','lens','plus','back'].includes(k)?2.3:1.8)+'" stroke-linejoin="round" stroke-linecap="round"><path d="'+(paths[k]||'')+'"/>'+(extras[k]||'')+'</svg>':''
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(action,k,label,cls='',body='')=>'<button type="button" data-act="'+action+'" aria-label="'+esc(label)+'" class="'+cls+'">'+icon(k)+body+'</button>'
const item=(a,k,t,sub='')=>btn(a,k,t,'item','<span>'+esc(t)+(sub?'<small>'+esc(sub)+'</small>':'')+'</span>')
const stories=[
 ['Дом у фьорда. Как выглядит идеальное место для цифрового детокса','Путешествия','В этом домике на берегу самое интересное происходит за окном. Вечером розовый свет спускается с гор к воде, а утром на месте отражения лежит густой туман.','Чтобы провести здесь выходные без телефона, хватит бумажной карты, пары книг и привычки замечать мелочи. Начните с короткой прогулки вдоль воды до завтрака.'],
 ['Почему электромобили становятся всё более обтекаемыми','Авто','На трассе часть энергии батареи уходит на преодоление сопротивления воздуха. Дизайнеры сглаживают переходы между кузовом и стёклами, меняют форму колёс и прячут дверные ручки.'],
 ['Из чего состоят кольца Сатурна и как их увидеть','Космос','Основу колец составляют частицы водяного льда. Издалека они сливаются в светлые полосы. Для наблюдения понадобится телескоп и ясная ночь.'],
 ['Весна в Японии. Маршрут с видом на Фудзи','Путешествия','Начните утро с подъёма к пагоде Тюрэйто, а вторую половину дня оставьте для прогулки по берегу озера Кавагути.'],
 ['Как выбрать наушники для работы и поездок','Техника','Примерьте наушники хотя бы на десять минут. Оцените давление оголовья, затем включите знакомый трек и проверьте, удобно ли переключать режимы шумоподавления.']
]
const internal=[
 ['Match','Социальная сеть','Мэтч возникает, когда интерес взаимный. В обсуждениях под публикациями можно найти собеседников и продолжить разговор.'],
 ['VoidOps','Почта','Входящие · 1','Добро пожаловать в VoidOps! Здесь будет собрана переписка с сервисами Voidex.'],
 ['Atlas','Карты проектов','Карта браузера','Главная связана с поиском, внутренними страницами Voidex и менеджером вкладок.']
]
const pages=[...stories,...internal]
const read=(key,fallback)=>JSON.parse(localStorage.getItem(key)??'null')??fallback
let tabs=read('tabs',[0,1,2,3]),saved=read('saved',[]),recent=read('recent',['логотипы приложений','северное сияние','как устроены кольца сатурна','переводчик','дома у озера','электромобили','voidex'])
let incognito=false,secret=[],section=0,screen='home',from='home',scroll=0,ai=false
function save(){
 for(const [k,v] of Object.entries({tabs,saved,recent}))localStorage.setItem(k,JSON.stringify(v))
}
const photo=i=>'<div class="photo p'+i+'"></div>'
const title=(t,a='home')=>'<div class="title">'+btn(a,'back','Назад')+esc(t)+'<div style="width:42px"></div></div>'
const plus=btn('attach','plus','Добавить'),voice=btn('voice','mic','Голосовой ввод'),lens=btn('camera','lens','Камера')
function nav(n){
 return '<nav class="glass">'+['Поиск','Voidex','Сайты'].map((t,i)=>btn(['home','inside','sites'][i],['search','v','tabs'][i],t,n===i?'on':'',t)).join('')+'</nav>'
}
function show(name,html,y=0){
 screen=name;main.className=name;main.innerHTML=html;window.scrollTo(0,y)
}
function by(i){
 const [t,s]=stories[i]
 return '<div class="by"><b class="badge">'+s[0]+'</b><span>'+s+' · '+(i+1)+' ч</span>'+btn('save:'+i,'book',saved.includes(i)?'Убрать из закладок':'В закладки',saved.includes(i)?'mark':'')+btn('share:'+i,'share','Поделиться')+btn('more:'+i,'more','Ещё')+'</div>'
}
function home(y=0){
 incognito=false
 show('home','<header>'+btn('menu','menu','Меню','round')+'<div class="brand" role="img" aria-label="Voidex"></div>'+btn('profile','','Профиль','avatar')+'</header><div class="bar">'+plus+btn('edit','','Спросить Voidex','ask','Спросить Voidex')+voice+lens+'</div><div class="chips">'+btn('ai','ai','Void','','Void')+btn('voice','wave','Говорить','','Говорить')+btn('media','gallery','Медиатека','','Медиатека')+'</div>'+stories.map(([t],i)=>'<article>'+btn('page:'+i,'',t,'story',photo(i)+'<h2>'+t+'</h2>')+by(i)+'</article>').join('')+nav(0),y)
}
function inside(){
 show('inside',title('Voidex')+'<div class="brand" style="margin:30px auto"></div><h2>Только в Voidex</h2><div class="list">'+internal.map(([t,s],i)=>item('page:'+(5+i),'v',t,s+' · voidex://'+t.toLowerCase())).join('')+'</div>'+nav(1))
}
function page(i){
 const [t,s,...body]=pages[i]
 if(screen!=='page'){from=screen;scroll=scrollY}
 if(screen!=='sites')track(i)
 show('page',title(s,'return')+(i<5?photo(i):'')+'<h2>'+t+'</h2>'+(i<5?by(i):'')+body.map(x=>'<p>'+x+'</p>').join('')+nav(i<5?0:1))
}
function track(x){
 if(incognito)secret=[x,...secret.filter(v=>v!==x)]
 else {tabs=[x,...tabs.filter(v=>v!==x)];save()}
}
function search(q){
 q=q.trim()
 if(!q)return
 track(q)
 if(!incognito){recent=[q,...recent.filter(s=>s!==q)].slice(0,60);save()}
 window.open('https://www.google.com/search?q='+encodeURIComponent(q),'_blank','noopener,noreferrer')
}
function suggest(){
 const q=main.querySelector('input').value.toLowerCase()
 main.querySelector('.list').innerHTML=(incognito?'<p>История отключена только в демо. Google откроется в обычной вкладке браузера.</p>':'')+(ai?'<p>Void · деморежим. Доступен поиск по материалам браузера.</p>':'')+
 (q||ai?pages.map(([t,s],i)=>(t+' '+s).toLowerCase().includes(q)?item('page:'+i,'search',t,s):'').join(''):'')+
 (incognito||ai?'':recent.map((t,i)=>t.toLowerCase().includes(q)?btn('query:'+i,'',t,'item','<i>'+icon('clock')+'</i><span class="cut">'+esc(t)+(t==='логотипы приложений'||t==='северное сияние'?'<small>Картинки</small>':'')+'</span>'):'').join(''))
}
function edit(mode=false){
 if(screen!=='edit'){from=screen;scroll=scrollY}
 ai=mode
 show('edit','<form class="box"><div class="row">'+btn('return','back','Назад')+'<input aria-label="Запрос" placeholder="Спросить '+(ai?'Void':'Voidex')+'" enterkeyhint="search" autocomplete="off">'+btn('clear','x','Очистить')+'</div><div class="row">'+plus+'<div class="spacer"></div>'+voice+lens+btn('submit','go','Найти')+'</div></form><div class="list"></div><button class="private" data-act="private" aria-pressed="'+incognito+'"><b></b>Режим инкогнито</button>')
 const input=main.querySelector('input')
 main.querySelector('form').onsubmit=e=>{e.preventDefault();run('submit')}
 input.oninput=()=>{
  for(const k of ['clear','submit'])main.querySelector('[data-act="'+k+'"]').style.display=input.value?'':'none'
  suggest()
 }
 input.oninput();input.focus();fit()
}
function fit(){
 const vv=window.visualViewport
 if(vv&&screen==='edit'){
 main.style.setProperty('--height',vv.height+'px')
 main.style.setProperty('--offset',vv.offsetTop+'px')
 }
}
window.visualViewport?.addEventListener('resize',fit)
window.visualViewport?.addEventListener('scroll',fit)
const sections=['Вкладки','Инкогнито','Закладки','История','Загрузки']
const data=()=>[tabs,secret,saved,recent,[]][section]
function sites(n=section,y=0){
 section=n;incognito=n===1
 let html='<div class="switcher glass">'+sections.map((t,i)=>btn('section:'+i,['all','hidden','book','clock','down'][i],t,i===n?'on':'')).join('')+'</div>'
 const list=data()
 html+='<div class="'+(n===3?'list" style="margin-top:60px;margin-bottom:88px':'grid')+'">'
 if(!list.length)html+='<p class="empty" style="grid-column:1/-1">'+['Нет открытых вкладок','Нет вкладок инкогнито','Нет закладок','История пуста','Загрузок пока нет'][n]+'</p>'
 list.forEach((v,i)=>{
 const t=typeof v==='number'?pages[v][0]:v
 if(n===3){html+=item('open:'+i,'clock',t);return}
 const content='<small>'+esc(t)+'</small>'+(typeof v==='number'&&v<5?photo(v):'<div class="brand" style="margin:10px auto"></div>')+'<div class="lines"></div>'
 html+='<div class="tile">'+btn('open:'+i,'',t,'preview',content)+btn('remove:'+i,'x','Закрыть','close')+btn('open:'+i,'v',t,'caption','<span>'+esc(t)+'</span>')+'</div>'
 })
 show('sites',html+'</div><div class="tools">'+(list.length?btn('delete','trash','Очистить раздел','glass'):'<span></span>')+btn('new','plus','Новая вкладка','glass','Новая вкладка')+'</div>'+nav(2),y)
}
function popup(t,html,drawer=false){
 dialog.className=drawer?'drawer':''
 dialog.innerHTML='<div class="title">'+esc(t)+btn('dismiss','x','Закрыть')+'</div>'+html
 dialog.showModal()
}
function speak(){
 if(screen!=='edit')edit()
 const Rec=window.SpeechRecognition||window.webkitSpeechRecognition
 if(!Rec)return popup('Голосовой ввод','<p>В этом браузере используй микрофон на клавиатуре.</p>')
 const rec=new Rec()
 rec.lang='ru-RU'
 popup('Говорите…',item('dismiss','mic','Остановить'))
 dialog.onclose=()=>{rec.stop();dialog.onclose=null}
 rec.onresult=e=>{
 dialog.close()
 const input=main.querySelector('input')
 if(input){input.value=e.results[0][0].transcript;input.oninput()}
 }
 rec.onerror=()=>{if(dialog.open)dialog.innerHTML=item('dismiss','x','Не удалось распознать речь. Проверь доступ к микрофону.')}
 rec.start()
}
function run(action){
 const [a,id]=action.split(':'),i=Number(id),input=main.querySelector('input')
 if(dialog.open)dialog.close()
 switch(a){
 case 'home':return home()
 case 'inside':incognito=false;return inside()
 case 'sites':return sites(incognito?1:0)
 case 'section':return sites(i)
 case 'page':return page(i)
 case 'return':return from==='sites'?sites(section,scroll):from==='inside'?inside():home(scroll)
 case 'new':case 'edit':return edit()
 case 'ai':return edit(true)
 case 'query':return search(recent[i])
 case 'submit':
 if(!input.value.trim())return input.focus()
 if(ai){
 const hit=pages.findIndex(p=>p.join(' ').toLowerCase().includes(input.value.trim().toLowerCase()))
 if(hit<0)return popup('Void','<p>В демоленте совпадений нет.</p>'+item('web','search','Искать в Google'))
 return page(hit)
 }
 case 'web':return search(input.value)
 case 'clear':input.value='';input.oninput();return input.focus()
 case 'private':
 incognito=!incognito
 main.querySelector('.private').setAttribute('aria-pressed',incognito)
 suggest();return input.focus()
 case 'open':{
 const v=data()[i]
 return typeof v==='number'?page(v):search(v)
 }
 case 'remove':data().splice(i,1);save();return sites(section,scrollY)
 case 'delete':return popup('Очистить раздел «'+sections[section]+'»?',item('confirm','trash','Очистить')+item('dismiss','x','Отмена'))
 case 'confirm':data().length=0;save();return sites()
 case 'save':
 saved=saved.includes(i)?saved.filter(v=>v!==i):[i,...saved]
 save();main.querySelector('[data-act="save:'+i+'"]').closest('.by').outerHTML=by(i);return
 case 'more':return popup(stories[i][1],item('save:'+i,'book',saved.includes(i)?'Убрать из закладок':'В закладки')+item('share:'+i,'share','Поделиться'))
 case 'share':{
 const text=stories[i].join('\n\n')
 if(navigator.share)return navigator.share({text}).catch(()=>{})
 return navigator.clipboard.writeText(text).then(()=>popup('Статья скопирована','')).catch(()=>popup('Текст статьи','<p>'+esc(text)+'</p>'))
 }
 case 'menu':return popup('Voidex',item('new','plus','Новая вкладка')+sections.map((s,j)=>item('section:'+j,['tabs','hidden','book','clock','down'][j],s)).join('')+item('inside','v','Только в Voidex'),true)
 case 'profile':return popup('Профиль','<div class="avatar"></div><p>Гость · данные хранятся на этом устройстве</p>'+item('section:2','book','Закладки')+item('section:3','clock','История'))
 case 'voice':return speak()
 case 'attach':return popup('Добавить',item('media','gallery','Медиатека')+item('camera','lens','Камера'))
 case 'media':case 'camera':return document.getElementById(a).click()
 }
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]')
 if(el){e.preventDefault();run(el.dataset.act)}
 else if(e.target===dialog)dialog.close()
})
document.querySelectorAll('[type=file]').forEach(el=>el.onchange=()=>{
 const f=el.files[0]
 if(!f)return
 const url=URL.createObjectURL(f)
 popup('Предпросмотр','<img alt="Выбранное фото"><p>Поиск по фото пока недоступен. Снимок остаётся на устройстве.</p>')
 dialog.querySelector('img').src=url
 dialog.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true})
 el.value=''
})
home()
