// 원래 설명 장의 회로 그림과 사례표를 같은 장의 PC·A4에 담는다.
(() => {
  const slides = document.querySelector('#slides');
  const position = slides.querySelector('#position');
  const loader = document.createElement('script');
  loader.src = ['', 'localhost', '127.0.0.1'].includes(location.hostname) ? '../links/slide-activity.js' : 'https://hongyul67-cpu.github.io/links/slide-activity.js';
  function update(){
    const active = slides.querySelector('article.slide:not([hidden]), div.slide:not([hidden])');
    const guide = active.querySelector('.weekly-guide') || slides.querySelector('.week-cover:not([hidden]) .weekly-guide');
    if(!guide || !slides.isConnected) return;
    const existing = slides.querySelector('.slide-activity-nav');
    if(existing) existing.remove();
    const week = Number(guide.dataset.week);
    const url = new URL(location.pathname, location.href);
    url.searchParams.set('w',week);
    url.hash = 'slides';
    const ask = active.querySelector(':scope > p:last-of-type');
    const partner = Array.from(guide.querySelectorAll(':scope > p')).find(p => p.textContent.includes('짝에게 묻기'));
    const label = Array.from(guide.querySelectorAll(':scope > p')).find(p => p.textContent.trim().startsWith('자료'));
    const source = [...active.querySelectorAll(':scope > p,:scope > figure'),...guide.querySelectorAll(':scope > .study-data,:scope > h4')];
    if(label) source.splice(active.querySelectorAll(':scope > p,:scope > figure').length,0,label);
    const items = [{label:guide.querySelector('p a').textContent,url:guide.querySelector('p a').href},
                   {label:week + '주 짝 응용 연습',url:'handout/class-w' + String(week).padStart(2,'0') + '.html#practice'}];
    window.SlideActivity.mount({
      key:'electrical/' + location.pathname.split('/').pop() + '/' + week, title:active.querySelector('h3').textContent,
      current:true, url:url.href, source, questions:[ask.textContent,partner.textContent.replace('짝에게 묻기','').trim()],
      items, anchor:guide, where:'afterend'
    });
  }
  loader.onload = () => {
    new MutationObserver(update).observe(position,{childList:true,characterData:true,subtree:true});
    update();
  };
  document.head.append(loader);
})();
