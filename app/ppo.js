/* =====================================================================
   폰플러스원 — 화면 공통 (2026-12-01)
   부름 화면 코드(alias_common.js) · 와파(wafa.js) 다음에 부릅니다. 로그인 · 서버(AL.sb)는 부름 서버 그대로.
   ■ 요금제 · 남은 양: ppo_status   ■ 결제: 앱의 AliasNative → 서버 ppo-verify 가 스토어에 직접 확인
   ■ 언어: 부름과 같은 칸(alias_lang_v1). 지금은 한국어 · 영어, 나머지 14개 언어는 PPO.S 에 칸만 더하면 됩니다.
   ===================================================================== */
(function () {
  'use strict';
  var P = window.PPO = window.PPO || {};
  var LK = 'alias_lang_v1';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  var pref = get(LK);
  P.lang = pref === 'en' || (pref && pref !== 'kr' && pref !== 'ko') || (!pref && !/^ko/i.test(navigator.language || 'ko')) ? 'en' : 'ko';
  P.en = P.lang === 'en';
  document.documentElement.lang = P.lang;

  /* 글 — [한국어, English] */
  P.S = {
    app: ['폰플러스원', 'PhonePlusOne'],
    back: ['‹ 뒤로', '‹ Back'], home: ['홈', 'Home'],
    login: ['가입 · 로그인', 'Sign up · Log in'], logout: ['로그아웃', 'Log out'],
    hello: ['기존 전화망이 못 하던 일을 제대로 채워 주는 필수 아이템', 'The essential add-on that fills what your phone network can’t do'],
    helloD: ['번호 숨김 · 핫라인 · 모임방 · 가게 창구 · 긴급등록 QR · AI 통역까지 한 앱에.', 'Hidden numbers, hotlines, rooms, shop desk, emergency QR and AI interpreting in one app.'],
    slogan: ['폰 사면 폰플러스원부터.', 'New phone? PhonePlusOne first.'],
    noPlan: ['아직 요금제가 없어요', 'No plan yet'], pickPlan: ['요금제 고르기', 'Choose a plan'],
    myPlan: ['내 요금제', 'My plan'], until: ['다음 결제', 'Renews'], untilEnd: ['쓸 수 있는 날', 'Active until'],
    left: ['남은 양', 'Remaining'], thisMonth: ['이번 달', 'This month'],
    voice: ['음성통화', 'Voice'], video: ['영상통화', 'Video'], interp: ['AI 통역', 'AI interpreting'],
    notify: ['동시통보', 'Broadcast'], onetime: ['1회용 연락처', 'One-time contacts'], storage: ['저장공간', 'Storage'],
    unlimited: ['무제한', 'Unlimited'], min: ['분', ' min'], people: ['명', ''], count: ['개', ''],
    planLeft: ['요금제', 'Plan'], topLeft: ['보충권', 'Top-up'],
    changePlan: ['요금제 바꾸기', 'Change plan'], topup: ['보충권', 'Top-ups'], gift: ['선물하기', 'Send a gift'], giftBox: ['선물함', 'Gift box'],
    monthly: ['매달', 'Monthly'], yearly: ['1년 (1개월 더)', 'Yearly (+1 month)'],
    perMonth: ['원/월', ' KRW/mo'], perYear: ['원/년', ' KRW/yr'], won: ['원', ' KRW'],
    current: ['쓰는 중', 'Current'], start: ['시작하기', 'Start'], change: ['이걸로 바꾸기', 'Switch to this'],
    allFeatures: ['모든 기능이 모든 요금제에 들어 있고, 쓸 수 있는 양만 다릅니다.', 'Every feature is in every plan — only the amounts differ.'],
    autoRenew: ['자동 갱신 · 언제든 해지할 수 있어요', 'Auto-renews · cancel anytime'],
    yearNote: ['1년 결제는 12개월 값으로 13개월을 씁니다.', 'Yearly: pay 12 months, use 13.'],
    buy: ['구매', 'Buy'], noExpire: ['저장공간 말고는 기한이 없어요', 'No expiry (except storage)'], storageMonth: ['이번 달만', 'This month only'],
    webOnly: ['구매는 폰플러스원 앱에서 할 수 있어요', 'Purchases are available in the PhonePlusOne app'],
    paying: ['결제창을 여는 중…', 'Opening payment…'], payOk: ['결제가 확인됐어요', 'Payment confirmed'],
    payCancel: ['결제를 취소했어요', 'Payment canceled'], payPending: ['결제가 끝나면 자동으로 반영돼요', 'It will apply once payment completes'],
    payErr: ['결제를 확인하지 못했어요. 앱을 완전히 닫았다 열면 다시 확인합니다.', 'We could not confirm the payment. Fully close and reopen the app to retry.'],
    err: ['잠시 문제가 생겼어요. 다시 시도해 주세요.', 'Something went wrong. Please try again.'],
    soon: ['곧 연결', 'Coming soon'],
    tCall: ['전화', 'Phone'], tCallD: ['번호판 · 최근 통화', 'Keypad · recents'],
    tContacts: ['연락처', 'Contacts'], tContactsD: ['사람마다 보이는 나 · 대화', 'Your faces · chats'],
    tNumber: ['내 번호', 'My numbers'], tNumberD: ['위브번호 · 좋은 번호', 'Weave numbers · premium'],
    tDirect: ['바로 연결 번호', 'Direct number'], tDirectD: ['걸면 바로 울려요', 'Rings right away'],
    tAlias: ['별칭 번호', 'Alias number'], tAliasD: ['수락하면 연결돼요', 'Connects after accept'],
    tTopup: ['보충권', 'Top-ups'], tTopupD: ['모자랄 때만', 'Only when needed'], tGiftD: ['요금제 · 통역 선물', 'Plans · interpreting'],
    tInterp: ['마주 보고 통역', 'Face-to-face'], tInterpD: ['13개 언어', '13 languages'],
    tHotline: ['핫라인', 'Hotline'], tHotlineD: ['누르면 바로 그 사람', 'One tap to one person'],
    tRoom: ['모임방', 'Rooms'], tShop: ['가게 창구', 'Shop desk'], tCar: ['내 차', 'My car'], tQr: ['긴급등록 QR', 'Emergency QR'],
    tUsage: ['나 · 요금', 'Me · Plan'], tGift: ['선물', 'Gifts'],
    weaveNo: ['내 위브번호', 'My Weave numbers'], noNumber: ['아직 번호가 없어요', 'No number yet'], getNumber: ['번호 받기', 'Get a number'],
    numNote: ['위브번호는 위브 사용자끼리만 연결되는 앱 전용 번호입니다. 112 · 119 등 긴급전화는 휴대폰의 기본 전화를 이용해 주세요.',
              'Weave numbers connect only between Weave users. For 112 / 119 and other emergencies, use your phone’s built-in dialer.'],
  };
  P.t = function (k) { var v = P.S[k]; return v ? v[P.en ? 1 : 0] : k; };
  P.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  P.krw = function (n) { return Number(n || 0).toLocaleString('ko-KR'); };
  P.toast = function (msg) {
    var t = document.createElement('div'); t.className = 'ppo-toast'; t.textContent = msg; document.body.appendChild(t);
    setTimeout(function () { t.classList.add('out'); }, 2600); setTimeout(function () { t.remove(); }, 3100);
  };
  P.rpc = async function (fn, args) {
    var r = await AL.sb.rpc(fn, args || {});
    if (r.error) throw r.error;
    return r.data;
  };
  P.session = async function () { return (await AL.sb.auth.getSession()).data.session; };
  P.needLogin = function (next) { location.href = 'alias_auth.html?next=' + encodeURIComponent(next || location.pathname.split('/').pop() + location.search); };

  /* 요금제 이름 (서버 ppo_plans 와 같은 코드) */
  P.PLAN_NAMES = { essential: ['에센셜', 'Essential'], lite: ['라이트', 'Lite'], basic: ['베이직', 'Basic'],
                   plus: ['플러스', 'Plus'], pro: ['프로', 'Pro'], signature: ['시그니처', 'Signature'] };
  P.planName = function (code) { var n = P.PLAN_NAMES[code]; return n ? n[P.en ? 1 : 0] : code; };

  P._st = null;
  P.status = async function (force) {
    if (P._st && !force) return P._st;
    P._st = await P.rpc('ppo_status');
    return P._st;
  };

  /* 부름 · 와파 화면이 묻는 「이용권이 있나」에 폰플러스원 요금제도 넣습니다 (서버 bn_plan_ok 와 같은 판단) */
  if (window.AL && AL.myPlan) {
    var orig = AL.myPlan;
    AL.myPlan = async function (force) {
      try {
        var st = await P.status(force);
        if (st && st.plan) { AL._plan = { state: 'active', active: true, until: st.until, bonus_ready: false, ppo: st.plan.code }; return AL._plan; }
      } catch (e) {}
      return orig.call(AL, force);
    };
  }

  /* ── 결제 ──────────────────────────────────────────────────────── */
  P.native = function () { return window.AliasNative || null; };
  P.inApp = function () { var n = P.native(); return !!(n && typeof n.storeBuy === 'function'); };
  P.onDone = null;                         // 화면이 정해 두면 결제 결과를 받음
  var GK = 'ppo_gift_intent';
  P.subscribe = async function (code, yearly) {
    var n = P.native();
    if (!(n && typeof n.storeSubscribe === 'function')) { P.toast(P.t('webOnly')); return false; }
    var s = await P.session(); if (!s) { P.needLogin(); return false; }
    /* 상품 = ppo_<요금제>_m | _y, 기본 요금제 = monthly | yearly, 세 번째 = 로그인한 사람 id(서버가 누구 구독인지 확인) */
    var sku = 'ppo_' + code + (yearly ? '_y' : '_m');
    /* 아이폰 껍데기는 두 번째 값(기본 요금제)을 애플 상품 번호로 씁니다 → 아이폰에서는 상품 번호를 그대로 넘김 */
    var ios = (AL.platform && AL.platform() === 'ios') || /iPhone|iPad|iPod/.test(navigator.userAgent);
    n.storeSubscribe(sku, ios ? sku : (yearly ? 'yearly' : 'monthly'), s.user.id);
    return true;
  };
  P.buy = async function (sku, gift) {
    var n = P.native();
    if (!(n && typeof n.storeBuy === 'function')) { P.toast(P.t('webOnly')); return false; }
    var s = await P.session(); if (!s) { P.needLogin(); return false; }
    try { if (gift) sessionStorage.setItem(GK, JSON.stringify({ sku: sku, gift: gift, at: Date.now() })); else sessionStorage.removeItem(GK); } catch (e) {}
    n.storeBuy(sku);
    return true;
  };
  P.manageSubs = function () {
    var n = P.native(); if (n && typeof n.storeManage === 'function') { n.storeManage(); return; }
    location.href = (AL.platform && AL.platform() === 'ios') ? 'https://apps.apple.com/account/subscriptions'
      : 'https://play.google.com/store/account/subscriptions?package=com.weaveapp.phoneplusone';
  };
  function giftFor(sku) {
    try {
      var g = JSON.parse(sessionStorage.getItem(GK) || 'null');
      if (g && g.sku === sku && Date.now() - g.at < 30 * 60 * 1000) return g.gift;
    } catch (e) {}
    return null;
  }
  var busy = {};
  async function verify(ev) {
    var token = ev.a; if (!token || busy[token]) return; busy[token] = true;
    var done = function (o) { try { if (P.onDone) P.onDone(o); else P.toast(o.ok ? P.t('payOk') : (o.canceled ? P.t('payCancel') : o.pending ? P.t('payPending') : (o.error || P.t('payErr')))); } catch (e) {} };
    try {
      var s = await P.session(); if (!s) throw new Error('login');
      var gift = giftFor(ev.sku);
      var res = await fetch(AL.SUPABASE_URL + '/functions/v1/ppo-verify', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + s.access_token },
        body: JSON.stringify({ productId: ev.sku, purchaseToken: token, gift: gift || undefined }) });
      var out = {}; try { out = await res.json(); } catch (e) {}
      var n = P.native();
      /* 소모성(보충권 · 선물 · 번호)과 애플 거래는 서버 확인 뒤 정리해야 다시 살 수 있습니다. 구글 구독은 서버가 확인(acknowledge)만. */
      if (out && out.consume && n && n.storeConsume) { try { n.storeConsume(token); } catch (e) {} }
      else if (out && out.ok && /^apple:/.test(token) && n && n.storeConsume) { try { n.storeConsume(token); } catch (e) {} }
      if (!res.ok || !out.ok) { done({ ok: false, canceled: !!out.canceled, pending: !!out.pending, later: !!out.later, error: out.error }); return; }
      if (gift) { try { sessionStorage.removeItem(GK); } catch (e) {} }
      P._st = null; AL._plan = null;
      done(Object.assign({ ok: true, sku: ev.sku }, out));
    } catch (e) { done({ ok: false, error: P.t('payErr') }); }
    finally { delete busy[token]; }
  }
  var prev = window.AL && AL.onStoreEvent;
  var handler = function (ev) {
    ev = ev || {};
    if (!/^ppo_/.test(String(ev.sku || '')) && ev.kind === 'storePurchase' && typeof prev === 'function') return prev(ev);
    var d = function (o) { if (P.onDone) P.onDone(o); else if (o.canceled) P.toast(P.t('payCancel')); else if (o.pending) P.toast(P.t('payPending')); };
    if (ev.kind === 'storeCanceled') return d({ ok: false, canceled: true });
    if (ev.kind === 'storePending') return d({ ok: false, pending: true });
    if (ev.kind === 'storeOwned') { try { P.native().storeRecover && P.native().storeRecover(); } catch (e) {} return d({ ok: false, error: 'owned' }); }
    if (ev.kind === 'storeError') return d({ ok: false, error: ev.a || ev.code || '' });
    if (ev.kind === 'storePurchase') return verify(ev);
  };
  if (window.AL) AL.onStoreEvent = handler;
  window.acStoreEvent = handler;
  P.storeReady = function () {
    var n = P.native();
    setTimeout(function () { try { n && n.storeFlush && n.storeFlush(); } catch (e) {} try { n && n.storeRecover && n.storeRecover(); } catch (e) {} }, 800);
  };

  /* ── 화면 틀 ─────────────────────────────────────────────────── */
  P.top = function (title, back) {
    var h = document.createElement('header'); h.className = 'ppo-top';
    h.innerHTML = (back ? '<a class="ppo-back" href="' + P.esc(back) + '" aria-label="' + P.t('back') + '">‹</a>' : '<span class="ppo-mark">PhonePlus<b>+1</b></span>') +
      (title ? '<h1>' + P.esc(title) + '</h1>' : '');
    document.body.prepend(h);
  };
  P.nav = function (on) {
    var items = [['ppo_start.html', '🏠', 'home'], ['wafa_dial.html', '📞', 'tCall'], ['alias_contacts.html', '👤', 'tContacts'],
                 ['ppo_gift.html', '🎁', 'tGift'], ['ppo_usage.html', '⚙️', 'tUsage']];
    var n = document.createElement('nav'); n.className = 'ppo-nav'; n.setAttribute('aria-label', 'menu');
    n.innerHTML = items.map(function (x) { return '<a href="' + x[0] + '"' + (x[2] === on ? ' class="on" aria-current="page"' : '') + '><span>' + x[1] + '</span>' + P.t(x[2]) + '</a>'; }).join('');
    document.body.appendChild(n); document.body.classList.add('has-nav');
  };
  P.meter = function (key, m) {
    /* m = { plan, used, plan_left, topup_left } · 음성 · 영상 · 통역은 초 단위 */
    var sec = key === 'voice' || key === 'video' || key === 'interp';
    var unit = sec ? P.t('min') : (key === 'notify' ? P.t('people') : P.t('count'));
    var f = function (v) { return P.krw(sec ? Math.floor((v || 0) / 60) : (v || 0)); };
    var unl = m.plan === null;
    var pct = unl ? 100 : (m.plan > 0 ? Math.max(0, Math.min(100, Math.round(100 * (m.plan_left || 0) / m.plan))) : 0);
    return '<div class="ppo-meter"><div class="row"><b>' + P.t(key) + '</b><span>' +
      (unl ? P.t('unlimited') : f(m.plan_left) + unit + ' <small>/ ' + f(m.plan) + unit + '</small>') + '</span></div>' +
      '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
      (m.topup_left > 0 ? '<div class="top">+ ' + P.t('topLeft') + ' ' + f(m.topup_left) + unit + '</div>' : '') + '</div>';
  };
})();
