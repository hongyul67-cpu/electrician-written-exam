// 원래 설명 장의 회로 그림과 사례표를 같은 장의 PC·A4에 담는다.
(() => {
  const slides = document.querySelector('#slides');
  const position = slides.querySelector('#position');
  const loader = document.createElement('script');
  loader.src = ['', 'localhost', '127.0.0.1'].includes(location.hostname) ? '../links/slide-activity.js' : 'https://hongyul67-cpu.github.io/links/slide-activity.js';

  const reviewReasons = ["전류 I입니다. 저항이 0보다 클 때 전압 U를 저항 R로 나눕니다. 예를 들어 12 V와 600 Ω이라면 I = 0.02 A입니다. I는 식에서, A는 숫자 뒤에서 찾습니다.", "표시 단위부터 확인합니다. 0.08 A를 mA로 쓰면 80 mA가 되어 숫자는 1,000배가 됩니다. 반대로 kΩ을 Ω으로 적을 때는 큰 단위를 작은 단위로 바꿔 숫자가 커집니다.", "mA에 Ω을 곱하면 mV입니다. 예를 들어 20 mA × 300 Ω = 6,000 mV입니다. 20 mA를 0.02 A로 바꾸면 바로 6 V를 얻습니다.", "큰 저항입니다. 전류가 같으면 전압은 저항에 비례합니다. ‘가’의 0.02 A가 100 Ω과 300 Ω에 흐르면 각각 2 V와 6 V가 걸려 합이 8 V입니다.", "같지 않습니다. 같은 전압에서 저항이 작을수록 가지 전류가 큽니다. 직렬에서는 전압 강하를 더해 공급 전압을, 병렬에서는 가지 전류를 더해 분기 전 전류를 확인합니다.", "사용한 전기에너지가 두 배입니다. 일정한 전력에서 E = P × t입니다. 10분을 10시간처럼 곱하면 안 됩니다. Wh로 구할 때 10분은 10/60 h입니다.", "발전기에는 바퀴의 회전으로 기계에너지가 들어가 전기에너지가 나옵니다. 전동기는 전원으로 축을 돌리고, 발전기는 외부의 회전으로 전기를 얻습니다.", "이상 변압기가 부하에 전력을 공급할 때는 전압이 낮은 2차의 전류가 더 큽니다. V₁I₁ = V₂I₂이므로 V₁/V₂ = I₂/I₁입니다. 전압비가 2라면 2차 전류는 1차의 두 배입니다.", "가벼운 부하에서 속도가 급격히 오르는 특성입니다. 벨트가 끊어지면 축에 걸리던 부하 토크가 크게 줄어듭니다. 표에서 이 조건과 직권전동기의 특성을 비교합니다.", "이 표의 ② 누전차단기입니다. 전류 크기만이 아니라 들어간 전류와 돌아온 전류의 차를 봅니다. 모든 감전을 막는다는 뜻은 아닙니다. 단락과 과부하를 구분할 때에는 지속 시간과 발생 조건도 봅니다.", "비교할 대상과 기준을 먼저 고정합니다. 이상 변압기의 권수비 N₁/N₂가 5이면 I₂는 I₁의 5배이고, 반대로 I₁은 I₂의 1/5입니다. 주어와 배율을 함께 바꿔야 같은 뜻입니다.", "조건이 다르면 선택도 달라집니다. ④는 전압 220 V와 110 V로부터 권수비가 2입니다. 1차 440회라면 2차는 220회이므로 ‘2차 권수가 더 많다’는 의견은 맞지 않습니다.", "숫자만 맞고 단위가 틀릴 수 있습니다. 0.08 A는 80 mA입니다. 첫 답을 남겨야 8 mA로 잘못 환산했는지 단위를 틀렸는지 가려낼 수 있습니다.", "전력을 5 W로 고정하고 시간만 바꿔 두 식을 나란히 씁니다. 5 W × 2 h = 10 Wh, 5 W × 1 h = 5 Wh로 두 경우 모두 E = P × t입니다.", "예를 들어 ‘0.5를 곱했어’에는 ‘Wh를 구하려고 30분을 30/60 h로 바꿨다’를 덧붙입니다. 그러면 시간이 달라져도 같은 원리로 계산할 수 있습니다.", "두 번 모두 1개를 맞혔지만 처음에는 조건, 다음에는 단위 문항이 맞았습니다. 첫 문항끼리 맞추면 단위와 조건을 잘못 대조하므로 같은 유형끼리 연결합니다.", "단위 문제라면 먼저 접두어 m을 보고 125 mA ÷ 1,000을 숫자로 계산해 0.125 A라고 씁니다. 0.125 A를 다시 mA로 바꿔 125 mA가 되는지 확인합니다."];
  const reviewStyle=document.createElement('style');
  reviewStyle.textContent=`#slides .electrical-asked{display:none!important}
  .electric-review{margin:12px 0;overflow-wrap:anywhere;line-height:1.55}
  .electric-review summary{color:#16425d;font-weight:bold;cursor:pointer;background:#e5f4fb;padding:10px 12px;min-height:44px;border-radius:8px}
  .electric-review details summary{color:#234a37;background:#dff5e9}
  body.slide-activity-page #slide-activity-record .study-data figure{width:100%;max-width:100%;margin:0 auto}
  body.slide-activity-page #slide-activity-record .study-data svg{display:block;max-width:100%;width:100%;height:auto}
  @media print{body.slide-activity-page #slide-activity-record .study-data{display:block!important;padding:1mm;margin:0;overflow:visible}
  #slide-activity-record .study-data svg{max-height:43mm}#slide-activity-record p{margin:.45em 0}#slide-activity-record section{padding:2mm;margin:2mm 0}#slide-activity-record>section>figure{margin:2mm auto}#slide-activity-record>section>figure svg{max-height:45mm}#slide-activity-record .study-data :is(th,td){font-size:9.5pt;padding:2px 4px}}`;
  document.head.append(reviewStyle);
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
    const source = [...active.querySelectorAll(':scope > p,:scope > figure'),guide.querySelector(':scope > .study-data')];
    if(label) source.splice(active.querySelectorAll(':scope > p,:scope > figure').length,0,label);
    const items = [{label:guide.querySelector('p a').textContent,url:guide.querySelector('p a').href},
                   {label:week + '주 짝 응용 연습',url:'handout/class-w' + String(week).padStart(2,'0') + '.html#practice'}];
    const previous=slides.querySelector('.electric-review');
    if(previous) previous.remove();
    const review=document.createElement('details'),reveal=document.createElement('details');
    const make=(name,txt)=>{const el=document.createElement(name);el.textContent=txt;return el;};
    review.className='electric-review';
    ask.classList.add('electrical-asked');
    partner.classList.add('electrical-asked');
    reveal.append(make('summary','근거 보기'),make('p',reviewReasons[week-1]));
    review.append(make('summary','같이 복습하자'),make('p',ask.textContent),make('p',partner.textContent),reveal);
    guide.after(review);
    window.SlideActivity.mount({
      key:'electrical/' + location.pathname.split('/').pop() + '/' + week, title:active.querySelector('h3').textContent,
      current:true, url:url.href, source:source.filter(el=>el!==ask), questions:[ask.textContent,partner.textContent.replace('짝에게 묻기','').trim()],
      items, anchor:review, where:'afterend'
    });
  }
  loader.onload = () => {
    new MutationObserver(update).observe(position,{childList:true,characterData:true,subtree:true});
    update();
  };
  document.head.append(loader);
})();
