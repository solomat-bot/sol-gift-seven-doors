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
  const h = document.createElement('strong'); h.textContent = 'Помочь улучшить подарки?';
  const p = document.createElement('p'); p.textContent = 'Можно разрешить Яндекс Метрике собирать статистику посещений и действий. Сервис может использовать технические данные и cookies. Мы не запрашиваем имя или контакты. Без согласия подарок работает полностью.';
  const row = document.createElement('div'); row.className='analytics-actions';
  const yes=document.createElement('button');yes.type='button';yes.textContent='Разрешить';
  const no=document.createElement('button');no.type='button';no.textContent='Без статистики';
  row.append(yes,no);bar.append(h,p,row);
  if (typeof config.privacyUrl === 'string' && config.privacyUrl.startsWith('https://')) {
    const link=document.createElement('a');link.textContent='Конфиденциальность';link.href=config.privacyUrl;link.rel='noopener';link.target='_blank';bar.append(link);
  }
  document.body.append(bar);
  const settings=document.createElement('button');settings.type='button';settings.className='analytics-settings';settings.textContent='Настройки статистики';document.querySelector('footer')?.append(settings);
  function remember(v){choice=v;try{localStorage.setItem(storageKey,v);}catch(_){}}
  function start(){if(enabled)return;enabled=true;window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments)};window.ym.l=Date.now();const s=document.createElement('script');s.async=true;s.src='https://mc.yandex.ru/metrika/tag.js';s.onerror=()=>{enabled=false;};document.head.append(s);window.ym(id,'init',{clickmap:false,trackLinks:false,accurateTrackBounce:false,webvisor:false});}
  yes.addEventListener('click',()=>{remember('yes');bar.hidden=true;start();});
  no.addEventListener('click',()=>{const wasEnabled=enabled;enabled=false;remember('no');bar.hidden=true;if(wasEnabled)location.reload();});
  settings.addEventListener('click',()=>{p.textContent=enabled?'Статистика включена. Можно отключить её; страница перезагрузится, и прохождение начнётся заново.':'Статистика необязательна. При согласии Яндекс Метрика получит технические данные и информацию о действиях. Подарок работает и без неё.';bar.hidden=!bar.hidden;});
  if(choice==='yes')start();else if(choice!=='no')bar.hidden=false;
})();
