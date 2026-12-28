// Счётчик студии: без cookie, посетителю в браузер ничего не пишет. Метка из ссылки (?k=vetka) показывает, чьё сообщение открыли.
{
  const me = document.currentScript, url = new URL(location.href), k = (url.searchParams.get('k') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24)
  const from = document.referrer ? new URL(document.referrer).hostname : '', inside = from === location.hostname
  let svoi = false; try { if (k === 'svoi') localStorage.setItem('svoi', 1); svoi = !!localStorage.getItem('svoi') } catch {} // открыли ?k=svoi: это мы сами, не считаем
  const send = s => { if (svoi || navigator.webdriver || navigator.doNotTrack === '1') return
    const b = new URLSearchParams({s, p: location.pathname.toLowerCase().replace(/index\.html$/, ''), r: inside ? '' : from, k, d: innerWidth < 760 ? 'm' : 'k'})
    try { navigator.sendBeacon(me.dataset.s, b) } catch {} if (window.ym && window.nomerYM) ym(nomerYM, 'reachGoal', s) }
  if (k) { url.searchParams.delete('k'); history.replaceState(null, '', url) // дальше по ссылке метка не уедет
    for (const a of document.links) if (a.hostname === location.hostname && a.pathname !== location.pathname) { const u = new URL(a.href); u.searchParams.set('k', k); a.href = u } }
  send(inside ? 'stranica' : 'zahod')
  addEventListener('click', e => { const a = e.target.closest && e.target.closest('a'); if (!a) return
    if (a.hostname === 't.me') send('telegram'); else if (a.protocol === 'mailto:') send('pochta'); else if (/\/demo\//.test(location.pathname) && a.hash === '#svyaz') send('hochu') }, true)
  addEventListener('zayavka', () => send('zayavka'))

  /* Яндекс Метрика: только если вписан номер и только после согласия */
  const nomer = me.dataset.metrika, okno = document.getElementById('kuki')
  if (nomer && okno) {
    const on = () => { window.nomerYM = +nomer; window.ym = window.ym || function () { (ym.a = ym.a || []).push(arguments) }; ym.l = Date.now(); const t = document.createElement('script'); t.async = true; t.src = 'https://mc.yandex.ru/metrika/tag.js'; document.head.append(t); ym(nomerYM, 'init', {clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: false}) }
    let v = null; try { v = localStorage.getItem('kuki') } catch {}
    if (v === 'da') on(); else if (v !== 'net') okno.hidden = false
    okno.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; try { localStorage.setItem('kuki', b.value) } catch {} okno.hidden = true; if (b.value === 'da' && !window.ym) on() })
    for (const b of document.querySelectorAll('[data-kuki]')) b.addEventListener('click', () => { if (window.ym) { for (const c of document.cookie.split('; ')) if (/^_ym/.test(c)) document.cookie = c.split('=')[0] + '=; Max-Age=0; path=/; domain=.' + location.hostname; try { localStorage.removeItem('kuki') } catch {} location.reload() } else okno.hidden = false })
  }
}
