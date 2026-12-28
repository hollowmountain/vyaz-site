(() => {
  'use strict';
  const $ = (s, root=document) => root.querySelector(s);
  const all = (s, root=document) => Array.from(root.querySelectorAll(s));
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const wrap = (index, size) => (index + size) % size;
  const nn = n => String(n+1).padStart(2,'0');
  const animateIn = (el, slide=0) => {
    if(!motion.matches && el.animate) el.animate(
      [{opacity:0.4, transform:'translate('+slide+'px,'+(slide?0:8)+'px)'},{opacity:1,transform:'none'}],
      {duration:420,easing:'cubic-bezier(.15,.64,.23,1)'});
  };
  const photos = [
    ['pines','Дом среди сосен'],
    ['kitchen','Кухня-гостиная','', 'Первый этаж'],
    ['loft','Мансарда','', 'Спальня под крышей'],
    ['room','Спальня','', 'Первый этаж'],
    ['deck','Крытая терраса','', 'Выход из гостиной'],
    ['morning','На сапе у берега'],
    ['trail','Гамак среди сосен'],
    ['bath','Банный чан']
  ];
  const imageURL = key => 'assets/'+key+'.webp';
  const gallery = $('#gallery'), menu = $('#menu'), about = $('#about');
  function openModal(dialog){
    if (!dialog.open) dialog.showModal();
  }
  $('.burger').onclick = () => openModal(menu);
  $('[data-info]').onclick = () => openModal(about);
  all('dialog').forEach(dialog=>{
    $('.close',dialog).onclick=()=>dialog.close();
    dialog.addEventListener('click',e=>{
      const r=dialog.getBoundingClientRect();
      if(e.target.closest('a') && dialog===menu) dialog.close();
      if(e.target===dialog && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close();
    });
  });
  const control = (name, move) => {
    $('.'+name+'-prev').onclick = ()=>move(-1);
    $('.'+name+'-next').onclick = ()=>move(1);
  };
  function swipe(el, move, test = ()=>true){
    let start=null;
    el.addEventListener('touchstart',ev=>{
      start=(ev.touches.length===1 && test())?ev.touches[0]:null;
    },{passive:true});
    el.addEventListener('touchcancel',()=>start=null,{passive:true});
    el.addEventListener('touchend',ev=>{
      if(!start||!test())return;
      const x=ev.changedTouches[0].clientX-start.clientX,y=ev.changedTouches[0].clientY-start.clientY;
      start=null;
      if(Math.abs(x)>46 && Math.abs(x)>1.5*Math.abs(y)){
        if(ev.cancelable) ev.preventDefault();
        move(x<0?1:-1);
      }
    },{passive:false});
  }
  const front=all('.hero-pics img');
  let hero=0;
  function showFront(dir){
    hero=wrap(hero+dir,front.length);
    front.forEach((im,n)=>{im.classList.toggle('active',n===hero);im.setAttribute('aria-hidden',n!==hero)});
    $('.hero-desc').textContent=front[hero].alt;
    $('.hero-count').textContent=nn(hero);
    $('.track').style.setProperty('--at',hero*100+'%');
  }
  control('hero',showFront);
  swipe($('.hero'),showFront);
  const rooms=photos.slice(1,5);
  let room=0;
  function showRoom(dir){
    room=wrap(room+dir,rooms.length);
    [$('.main-frame'),$('.other-frame')].forEach((frame,j)=>{
      const [key,title,_,desc]=rooms[wrap(room+j,rooms.length)];
      const img=$('img',frame);
      img.src=imageURL(key);img.alt=title;img.dataset.key=key;
      animateIn(img,dir*10);
      frame.setAttribute('aria-label',(j?'Далее: ':'Увеличить: ')+title);
      if(!j){
        frame.dataset.photo=key;
        $('.room-caption h3').textContent=title;
        $('.room-caption p').textContent=desc;
        $('.room-count').textContent=nn(room);
      }
    });
  }
  control('tour',showRoom);
  $('.other-frame').onclick=()=>showRoom(1);
  swipe($('.frames'),showRoom);

  const scenes=[
    ['Утро','на воде',$('.day-copy p').textContent],
    ['День','в лесу','Прогуляйтесь среди сосен, а после устройтесь с книгой в гамаке. К обеду можно разжечь мангал во дворе и накрыть стол на террасе.'],
    ['Вечер','в чане','Сначала прогрейтесь в сауне, а потом перебирайтесь в горячий чан под открытым небом. О подготовке чана договоритесь за сутки.']
  ];
  let hour=0;
  const hours=all('[data-hour]'),scape=all('.day-pics img');
  function setHour(n){
    hour=wrap(n,scenes.length);
    const [a,b,copy]=scenes[hour];
    hours.forEach((btn,j)=>{
      btn.setAttribute('aria-pressed',j===hour);
      scape[j].classList.toggle('active',j===hour);
      scape[j].setAttribute('aria-hidden',j!==hour);
    });
    const signs=all('.day-copy .sign');
    drawSign(signs[0],a);drawSign(signs[1],b);
    $('.day-copy p').textContent=copy;
    animateIn($('.day-copy'));
  }
  hours.forEach((el,j)=>el.onclick=()=>setHour(j));
  swipe($('.day'),dir=>setHour(hour+dir));
  [front,scape].forEach(arr=>arr.slice(1).forEach(i=>i.setAttribute('aria-hidden','true')));

  let current=0;
  const light=$('.lightbox');
  const rail=$('.previews');
  const thumbs=photos.map(([key,title],n)=>{
    const button=document.createElement('button');
    const image=new Image();
    image.alt=title;image.src=imageURL(key);button.append(image);
    button.addEventListener('click',()=>view(n));
    rail.append(button);
    return button;
  });
  function view(n){
    current=wrap(n,photos.length);
    const [key,caption,origin]=photos[current];
    const img=$('img',light);
    light.classList.remove('zoomed');
    img.src=imageURL(key);
    img.alt=caption;
    $('.caption strong').textContent=caption;
    $('.caption span').textContent=origin||'Картинка для примера';
    $('.gallery-top .count').textContent=nn(current)+' / '+photos.length;
    thumbs.forEach((button,j)=>button.setAttribute('aria-pressed',j===current));
    requestAnimationFrame(()=>{
      const active=thumbs[current];
      rail.scrollTo({left:active.offsetLeft+(active.offsetWidth-rail.clientWidth)/2,behavior:motion.matches?'instant':'smooth'});
    });
    animateIn(img);
  }
  all('[data-photo]').forEach(btn=>btn.onclick=()=>{
    view(photos.findIndex(row=>row[0]===btn.dataset.photo));
    openModal(gallery);
  });
  control('view',dir=>view(current+dir));
  swipe(light,dir=>view(current+dir),()=>!light.classList.contains('zoomed'));
  light.addEventListener('click',()=>{
    light.classList.toggle('zoomed');
    light.scrollTop=(light.scrollHeight-light.clientHeight)/2;
    light.scrollLeft=(light.scrollWidth-light.clientWidth)/2;
  });
  document.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    const dir=e.key==='ArrowRight'?1:-1;
    if(gallery.open)view(current+dir);
    else if(menu.open||about.open)return;
    else if(e.target.closest('.tour'))showRoom(dir);
    else if(e.target.closest('.day')){setHour(hour+dir);hours[hour].focus({preventScroll:true})}
    else if(e.target.closest('.hero'))showFront(dir);
    else return;
    e.preventDefault();
  });
  if('IntersectionObserver' in window && !motion.matches){
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(({target,isIntersecting})=>{
        if(isIntersecting){target.classList.remove('wait');observer.unobserve(target)}
      });
    },{rootMargin:'45px'});
    all('.reveal').forEach(el=>{
      if(el.getBoundingClientRect().top>innerHeight)el.classList.add('wait');
      observer.observe(el);
    });
    window.addEventListener('beforeprint',()=>all('.wait').forEach(el=>el.classList.remove('wait')));
  }
})();
