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
  /* 🔴 2026-12-08 주간 · 야간 — 「나 · 요금」의 모양 설정(alias_theme_v1)과 같은 칸. auto 면 휴대폰 설정을 따름 */
  P.themeMode = function () { try { var t = JSON.parse(get('alias_theme_v1') || '{}'); return t.mode === 'light' || t.mode === 'dark' ? t.mode : 'auto'; } catch (e) { return 'auto'; } };
  (function () { var m = P.themeMode(); if (m !== 'auto') document.documentElement.setAttribute('data-theme', m); })();
  P.isDark = function () {
    var a = document.documentElement.getAttribute('data-theme');
    if (a) return a === 'dark';
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  };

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
    tRoom: ['모임방', 'Rooms'], tBang: ['단골방', 'Regulars'], tBangD: ['동네 가게 단골 모임', 'Local shop regulars'], tShop: ['가게 창구', 'Shop desk'], tCar: ['내 차', 'My car'], tQr: ['긴급등록 QR', 'Emergency QR'],
    tRoomD: ['모임 · 동창 단톡방', 'Group chat rooms'], tShopD: ['가게 손님 창구', 'Desk for your shop'], tCarD: ['번호 없이 주차 연락', 'Parking contact, no number'], tQrD: ['차 · 물건 · 아이 비상연락', 'Emergency contact QR'],
    tUsage: ['나 · 요금', 'Me · Plan'], tGift: ['선물', 'Gifts'],
    weaveNo: ['내 위브번호', 'My Weave numbers'], noNumber: ['아직 번호가 없어요', 'No number yet'], getNumber: ['번호 받기', 'Get a number'], getFree: ['필요하면 무료로 받기', 'Get one free if needed'],
    aliasHelpQ: ['별칭 번호가 뭔가요?', 'What is an alias number?'],
    aliasHelpT: ['꼭 받지 않으셔도 돼요 — 필요한 경우에만', 'Optional — only if you need it'],
    aliasHelpB: ['평소에는 위의 <b>바로 연결 번호</b> 하나면 충분합니다.<br>별칭 번호는 중고거래 · 처음 만나는 사람처럼 <b>내 번호를 알려 주기 싫은 상대</b>에게 주는 두 번째 번호예요. 걸려 오면 바로 울리지 않고, <b>내가 수락해야</b> 연결됩니다.<br>요금제에 무료로 들어 있으니, 필요해지면 그때 받으세요.',
                 'For everyday calls, your <b>direct number</b> above is all you need.<br>An alias number is a second number for people you <b>don’t want to give your number to</b> — online sellers, first meetings. Calls don’t ring right away; they connect <b>only when you accept</b>.<br>It’s included free in your plan, so get one only when you need it.'],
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
  P.buy = async function (sku, gift, target) {   // target: 'wafa' = 바로 연결 번호 (없으면 별칭 번호 · 요금 상품)
    var n = P.native();
    if (!(n && typeof n.storeBuy === 'function')) { P.toast(P.t('webOnly')); return false; }
    var s = await P.session(); if (!s) { P.needLogin(); return false; }
    try { if (gift || target) sessionStorage.setItem(GK, JSON.stringify({ sku: sku, gift: gift || null, target: target || null, at: Date.now() })); else sessionStorage.removeItem(GK); } catch (e) {}
    n.storeBuy(sku);
    return true;
  };
  P.manageSubs = function () {
    var n = P.native(); if (n && typeof n.storeManage === 'function') { n.storeManage(); return; }
    location.href = (AL.platform && AL.platform() === 'ios') ? 'https://apps.apple.com/account/subscriptions'
      : 'https://play.google.com/store/account/subscriptions?package=com.weaveapp.phoneplusone';
  };
  function intentFor(sku) {
    try {
      var g = JSON.parse(sessionStorage.getItem(GK) || 'null');
      if (g && g.sku === sku && Date.now() - g.at < 30 * 60 * 1000) return g;
    } catch (e) {}
    return null;
  }
  function giftFor(sku) { var g = intentFor(sku); return g && g.gift || null; }
  var busy = {};
  async function verify(ev) {
    var token = ev.a; if (!token || busy[token]) return; busy[token] = true;
    var done = function (o) { try { if (P.onDone) P.onDone(o); else P.toast(o.ok ? P.t('payOk') : (o.canceled ? P.t('payCancel') : o.pending ? P.t('payPending') : (o.error || P.t('payErr')))); } catch (e) {} };
    try {
      var s = await P.session(); if (!s) throw new Error('login');
      var gift = giftFor(ev.sku), it = intentFor(ev.sku), target = it && it.target || undefined;
      var res = await fetch(AL.SUPABASE_URL + '/functions/v1/ppo-verify', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + s.access_token },
        body: JSON.stringify({ productId: ev.sku, purchaseToken: token, gift: gift || undefined, target: target }) });
      var out = {}; try { out = await res.json(); } catch (e) {}
      var n = P.native();
      /* 소모성(보충권 · 선물 · 번호)과 애플 거래는 서버 확인 뒤 정리해야 다시 살 수 있습니다. 구글 구독은 서버가 확인(acknowledge)만. */
      if (out && out.consume && n && n.storeConsume) { try { n.storeConsume(token); } catch (e) {} }
      else if (out && out.ok && /^apple:/.test(token) && n && n.storeConsume) { try { n.storeConsume(token); } catch (e) {} }
      if (!res.ok || !out.ok) { done({ ok: false, canceled: !!out.canceled, pending: !!out.pending, later: !!out.later, error: out.error }); return; }
      if (it) { try { sessionStorage.removeItem(GK); } catch (e) {} }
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
  /* ── 화면A(체계형) · 화면B(그림형) — 앱 전체에 적용, 고른 것은 이 휴대폰에 기억 ── */
  var MK = 'ppo_home_mode';
  P.mode = (function () { try { return localStorage.getItem(MK) === 'b' ? 'b' : 'a'; } catch (e) { return 'a'; } })();
  P.isB = P.mode === 'b';
  if (P.isB) document.documentElement.classList.add('mode-b');
  P.setMode = function (m) { try { localStorage.setItem(MK, m === 'b' ? 'b' : 'a'); } catch (e) {} location.reload(); };
  P.modeSwitch = function (cls) {
    return '<div class="ppo-ab ' + (cls || '') + '" role="group" aria-label="' + (P.en ? 'Screen style' : '화면 형태') + '">' +
      '<button type="button" data-ab="a" class="' + (P.isB ? '' : 'on') + '" aria-pressed="' + !P.isB + '">' + (P.en ? 'A · List' : 'A 체계형') + '</button>' +
      '<button type="button" data-ab="b" class="' + (P.isB ? 'on' : '') + '" aria-pressed="' + P.isB + '">' + (P.en ? 'B · Visual' : 'B 그림형') + '</button></div>';
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ab]');
    if (b && (b.dataset.ab === 'b') !== P.isB) P.setMode(b.dataset.ab);
  });

  P.top = function (title, back) {
    var h = document.createElement('header'); h.className = 'ppo-top';
    /* 🔴 2026-12-07 한국어 화면은 스토어 이름 그대로 「폰플러스원」 · A/B 전환은 홈과 「나 · 요금」에만(작은 폰에서 제목이 잘려서) */
    var page = (location.pathname.split('/').pop() || '');
    var sw = !back || /^ppo_usage\.html$/.test(page);
    h.innerHTML = (back ? '<a class="ppo-back" href="' + P.esc(back) + '" aria-label="' + P.t('back') + '">‹</a>'
                        : (P.en ? '<span class="ppo-mark">PhonePlus<b>+1</b></span>' : '<span class="ppo-mark ko">폰플러스원<b>+1</b></span>')) +
      (title ? '<h1>' + P.esc(title) + '</h1>' : '') + (back ? (sw ? P.modeSwitch('mini') : '') : P.tools());
    document.body.prepend(h);
    if (!back) P.fillTools(h);
  };

  /* 🔴 2026-12-08 첫 화면 위쪽에 늘 — [EN/한국어] [🌙 야간/☀️ 주간] [로그인/로그아웃]
     (처음 온 분이 설정 화면을 찾지 않아도 바로 바꿀 수 있게. 화면A/B 는 홈 본문의 큰 단추로) */
  P.tools = function () {
    var d = P.isDark();
    return '<div class="ppo-tools">' +
      '<button type="button" data-tool="lang" aria-label="' + (P.en ? '한국어로 보기' : 'View in English') + '">' + (P.en ? '한국어' : 'EN') + '</button>' +
      '<button type="button" data-tool="theme" aria-label="' + (d ? (P.en ? 'Day mode' : '주간 화면으로') : (P.en ? 'Night mode' : '야간 화면으로')) + '">' + (d ? '☀️' : '🌙') + '</button>' +
      '<button type="button" data-tool="acct" hidden></button></div>';
  };
  P.fillTools = async function (h) {
    var b = h.querySelector('[data-tool="acct"]'); if (!b) return;
    var s = null; try { s = await P.session(); } catch (e) {}
    /* 🔴 2026-12-24 로그인한 분께는 위에 [로그아웃]을 두지 않습니다(잘못 누르기 쉬움) — 로그아웃은 「나 · 요금」 화면 */
    if (s) { b.remove(); return; }
    b.textContent = P.en ? 'Log in' : '로그인';
    b.dataset.in = '';
    b.hidden = false;
  };
  document.addEventListener('click', async function (e) {
    var b = e.target.closest && e.target.closest('[data-tool]');
    if (!b) return;
    var k = b.dataset.tool;
    if (k === 'lang') {
      try { await AL.setLang(P.en ? 'kr' : 'en'); } catch (x) { try { localStorage.setItem(LK, P.en ? 'kr' : 'en'); } catch (y) {} }
      location.reload();
    } else if (k === 'theme') {
      var m = P.isDark() ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', m);
      b.textContent = m === 'dark' ? '☀️' : '🌙';
      try { var t = AL.readThemeCache(); t.mode = m; await AL.saveTheme(t); }
      catch (x) { try { var o = JSON.parse(get('alias_theme_v1') || '{}'); o.mode = m; localStorage.setItem('alias_theme_v1', JSON.stringify(o)); } catch (y) {} }
    } else if (k === 'acct') {
      if (b.dataset.in) {
        if (!confirm(AL.t('outAsk'))) return;
        try { await AL.sb.auth.signOut(); } catch (x) {}
        location.href = 'ppo_start.html';
      } else P.needLogin('ppo_start.html');
    }
  });

  /* 그림형 그림 — 모두 이 파일 안의 SVG (밖에서 불러오지 않음) */
  var HAND = 'M23.6 28.4c2.7 5.3 7 9.6 12.4 12.4l4.1-4.1c.5-.5 1.3-.7 1.9-.4 2.1.7 4.4 1.1 6.7 1.1 1 0 1.9.8 1.9 1.9v6.5c0 1-.8 1.9-1.9 1.9C31.2 47.6 16.4 32.8 16.4 15.3c0-1 .8-1.9 1.9-1.9h6.6c1 0 1.9.8 1.9 1.9 0 2.3.4 4.6 1.1 6.7.2.7 0 1.4-.5 1.9l-3.8 4.5z';
  P.G = {
    call: '<circle cx="32" cy="32" r="28" fill="#FFFFFF" opacity=".16"/><path fill="#FFFFFF" d="' + HAND + '" transform="translate(-1 2) scale(.92)"/>',
    voice: '<circle cx="32" cy="32" r="26" fill="#2563EB"/><path fill="#FFFFFF" d="' + HAND + '" transform="translate(6 8) scale(.72)"/>',
    video: '<rect x="6" y="16" width="36" height="32" rx="8" fill="#7C3AED"/><path d="M42 27l15-8v26l-15-8z" fill="#C4B5FD"/><circle cx="24" cy="32" r="6" fill="#FFFFFF"/>',
    contacts: '<circle cx="24" cy="24" r="9" fill="#2563EB"/><path d="M8 50c1.5-9 8-14 16-14s14.5 5 16 14z" fill="#2563EB"/><circle cx="43" cy="27" r="7" fill="#93C5FD"/><path d="M33 50c1.3-7.5 5.4-11.5 10-11.5S51.7 42.5 53 50z" fill="#93C5FD"/>',
    interp: '<rect x="6" y="10" width="32" height="24" rx="8" fill="#0F766E"/><path d="M14 34l-2 9 9-9z" fill="#0F766E"/><text x="22" y="28" text-anchor="middle" font-family="Noto Sans KR,sans-serif" font-weight="900" font-size="15" fill="#FFFFFF">가</text><rect x="26" y="26" width="32" height="24" rx="8" fill="#5EEAD4"/><path d="M50 50l2 8-9-8z" fill="#5EEAD4"/><text x="42" y="44" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="15" fill="#0E1726">A</text>',
    hotline: '<circle cx="32" cy="32" r="25" fill="#FECACA"/><circle cx="32" cy="32" r="18" fill="#DC2626"/><path fill="#FFFFFF" d="M27.3 29.6c1.6 3.1 4.1 5.6 7.2 7.2l2.4-2.4c.3-.3.8-.4 1.1-.2 1.2.4 2.6.6 3.9.6.6 0 1.1.5 1.1 1.1v3.8c0 .6-.5 1.1-1.1 1.1-10.2 0-18.5-8.3-18.5-18.5 0-.6.5-1.1 1.1-1.1h3.8c.6 0 1.1.5 1.1 1.1 0 1.4.2 2.7.6 3.9.1.4 0 .8-.3 1.1z" transform="translate(-2.5 -2.5)"/>',
    room: '<rect x="5" y="12" width="34" height="22" rx="9" fill="#7C3AED"/><circle cx="15" cy="23" r="2.6" fill="#FFFFFF"/><circle cx="22" cy="23" r="2.6" fill="#FFFFFF"/><circle cx="29" cy="23" r="2.6" fill="#FFFFFF"/><rect x="24" y="30" width="34" height="22" rx="9" fill="#C4B5FD"/><path d="M50 52l3 7-10-7z" fill="#C4B5FD"/><path d="M12 34l-3 7 10-7z" fill="#7C3AED"/>',
    bang: '<path d="M8 30L32 11l24 19" fill="none" stroke="#C2410C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 28v24a3 3 0 003 3h30a3 3 0 003-3V28L32 14z" fill="#FDBA74"/><rect x="21" y="31" width="22" height="14" rx="5" fill="#FFFFFF"/><path d="M26 45l-2 5 7-5z" fill="#FFFFFF"/><circle cx="27" cy="38" r="1.8" fill="#C2410C"/><circle cx="32" cy="38" r="1.8" fill="#C2410C"/><circle cx="37" cy="38" r="1.8" fill="#C2410C"/>',
    shop: '<rect x="10" y="28" width="44" height="26" rx="3" fill="#FFFFFF" stroke="#BE185D" stroke-width="3"/><path d="M8 16h48l-4 13H12z" fill="#BE185D"/><path d="M20 16l-2 13M32 16v13M44 16l2 13" stroke="#FFFFFF" stroke-width="3"/><rect x="27" y="38" width="10" height="16" rx="2" fill="#F9A8D4"/><rect x="15" y="35" width="8" height="7" rx="1.5" fill="#F9A8D4"/><rect x="41" y="35" width="8" height="7" rx="1.5" fill="#F9A8D4"/>',
    car: '<path d="M8 38l5-13c1-2.6 3.5-4 6.2-4h25.6c2.7 0 5.2 1.4 6.2 4l5 13v9c0 1.7-1.3 3-3 3H11c-1.7 0-3-1.3-3-3z" fill="#CA8A04"/><path d="M16 25h32l3.5 11h-39z" fill="#FEF08A"/><circle cx="19" cy="48" r="5.5" fill="#0E1726"/><circle cx="45" cy="48" r="5.5" fill="#0E1726"/><rect x="25" y="40" width="14" height="6" rx="1.5" fill="#FFFFFF"/>',
    qr: '<path d="M32 6l22 8v16c0 14-9.5 24-22 28C19.5 54 10 44 10 30V14z" fill="#0E7490"/><rect x="20" y="19" width="10" height="10" rx="1.5" fill="#FFFFFF"/><rect x="34" y="19" width="10" height="10" rx="1.5" fill="#FFFFFF"/><rect x="20" y="33" width="10" height="10" rx="1.5" fill="#FFFFFF"/><rect x="23" y="22" width="4" height="4" fill="#0E7490"/><rect x="37" y="22" width="4" height="4" fill="#0E7490"/><rect x="23" y="36" width="4" height="4" fill="#0E7490"/><rect x="34" y="33" width="4" height="4" fill="#FFFFFF"/><rect x="40" y="39" width="4" height="4" fill="#FFFFFF"/><rect x="34" y="39" width="4" height="4" fill="#A5F3FC"/>',
    number: '<rect x="10" y="8" width="44" height="48" rx="10" fill="#0E1726"/><g fill="#FFFFFF"><circle cx="22" cy="21" r="3.2"/><circle cx="32" cy="21" r="3.2"/><circle cx="42" cy="21" r="3.2"/><circle cx="22" cy="31" r="3.2"/><circle cx="32" cy="31" r="3.2"/><circle cx="42" cy="31" r="3.2"/><circle cx="22" cy="41" r="3.2"/><circle cx="32" cy="41" r="3.2"/></g><rect x="37" y="36" width="15" height="11" rx="3.5" fill="#C2410C"/><text x="44.5" y="44.6" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="8.5" fill="#FFFFFF">+1</text>',
    gift: '<rect x="10" y="26" width="44" height="28" rx="4" fill="#EA580C"/><rect x="7" y="18" width="50" height="11" rx="3" fill="#FB923C"/><rect x="29" y="18" width="6" height="36" fill="#FFFFFF"/><path d="M32 18c-4-8-14-9-14-3 0 4 7 4 14 3zM32 18c4-8 14-9 14-3 0 4-7 4-14 3z" fill="#FED7AA" stroke="#EA580C" stroke-width="2"/>',
    topup: '<rect x="8" y="18" width="42" height="28" rx="6" fill="none" stroke="#15803D" stroke-width="4"/><rect x="50" y="26" width="6" height="12" rx="2" fill="#15803D"/><rect x="13" y="23" width="14" height="18" rx="2.5" fill="#86EFAC"/><path d="M38 25v14M31 32h14" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>',
    notify: '<path d="M10 26h10l22-12v36L20 38H10z" fill="#D97706"/><rect x="14" y="38" width="8" height="14" rx="3" fill="#FCD34D"/><path d="M48 24c4 3 4 13 0 16M53 19c7 6 7 20 0 26" stroke="#D97706" stroke-width="3.5" fill="none" stroke-linecap="round"/>',
    onetime: '<path d="M8 20h48v8a5 5 0 0 0 0 10v8H8v-8a5 5 0 0 0 0-10z" fill="#DB2777"/><path d="M24 22v22" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="3 3"/><text x="40" y="37" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="13" fill="#FFFFFF">1×</text>',
    storage: '<path d="M18 46h30a10 10 0 0 0 1-20 14 14 0 0 0-27-3 11 11 0 0 0-4 23z" fill="#0891B2"/><path d="M32 30v12M26 36l6-6 6 6" stroke="#FFFFFF" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    plan: '<rect x="10" y="10" width="44" height="44" rx="12" fill="#0E1726"/><path d="M20 34l8 8 16-18" stroke="#FDBA74" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    settings: '<circle cx="32" cy="32" r="22" fill="#64748B"/><circle cx="32" cy="32" r="8" fill="#FFFFFF"/><g stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"><path d="M32 14v6M32 44v6M14 32h6M44 32h6M19 19l4 4M41 41l4 4M19 45l4-4M41 23l4-4"/></g>',
    lang: '<circle cx="32" cy="32" r="23" fill="#0F766E"/><path d="M9 32h46M32 9c8 7 8 39 0 46M32 9c-8 7-8 39 0 46" stroke="#FFFFFF" stroke-width="3" fill="none"/>',
    out: '<rect x="10" y="12" width="26" height="40" rx="5" fill="#94A3B8"/><path d="M30 32h24M46 24l8 8-8 8" stroke="#B91C1C" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    home: '<path d="M10 30L32 12l22 18v22H40V38H24v14H10z" fill="#C2410C"/>'
  };
  P.svg = function (k, size) { return '<svg viewBox="0 0 64 64" width="' + size + '" height="' + size + '" aria-hidden="true">' + (P.G[k] || '') + '</svg>'; };
  P.TINT = { voice: '--g-blue', video: '--g-violet', interp: '--g-teal', notify: '--g-yellow', onetime: '--g-pink', storage: '--g-cyan',
             contacts: '--g-blue', hotline: '--g-red', room: '--g-violet', bang: '--g-orange', shop: '--g-pink', car: '--g-yellow', qr: '--g-cyan',
             number: '--g-gray', gift: '--g-orange', topup: '--g-green', plan: '--g-gray', settings: '--g-gray', lang: '--g-teal', out: '--g-red' };
  /* 그림형 남은 양: 둥근 게이지 + 큰 숫자 */
  P.meterB = function (key, m) {
    var sec = key === 'voice' || key === 'video' || key === 'interp';
    var unit = sec ? P.t('min') : (key === 'notify' ? P.t('people') : P.t('count'));
    var f = function (v) { return P.krw(sec ? Math.floor((v || 0) / 60) : (v || 0)); };
    var unl = m.plan === null;
    var pct = unl ? 100 : (m.plan > 0 ? Math.max(0, Math.min(100, Math.round(100 * (m.plan_left || 0) / m.plan))) : 0);
    return '<div class="gb-meter" style="--tint:var(' + (P.TINT[key] || '--g-gray') + ')">' +
      '<div class="gb-ring" style="--p:' + pct + '"><span>' + P.svg(key, 34) + '</span></div>' +
      '<b>' + P.t(key) + '</b><span class="gb-big">' + (unl ? P.t('unlimited') : f(m.plan_left) + '<small>' + unit + '</small>') + '</span>' +
      (unl ? '' : '<span class="gb-d">/ ' + f(m.plan) + unit + '</span>') +
      (m.topup_left > 0 ? '<span class="gb-top">+ ' + P.t('topLeft') + ' ' + f(m.topup_left) + unit + '</span>' : '') + '</div>';
  };
  /* 그림형 큰 타일 하나 */
  P.tileB = function (href, key, title, desc, soon) {
    var inner = '<span class="gb-ill">' + P.svg(key, 54) + '</span><b>' + P.esc(title) + '</b>' + (desc ? '<span class="gb-d">' + desc + '</span>' : '');
    var st = ' style="--tint:var(' + (P.TINT[key] || '--g-gray') + ')"';
    if (soon) return '<div class="gb-tile soon"' + st + ' aria-disabled="true">' + inner + '</div>';
    if (href && href.charAt(0) === '#') return '<button type="button" class="gb-tile" data-act="' + href.slice(1) + '"' + st + '>' + inner + '</button>';
    return '<a class="gb-tile" href="' + href + '"' + st + '>' + inner + '</a>';
  };
  P.nav = function (on) {
    var items = [['ppo_start.html', '🏠', 'home', 'home'], ['wafa_dial.html', '📞', 'tCall', 'voice'], ['alias_contacts.html', '👤', 'tContacts', 'contacts'],
                 ['ppo_gift.html', '🎁', 'tGift', 'gift'], ['ppo_usage.html', '⚙️', 'tUsage', 'settings']];
    var n = document.createElement('nav'); n.className = 'ppo-nav'; n.setAttribute('aria-label', 'menu');
    n.innerHTML = items.map(function (x) {
      var ic = P.isB ? P.svg(x[3], 26) : x[1];
      return '<a href="' + x[0] + '"' + (x[2] === on ? ' class="on" aria-current="page"' : '') + '><span>' + ic + '</span>' + P.t(x[2]) + '</a>';
    }).join('');
    document.body.appendChild(n); document.body.classList.add('has-nav');
  };
  /* 🔴 2026-12-01 — 예전 화면(별칭 번호 · 바로 연결 번호 · 핫라인 · 통역 …)에도 같은 아래 메뉴 5칸.
     ppo.css 는 전체 모양을 바꾸므로 그 화면에는 싣지 않고, 메뉴 모양만 여기서 넣습니다(그 화면의 바탕색 · 글자색을 그대로 씀). */
  P.autoNav = function () {
    var page = (location.pathname.split('/').pop() || '').toLowerCase();
    if (/^ppo_/.test(page) || document.querySelector('nav.bottom, nav.tabbar, .ppo-nav, .ppo-legacy-nav') || document.body.dataset.nonav) return;
    var on = /^(wafa_dial|alias_number|wafa_number)/.test(page) ? 1 : (/^alias_contacts/.test(page) ? 2 : (/^ppo_gift/.test(page) ? 3 : -1));
    var cs = getComputedStyle(document.body), bg = cs.backgroundColor, fg = cs.color;
    if (!bg || bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') bg = getComputedStyle(document.documentElement).backgroundColor || '#fff';
    var items = [['ppo_start.html', '🏠', 'home', 'home'], ['wafa_dial.html', '📞', 'tCall', 'voice'], ['alias_contacts.html', '👤', 'tContacts', 'contacts'],
                 ['ppo_gift.html', '🎁', 'tGift', 'gift'], ['ppo_usage.html', '⚙️', 'tUsage', 'settings']];
    var n = document.createElement('nav'); n.className = 'ppo-legacy-nav'; n.setAttribute('aria-label', 'menu');
    n.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:50;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));' +
      'padding-bottom:env(safe-area-inset-bottom);border-top:1px solid rgba(127,127,127,.28);background:' + bg + ';color:' + fg;
    n.innerHTML = items.map(function (x, i) {
      var ic = P.isB ? P.svg(x[3], 26) : '<span style="font-size:20px;line-height:1">' + x[1] + '</span>';
      return '<a href="' + x[0] + '"' + (i === on ? ' aria-current="page"' : '') + ' style="height:' + (P.isB ? 68 : 62) + 'px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;' +
        'font-size:' + (P.isB ? 12 : 11) + 'px;text-decoration:none;color:inherit;' + (i === on ? 'font-weight:900' : 'opacity:.72') + '">' + ic + P.t(x[2]) + '</a>';
    }).join('');
    document.body.appendChild(n);
    var pb = parseFloat(cs.paddingBottom) || 0;
    document.body.style.paddingBottom = 'calc(' + Math.max(pb, 0) + 'px + ' + (P.isB ? 72 : 66) + 'px + env(safe-area-inset-bottom))';
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(P.autoNav, 0); });
  else setTimeout(P.autoNav, 0);
  /* 🔴 2026-12-01 — 30일 안에 풀릴 일반 번호가 있으면 맨 위에 알림 (서버: ppo_numbers_expiring) */
  P.expiryNotice = async function (host) {
    try {
      if (!host || document.getElementById('ppoExpiry')) return;
      var r = await AL.sb.rpc('ppo_numbers_expiring'); var L = (r && !r.error && r.data) || [];
      if (!L.length) return;
      var d = document.createElement('a'); d.id = 'ppoExpiry'; d.href = 'ppo_plans.html';
      d.style.cssText = 'display:block;margin:0 0 12px;padding:12px 14px;border-radius:14px;background:#FEF3C7;color:#78350F;text-decoration:none;font-size:14px;line-height:1.55;font-weight:700';
      var x = L[0], day = String(x.until || '').slice(0, 10), no = String(x.number || '').replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3');
      d.textContent = P.en ? ('⏰ Your number ' + no + (L.length > 1 ? ' and ' + (L.length - 1) + ' more' : '') + ' will be released on ' + day + '. Choose any plan to keep it ›')
                           : ('⏰ 내 번호 ' + no + (L.length > 1 ? ' 외 ' + (L.length - 1) + '개' : '') + '가 ' + day + '에 풀립니다. 요금제를 고르시면 그대로 지켜 드려요 ›');
      host.insertBefore(d, host.firstChild);
    } catch (e) {}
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
