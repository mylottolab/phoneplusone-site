/* 📊 위브 상품몰 방문 통계 (2026-12-25) — 부름 서버 shop_track (phoneplusone/sql/ppo_15_shop_stats.sql)
   남기는 것: 이 브라우저의 무작위 번호 · 본 화면 · 누른 단추 종류 · 들어온 곳 · 기기 종류 · 아이콘으로 열었는지
   남기지 않는 것: 이름 · 전화 · 로그인 계정 · IP 주소 */
(function () {
  'use strict';
  var A = window.AL || {}; if (!A.SUPABASE_URL || !A.SUPABASE_ANON) return;
  var URL = A.SUPABASE_URL + '/rest/v1/rpc/shop_track', ua = navigator.userAgent || '';
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  var vid = ls('wshop_vid');
  if (!vid || !/^[a-z0-9]{8,24}$/.test(vid)) { vid = ''; var c = 'abcdefghijklmnopqrstuvwxyz0123456789'; for (var i = 0; i < 16; i++) vid += c[Math.floor(Math.random() * 36)]; ls('wshop_vid', vid); }
  var q = new URLSearchParams(location.search), src = q.get('src') || '';
  if (!src && document.referrer) { try { var h = new window.URL(document.referrer).hostname.replace(/^www\./, ''); if (h && h !== location.hostname) src = h; } catch (e) {} }
  var icon = !!(window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true || src === 'home';
  var dev = /KAKAOTALK|NAVER|Instagram|FBAN|FBAV|Line\//i.test(ua) ? 'kakao' : /; wv\)/.test(ua) ? 'inapp' : /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'ios' : /Android/.test(ua) ? 'android' : 'pc';
  function page() { var h = decodeURIComponent((location.hash || '').replace(/^#/, '')); return h || 'home'; }
  function send(o) {
    o.vid = vid; o.src = src || null; o.dev = dev; o.icon = icon;
    try { fetch(URL, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: A.SUPABASE_ANON, Authorization: 'Bearer ' + A.SUPABASE_ANON }, body: JSON.stringify({ p: o }) }).catch(function () {}); } catch (e) {}
  }
  var last = '', lastAt = 0;
  function view() { var p = page(), n = Date.now(); if (p === last && n - lastAt < 3000) return; last = p; lastAt = n; send({ ev: 'view', page: p }); }
  window.addEventListener('hashchange', view);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', view); else view();
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('a,button'); if (!el) return;
    var href = el.getAttribute('href') || '', t = (el.textContent || '').trim(), lab = '';
    if (el.hasAttribute('data-install') || el.id === 'inst') lab = 'install';
    else if (/play\.google|apps\.apple/.test(href)) lab = 'store';
    else if (t.indexOf('🌐') === 0 || /웹에서 사기/.test(t)) lab = 'web';
    else if (t.indexOf('📤') === 0 || el.hasAttribute('data-share')) lab = 'share';
    else if (/gift|redeem/i.test(href) || t.indexOf('🎁') === 0) lab = 'gift';
    else if (/guide|help|intro/i.test(href) || t.indexOf('📖') === 0) lab = 'guide';
    else if (/^https?:/.test(href)) lab = 'link';
    if (!lab) return;   // 상품몰 안에서 옮겨 다니는 것은 「본 화면」으로 셉니다
    var tg = '';
    if (/^https?:/.test(href)) { try { var u = new window.URL(href); tg = u.hostname.replace(/^www\./, '') + u.pathname.replace(/\/$/, ''); } catch (x) {} }
    send({ ev: 'click', page: page(), label: lab, target: (tg || page()).slice(0, 60) });
  }, true);
  window.addEventListener('appinstalled', function () { send({ ev: 'install', page: page(), label: 'install' }); });
})();
