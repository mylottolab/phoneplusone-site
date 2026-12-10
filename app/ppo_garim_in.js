/* =====================================================================
   폰플러스원 안에서 여는 가림 화면 공통 (2026-12-02)
   app/gr/<room|shop|car|qr|bang>/ 아래 모든 화면 <head> 맨 앞에 sync_garim.py 가 넣어 줍니다.
   ① 가림 로그인이 없거나 · 다른 폰플러스원 사람 것이거나 · 12시간이 지났으면 → ppo_garim.html 로 (확인서 → 짝 계정 로그인)
   ② 결제 · 이용권 화면으로 가는 단추는 폰플러스원 요금제(ppo_plans.html)로 돌립니다 (각 앱의 스토어 상품은 PPO 앱에 없음)
   ③ 왼쪽 아래 「‹ 폰플러스원」 단추로 언제든 홈으로
   ===================================================================== */
(function () {
  'use strict';
  window.PPO_GARIM = true;
  var m = location.pathname.match(/\/gr\/(room|shop|car|qr|bang)\//);
  if (!m) return;
  var feat = m[1];
  var ROOT = location.pathname.slice(0, location.pathname.indexOf('/gr/') + 1);   // …/app/
  var GKEY = feat === 'room' ? 'dantok-auth' : feat === 'bang' ? 'dangolbang-auth' : 'sb-qmwaraittiurkynszjts-auth-token';
  var BKEY = 'sb-azredlrnvsssfjytaotb-auth-token';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function uid(k) { try { var s = JSON.parse(get(k) || 'null'); return s && s.user ? s.user.id : null; } catch (e) { return null; } }

  /* ① 로그인 확인 */
  var me = uid(BKEY);
  if (!me) { location.replace(ROOT + 'ppo_start.html'); return; }
  var at = +get('ppo_garim_at:' + GKEY) || 0;
  if (!uid(GKEY) || get('ppo_garim_for:' + GKEY) !== me || Date.now() - at > 12 * 3600e3) {
    var here = location.pathname.slice(ROOT.length) + location.search + location.hash;
    location.replace(ROOT + 'ppo_garim.html?go=' + feat + '&to=' + encodeURIComponent(here));
    return;
  }

  /* ② 결제 · 이용권 → 폰플러스원 요금제 */
  var PAY = /(^|\/)(aliascall_plans|aliascall_plans_ios|aliascall_recharge_mockup|aliascall_hotline_purchase|interp_buy|paid|plans?)\.html/i;
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (PAY.test(h)) { e.preventDefault(); e.stopPropagation(); location.href = ROOT + 'ppo_plans.html'; }
  }, true);
  /* 글 칸을 누르면 아이폰이 화면을 확대해 오른쪽이 잘리던 것 — 확대를 막고 폭을 화면에 맞춥니다 */
  function fitViewport() {
    var v = document.querySelector('meta[name=viewport]');
    if (!v) { v = document.createElement('meta'); v.name = 'viewport'; (document.head || document.documentElement).appendChild(v); }
    v.content = 'width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover';
  }
  fitViewport(); document.addEventListener('DOMContentLoaded', fitViewport);
  var EN = /^en/.test(get('alias_lang_v1') || '');
  var ent = null; try { ent = JSON.parse(get('ppo_garim_ent') || 'null'); } catch (e) {}
  var hasPlan = !!(ent && ent.plan && ent.until && new Date(ent.until) > new Date());

  var css = document.createElement('style');
  css.textContent =
    '.store-btns,.storebtn,[data-ios][data-play],#toBurum,#appStoreBtns,#backOld{display:none!important}' +
    '#acAcctPill,.bk-acct,#dgAcct{display:none!important}' +   /* 🔴 2026-12-08 각 앱 첫 화면 [로그인/로그아웃] — 폰플러스원 안에서는 폰플러스원 계정을 씀 */   /* 🔴 2026-12-08 스토어 단추 · 예전 첫 화면 (모든 가림 화면) */
    /* 🔴 2026-12-07 모임방(단톡방 복사): 스토어 단추 · 다른 휴대폰 방 가져오기 · 예전 첫 화면 · 계정 삭제는 폰플러스원 안에서는 숨김 */
    (feat === 'room' ? '#dtStore,#bRestore,#backOld,#dtTrialHint,.foot a[href="delete.html"]{display:none!important}' : '') +   /* 무료 7일 안내는 폰플러스원 요금제와 관계없어 숨김 */
    /* 🔴 2026-12-08 내 차(바로카 복사): 스토어 카드 · 로그아웃(연결용 가림 계정)은 폰플러스원 안에서는 숨김 */
    (feat === 'car' ? '#gpBox,#asBox,#out{display:none!important}' : '') +
    /* 🏠 2026-12-10 단골방: 계정 삭제는 폰플러스원 계정 화면에서 · 바탕화면 바로가기는 앱 안에서 안 되므로 숨김 */
    (feat === 'bang' ? 'a[href="delete.html"],#pinBtn,[data-a="pin"]{display:none!important}' : '') +
    /* 가게 창구 바로가기 단추도 앱 안에서는 숨김(손님용 app/dangol.html 에서만) */
    (feat === 'shop' ? '#pinShop{display:none!important}' : '') +
    /* 인쇄할 때는 앱의 「화면 폭에 맞춤」을 풀어야 A4 에 스티커가 잘리지 않습니다 */
    '@media print{html:root,html:root>body{max-width:none!important;overflow:visible!important}}' +
    (hasPlan ? '#subReminderBanner{display:none!important}' : '') +
    /* 오른쪽 가장자리 작은 손잡이 — 메뉴를 가리지 않게. 위아래로 끌어 옮길 수 있고 자리를 기억합니다 */
    '#ppoHome{position:fixed;right:0;top:var(--ppo-home-top,42%);z-index:2147483000;width:34px;padding:10px 0 9px 3px;' +
    'display:flex;flex-direction:column;align-items:center;gap:3px;border-radius:14px 0 0 14px;background:#1d4ed8;color:#fff;' +
    'font:800 10px/1.15 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;text-decoration:none;' +
    'box-shadow:-2px 3px 12px rgba(0,0,0,.28);opacity:.88;touch-action:none;-webkit-user-select:none;user-select:none;' +
    'padding-right:env(safe-area-inset-right,0px)}' +
    '#ppoHome svg{width:18px;height:18px}#ppoHome span{writing-mode:vertical-rl;letter-spacing:1px}';
  (document.head || document.documentElement).appendChild(css);

  /* ③ 홈 손잡이 */
  function addHome() {
    if (document.getElementById('ppoHome') || !document.body) return;
    var a = document.createElement('a');
    a.id = 'ppoHome'; a.href = ROOT + 'ppo_start.html';
    a.setAttribute('aria-label', EN ? 'PhonePlusOne home' : '폰플러스원 홈');
    a.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg><span>' + (EN ? 'PPO' : '폰플러스원') + '</span>';
    var top = +get('ppo_home_top'); if (top > 5 && top < 90) document.documentElement.style.setProperty('--ppo-home-top', top + '%');
    var y0 = null, t0 = 0, moved = false;
    a.addEventListener('pointerdown', function (e) { y0 = e.clientY; t0 = a.getBoundingClientRect().top; moved = false; try { a.setPointerCapture(e.pointerId); } catch (x) {} });
    a.addEventListener('pointermove', function (e) {
      if (y0 === null) return;
      var dy = e.clientY - y0; if (!moved && Math.abs(dy) < 6) return;
      moved = true;
      var pct = Math.min(88, Math.max(8, (t0 + dy) / innerHeight * 100));
      document.documentElement.style.setProperty('--ppo-home-top', pct + '%');
      try { localStorage.setItem('ppo_home_top', pct.toFixed(1)); } catch (x) {}
    });
    a.addEventListener('pointerup', function () { y0 = null; });
    a.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } });
    document.body.appendChild(a);

    /* 요금제가 없을 때 가림콜 구독 안내 → 폰플러스원 요금제 안내로 */
    var b = document.getElementById('subReminderBanner');
    if (b && !hasPlan) {
      b.removeAttribute('data-i18n');
      b.innerHTML = EN ? '💡 Pick a PhonePlusOne plan first to use this. <a href="' + ROOT + 'ppo_plans.html">See plans</a>'
                       : '💡 폰플러스원 요금제를 먼저 고르시면 바로 쓰실 수 있어요. <a href="' + ROOT + 'ppo_plans.html">요금제 보기</a>';
    }
  }
  /* 🔴 2026-12-07 모임방: 맨 위 「단톡방」 이름을 「모임방」으로 · 아래쪽 「계정 삭제」 앞의 「 · 」도 정리 */
  function roomName() {
    if (feat !== 'room') return;
    var nm = EN ? 'Rooms' : '모임방';
    var lg = document.querySelector('.top .logo');
    if (lg) for (var i = 0; i < lg.childNodes.length; i++) { var n = lg.childNodes[i]; if (n.nodeType === 3 && /단톡방|DanTok/i.test(n.nodeValue)) n.nodeValue = nm; }
    if (/^단톡방|DanTok/.test(document.title)) document.title = nm + (EN ? ' · PhonePlusOne' : ' · 폰플러스원');
    var d = document.querySelector('.foot a[href="delete.html"]');
    if (d && d.previousSibling && d.previousSibling.nodeType === 3) d.previousSibling.nodeValue = d.previousSibling.nodeValue.replace(/\s*·\s*$/, '');
  }
  function ready() { addHome(); roomName(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
