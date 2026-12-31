'use strict';
(() => {
  const config = window.SOL_GIFT_ANALYTICS || {};
  const id = Number(config.metrikaId);
  let enabled = false;
  const goals = new Set(['doors_enter','door_select','world_open','wish_complete','card_created','share_click','sound_on']);
  const gifts = new Set(['freedom','bloom','expression','warmth','adventure','inspiration','possibility']);
  const sessionSeen = new Set();
  window.solGiftTrack = (goal, gift) => {
    if (!enabled || !goals.has(goal) || typeof window.ym !== 'function') return;
    const params = gifts.has(gift) ? {gift} : undefined;
    try { window.ym(id, 'reachGoal', goal, params); } catch (_) { /* no analytics failure can interrupt the gift */ }
  };
  if (!Number.isInteger(id) || id <= 0 || !/^https?:$/.test(location.protocol)) return;
  const storageKey = 'solgift-doors-stats-v1-' + id;
  let choice = null;
  try { choice = localStorage.getItem(storageKey); } catch (_) {}
  const bar = document.createElement('aside'); bar.className = 'analytics-consent'; bar.hidden = true;
  bar.setAttribute('aria-label','Необязательная статистика');
  const h = document.createElement('strong'); h.textContent = 'Помочь улучшить подарок?';
  const p = document.createElement('span'); p.textContent = ' Яндекс Метрика — только с вашего согласия.';
  const msg = document.createElement('p'); msg.append(h, p);
  if (typeof config.privacyUrl === 'string' && config.privacyUrl.startsWith('https://')) {
    const link=document.createElement('a');link.textContent='Подробнее';link.href=config.privacyUrl;link.rel='noopener';link.target='_blank';link.setAttribute('aria-label','Политика конфиденциальности');msg.append(' ',link);
  }
  const row = document.createElement('div'); row.className='analytics-actions';
  const yes=document.createElement('button');yes.type='button';yes.textContent='Разрешить';
  const no=document.createElement('button');no.type='button';no.textContent='Без статистики';
  row.append(yes,no);bar.append(msg,row);
  const header=document.querySelector('header'); if(header&&header.parentNode) header.insertAdjacentElement('afterend',bar); else document.body.append(bar);
  const settings=document.createElement('button');settings.type='button';settings.className='analytics-settings';settings.textContent='Настройки статистики';document.querySelector('footer')?.append(settings);
  function remember(v){choice=v;try{localStorage.setItem(storageKey,v);}catch(_){}}
  function start(){if(enabled)return;enabled=true;window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments)};window.ym.l=Date.now();const s=document.createElement('script');s.async=true;s.src='https://mc.yandex.ru/metrika/tag.js';s.onerror=()=>{enabled=false;};document.head.append(s);window.ym(id,'init',{clickmap:false,trackLinks:false,accurateTrackBounce:false,webvisor:false});}
  yes.addEventListener('click',()=>{remember('yes');bar.hidden=true;start();});
  no.addEventListener('click',()=>{const wasEnabled=enabled;enabled=false;remember('no');bar.hidden=true;if(wasEnabled)location.reload();});
  settings.addEventListener('click',()=>{if(enabled){h.textContent='Статистика включена.';p.textContent=' Чтобы отключить, нажмите «Без статистики» — страница перезагрузится.';}else{h.textContent='Помочь улучшить подарок?';p.textContent=' Яндекс Метрика — только с вашего согласия.';}bar.hidden=!bar.hidden;});
  if(choice==='yes')start();else if(choice!=='no')bar.hidden=false;
})();
