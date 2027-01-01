(() => {
  const panel=document.querySelector('#chatPanel'), toggle=document.querySelector('#chatToggle');
  function chat(open) {
    panel.hidden=!open;
    toggle.textContent=open?'×':'✦';
    toggle.setAttribute('aria-expanded',String(open));
  }
  toggle.addEventListener('click',()=>chat(panel.hidden));
  document.addEventListener('click', e=>{if(!toggle.contains(e.target) && !panel.contains(e.target)) chat(false)});
  document.addEventListener('keydown', e=>{if(e.key==='Escape' && !panel.hidden){chat(false);toggle.focus()}});
  const top = document.querySelector('#toTop');
  window.addEventListener('scroll',()=>top.hidden=scrollY<550,{passive:true});
  top.addEventListener('click',()=>{window.scrollTo(0,0);document.querySelector('.logo').focus({preventScroll:true})});
  const calc = document.getElementById('calculator');
  function openCalc() { calc.hidden=false; }
  document.querySelectorAll('a[href="#calculator"]').forEach(a=>a.addEventListener('click',openCalc));
  function handleHash(){
    const alias={'#solutions':'/services/#industries','#work':'/services/#industries','#demos':'/demo/','#lead-contact':'/#contact'};
    if(Object.hasOwn(alias,location.hash)) {location.replace(alias[location.hash]);return}
    if(location.hash!=='#calculator') return;
    openCalc();
    const key=new URLSearchParams(location.search).get('service');
    if(key && ['sites','bots','automation'].includes(key)){
      service.selectedIndex={sites:0,bots:1,automation:5}[key];
      updatePrice();
      history.replaceState(null,'','/#calculator');
    }
    requestAnimationFrame(()=>calc.scrollIntoView());
  }
      const service = document.getElementById('jj-service');
      const price = document.getElementById('jj-price');
      const copyButton = document.getElementById('jj-copy');
      const status = document.getElementById('jj-status');
      const goalInput = document.getElementById('jj-goal');
      let calcStarted = false;

      function reachGoal(goalName) {
        if (typeof window.ym === 'function') {
          try { window.ym(114655793, 'reachGoal', goalName); } catch (error) { /* Аналитика не должна мешать сайту. */ }
        }
      }

      function trackCalcStart() {
        if (!calcStarted) {
          calcStarted = true;
          reachGoal('calc_started');
        }
      }

      function calculateTotal() {
        const basePrice = service ? Number(service.value) || 0 : 0;
        const optionsPrice = Array.from(document.querySelectorAll('.jj-calc-options input[type="checkbox"]:checked'))
          .reduce(function (sum, checkbox) {
            return sum + (Number(checkbox.dataset.price) || 0);
          }, 0);
        return basePrice + optionsPrice;
      }

      function updatePrice() {
        if (!service || !price) return;
        const amount = calculateTotal();
        price.textContent = 'от ' + amount.toLocaleString('ru-RU') + ' ₽';
      }

      if (service && price) {
        service.addEventListener('change', function () {
          trackCalcStart();
          updatePrice();
          reachGoal('calc_service_selected');
        });
        service.addEventListener('input', updatePrice);
        updatePrice();
      }

      if (goalInput) goalInput.addEventListener('input', trackCalcStart);

      document.querySelectorAll('.jj-calc-options input[type="checkbox"]').forEach(function (checkbox) {
        checkbox.addEventListener('change', function () {
          trackCalcStart();
          updatePrice();
          reachGoal('calc_option_changed');
        });
      });

      document.querySelectorAll('[data-service]').forEach(function (link) {
        link.addEventListener('click', function () {
          if (service) { service.selectedIndex = Number(link.dataset.service); service.dispatchEvent(new Event('change')); }
        });
      });

      if (copyButton && status && service && goalInput) {
        copyButton.addEventListener('click', async function () {
          trackCalcStart();
          const selectedService = service.options[service.selectedIndex].text;
          const selectedOptions = Array.from(document.querySelectorAll('.jj-calc-options input:checked'))
            .map(function (item) { return item.value; });
          const amount = calculateTotal().toLocaleString('ru-RU');
          const message = [
            'Заявка с сайта Jaaabo',
            '',
            'Услуга: ' + selectedService,
            'Предварительная стоимость: от ' + amount + ' ₽',
            '',
            'Дополнительные пожелания: ' + (selectedOptions.length ? selectedOptions.join(', ') : 'Не указаны'),
            '',
            'Описание задачи: ' + (goalInput.value.trim() || 'Не указано')
          ].join('\n');

          try {
            if (navigator.clipboard && window.isSecureContext) {
              await navigator.clipboard.writeText(message);
            } else {
              const temporary = document.createElement('textarea');
              temporary.value = message;
              temporary.style.position = 'fixed';
              temporary.style.opacity = '0';
              document.body.appendChild(temporary);
              temporary.select();
              const copied = document.execCommand('copy');
              temporary.remove();
              if (!copied) throw new Error('Clipboard copy failed');
            }
            reachGoal('calc_request_copied');
            status.textContent = 'Заявка скопирована! Теперь отправь её в Telegram или MAX.';
          } catch (error) {
            const field=document.createElement('textarea');field.value=message;status.replaceChildren('Скопируйте текст вручную',field);field.select();
          }
        });
      }

      

(function(){
const $=id=>document.getElementById(id); const track=name=>{try{if(typeof window.ym==='function')window.ym(114655793,'reachGoal',name)}catch(e){}};
const questions=[['В какой сфере вы работаете?',['Рестораны и кафе','Строительство и ремонт','Торговля и производство','Сфера услуг','Другое']],['Какую задачу хотите решить?',['Создать сайт компании','Получать заявки через сайт','Автоматизировать работу','Доработать существующий проект']],['Какой бюджет рассматриваете?',['До 5 000 ₽','5 000–10 000 ₽','10 000–20 000 ₽','Более 20 000 ₽','Нужно обсудить']]];
let step=0,answers=[]; const message=$('quiz-message');
function render(focus=false){$('quiz-step').textContent=step===3?'Готово · 3 из 3':'Шаг '+(step+1)+' из 3';$('quiz-progress').style.width=(step===3?100:(step+1)/3*100)+'%';$('quiz-options').replaceChildren();$('quiz-result').hidden=step!==3;$('quiz-back').hidden=step===0;$('quiz-reset').hidden=step===0;$('quiz-status').textContent='';
if(step<3){$('quiz-question').textContent=questions[step][0];questions[step][1].forEach(option=>{const b=document.createElement('button');b.type='button';b.textContent=option;b.addEventListener('click',()=>{if(step===0)track('quiz_started');answers=answers.slice(0,step);answers.push(option);step++;render(true);if(step===3)track('quiz_completed')});$('quiz-options').append(b)})}else{const rec=answers[1].startsWith('Автоматизировать')?'Автоматизация или бот':answers[1].startsWith('Доработать')?'Доработка проекта':'Сайт или лендинг';$('quiz-question').textContent='Рекомендуем: '+rec;$('quiz-recommendation').textContent='Уточним функции, сроки и стоимость при обсуждении. Бюджет — пожелание, не окончательная цена.';message.value='Заявка Jaaabo — подбор решения\nСфера: '+answers[0]+'\nЗадача: '+answers[1]+'\nБюджет: '+answers[2]+'\nРекомендация: '+rec;updateLink()}if(focus)$('quiz-question').focus({preventScroll:true})}
function updateLink(){$('quiz-telegram').href='https://t.me/Jaaabo?text='+encodeURIComponent(message.value)}
message.addEventListener('input',updateLink);$('quiz-back').addEventListener('click',()=>{step--;render(true)});$('quiz-reset').addEventListener('click',()=>{step=0;answers=[];render(true)});$('quiz-copy').addEventListener('click',async()=>{try{if(navigator.clipboard&&isSecureContext)await navigator.clipboard.writeText(message.value);else{message.select();if(!document.execCommand('copy'))throw Error('copy')} $('quiz-status').textContent='Заявка скопирована.';track('quiz_request_copied')}catch(e){message.focus();message.select();$('quiz-status').textContent='Текст выделен. Нажмите Ctrl+C.'}});
$('quiz-calc').addEventListener('click',()=>{const service=$('jj-service');service.selectedIndex=answers[1].startsWith('Автоматизировать')?5:answers[1].startsWith('Доработать')?2:0;service.dispatchEvent(new Event('change'));const goal=$('jj-goal');if(!goal.value.trim()){goal.value=message.value;goal.dispatchEvent(new Event('input'))}});render();
})();

(()=>{const get=id=>document.getElementById(id);const goal=n=>{try{if(typeof window.ym==='function')window.ym(114655793,'reachGoal',n)}catch(e){}};document.querySelectorAll('[data-compare]').forEach(a=>a.addEventListener('click',()=>{const service=get('jj-service');service.selectedIndex=Number(a.dataset.compare);service.dispatchEvent(new Event('change'));goal('compare_selected')}));const items=[['Есть собственный сайт','Создать страницу компании'],['Сайт удобно открывается на телефоне','Проверить мобильную адаптацию'],['Услуги и цены понятны','Уточнить описание услуг и стоимости'],['Легко найти контакты и оставить заявку','Упростить обращение клиента'],['Есть фотографии работ или отзывы','Добавить реальные примеры и отзывы'],['Отслеживаются обращения с сайта','Настроить аналитику обращений']];const root=get('audit-checks');let result='';items.forEach(([label],i)=>{const l=document.createElement('label');l.className='audit-check';const c=document.createElement('input');c.type='checkbox';c.dataset.audit=String(i);l.append(c,document.createTextNode(label));root.append(l);c.addEventListener('change',()=>{render();goal('audit_changed')})});function render(){const missing=Array.from(root.querySelectorAll('input')).filter(c=>!c.checked).map(c=>items[Number(c.dataset.audit)][1]);const n=items.length-missing.length;get('audit-score').textContent=n+' из '+items.length;get('audit-bar').style.width=n/items.length*100+'%';const list=get('audit-list');list.replaceChildren();(missing.length?missing:['Все пункты отмечены. Можно обсудить более глубокий аудит.']).forEach(t=>{const li=document.createElement('li');li.textContent=t;list.append(li)});result='Самопроверка сайта Jaaabo: '+n+' из '+items.length+'\n'+(missing.length?'Что улучшить:\n'+missing.join('\n'):'Все пункты отмечены.');get('audit-send').href='https://t.me/Jaaabo?text='+encodeURIComponent(result);get('audit-status').textContent=''}get('audit-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(result);get('audit-status').textContent='Результат скопирован.';goal('audit_copied')}catch(e){const t=document.createElement('textarea');t.value=result;get('audit-status').replaceChildren(t);t.select();get('audit-status').append('Нажмите Ctrl+C, чтобы скопировать результат.')}});render()})();


(()=>{const $=id=>document.getElementById(id);const type=$('plan4-type'),name=$('plan4-name'),goal=$('plan4-goal'),material=$('plan4-material');const stages=[['Согласовать структуру и содержание сайта','Подготовить дизайн и мобильную версию','Настроить контакты и способ получения заявок','Проверить сайт и согласовать публикацию'],['Описать текущий процесс и сценарии','Согласовать функции и необходимые интеграции','Разработать и проверить решение','Согласовать запуск и обслуживание'],['Проверить текущий проект','Согласовать перечень изменений','Внести изменения и протестировать','Передать результат']];function render(){ $('plan4-title').textContent=type.value+(name.value.trim()?' · '+name.value.trim():''); const list=$('plan4-list');list.replaceChildren();const tasks=[ 'Уточнить задачу: '+goal.value, 'Материалы: '+material.value,...stages[type.selectedIndex===3?1:type.selectedIndex]];tasks.forEach(t=>{const li=document.createElement('li');li.textContent=t;list.append(li)});return $('plan4-title').textContent+'\n'+tasks.map((t,i)=>(i+1)+'. '+t).join('\n');} [type,name,goal,material].forEach(el=>el.addEventListener('input',render));render();$('plan4-calc').addEventListener('click',()=>{const service=$('jj-service'),description=$('jj-goal');service.selectedIndex=type.selectedIndex===3?5:type.selectedIndex;service.dispatchEvent(new Event('change'));const text=render();if(!description.value.includes(text))description.value+=(description.value.trim()?'\n\n':'')+text;description.dispatchEvent(new Event('input'));openCalc();location.hash='calculator';description.focus({preventScroll:true});});$('plan4-download').addEventListener('click',()=>{const u=URL.createObjectURL(new Blob([render()+'\n\nПредварительный план Jaaabo. Стоимость и сроки согласуются отдельно.'],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='jaaabo-project-plan.txt';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);$('plan4-status').textContent='План подготовлен к скачиванию.';});})();

(function(){const b=document.getElementById('jj-tools-toggle');const sections=[...document.querySelectorAll('.jj-extra-tool')];function show(open){sections.forEach(s=>s.hidden=!open);b.setAttribute('aria-expanded',String(open));b.textContent=open?'Скрыть дополнительные инструменты':'Дополнительные инструменты для бизнеса';}b.addEventListener('click',()=>show(b.getAttribute('aria-expanded')!=='true'));function hash(){if(sections.some(s=>'#'+s.id===location.hash)){show(true);requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());}}window.addEventListener('hashchange',hash);hash();})();
  window.addEventListener('hashchange',handleHash);
  handleHash();
})();
