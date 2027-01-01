/* 위브 이용권 안내 · 상품몰 — 화면 그리기 (2026-12-24)
   주소: phoneplusone.com/shop/            → 앱 고르기
         phoneplusone.com/shop/#wafa        → 와파 상품
         phoneplusone.com/shop/#wafa-topup  → 와파 보충권 (그 상품으로 내려가 펼침)
   📤 보내기는 ../app/weave_share.js (카카오톡 · 문자 · 밴드 · 라인 · 텔레그램 · 메일 · 복사) */
(function () {
  'use strict';
  var APPS = window.SHOP.APPS, $ = function (id) { return document.getElementById(id); };
  var BASE = location.origin + location.pathname;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function won(n) { return Number(n).toLocaleString('ko-KR') + '원'; }
  function appOf(id) { return APPS.filter(function (a) { return a.id === id; })[0]; }
  function each(a, fn) { a.groups.forEach(function (g) { g.items.forEach(function (p) { fn(p, g); }); }); }
  function count(a) { var n = 0; each(a, function () { n++; }); return n; }

  /* 상품 그림 — 앱 색 바탕에 상품 아이콘과 이름 (사진 대신 같은 꼴의 카드) */
  function art(a, p) {
    var c = a.color, short = p.name.replace(/^AI 역술가 상담 · /, '').split(' · ')[0];
    if (short.length > 11) short = short.slice(0, 10) + '…';
    return '<svg class="art" viewBox="0 0 160 160" role="img" aria-label="' + esc(p.name) + '">' +
      '<defs><linearGradient id="g' + a.id + p.id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c + '"/><stop offset="1" stop-color="' + c + '" stop-opacity=".72"/></linearGradient></defs>' +
      '<rect width="160" height="160" rx="26" fill="url(#g' + a.id + p.id + ')"/>' +
      '<circle cx="132" cy="28" r="46" fill="#fff" opacity=".10"/><circle cx="20" cy="150" r="38" fill="#000" opacity=".07"/>' +
      '<text x="80" y="84" text-anchor="middle" font-size="54">' + p.icon + '</text>' +
      '<text x="80" y="124" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="Noto Sans KR, sans-serif">' + esc(short) + '</text>' +
      '<text x="80" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#fff" opacity=".8" font-family="Noto Sans KR, sans-serif">' + esc(a.name.split(' · ')[0]) + '</text></svg>';
  }

  function share(title, text, url) {
    if (window.WShare) return WShare.open({ title: title, text: text, url: url });
    try { navigator.clipboard.writeText(text + '\n' + url); alert('주소를 복사했어요.'); } catch (e) { prompt('주소를 복사해 주세요', url); }
  }

  /* ── 첫 화면 ── */
  function home() {
    document.title = '위브 이용권 안내 · 상품몰';
    $('view').innerHTML =
      '<section class="hero"><p class="kicker">위브앱솔루션 · 모든 앱의 이용권을 한곳에</p>' +
      '<h1>필요한 것만 골라<br>내 앱에 붙여 쓰세요</h1>' +
      '<p class="lead">앱마다 무엇을 파는지, 어디에 쓰는지, 어떻게 사서 쓰는지 한 화면씩 모아 두었습니다. 마음에 드는 상품은 카카오톡 · 문자로 다른 분께 바로 보낼 수 있어요.</p>' +
      '<ol class="how3"><li><b>① 앱 고르기</b><span>아래에서 쓰시는 앱을 누르세요</span></li>' +
      '<li><b>② 상품 보고 사기</b><span>웹에서 바로, 또는 앱 안에서</span></li>' +
      '<li><b>③ 내 계정에 바로</b><span>로그인한 계정에 저절로 붙어요</span></li></ol>' +
      '<button type="button" class="btn" data-install hidden style="margin-top:14px;width:100%;min-height:52px;font-size:16px">📲 휴대폰 바탕화면에 「위브 상품몰」 아이콘 만들기</button>' +
      '<div class="quick"><a href="#gift">🎁 선물하기 모음</a><a href="#guides">📖 사용설명서 모음</a></div>' +
      '<a class="wkban" href="#wake"><span>🔌</span><b>서랍 속 폰 깨우기</b><small>유심 없는 옛 폰, 와이파이로 다시 쓰는 다섯 가지 방법 ›</small></a></section>' +
      '<h2 class="sec">앱 고르기</h2><div class="grid">' +
      APPS.map(function (a) {
        return '<a class="appc" href="#' + a.id + '" style="--c:' + a.color + '"><span class="ai">' + a.icon + '</span>' +
          '<span class="at"><b>' + esc(a.name) + '</b><small>' + esc(a.line) + '</small>' +
          '<em>상품 ' + count(a) + '개 · ' + (a.buy.web ? '🌐 웹에서도 구매' : '📱 앱에서 구매') + '</em></span><span class="ar">›</span></a>';
      }).join('') + '</div>' +
      '<section class="box"><h2>🎁 다른 분께 넘겨주려면</h2><ul>' +
      '<li>상품마다 있는 <b>📤 보내기</b>를 누르면 그 상품 안내를 <b>카카오톡 · 문자 · 밴드 · 라인 · 텔레그램 · 메일</b>로 보낼 수 있어요. 받은 분은 링크를 눌러 같은 상품을 바로 봅니다.</li>' +
      '<li>🆕 <b>폰플러스원 · 와파 · 중고폰 부활 · DJ 위브 · 위브 라디오 · 부름 · 누름 · 바로너 · 단톡방 · 야자타임 · BOSS · 가림콜 · 바로카 · 단골창구 · 단골방 · 한국전통운세 · 도사님께 물어봐 · 첫소절</b>는 <b>🎁 선물하기</b>로 사서 선물 번호 · 링크를 보내면, 받는 분이 열어 「붙이기」만 누르면 돼요. 받기 어려워하시는 분께는 <b>대신 붙여 드려요</b>(발송 · 장착 서비스).</li>' +
      '</ul><a class="btn" href="#gift" style="margin-top:10px">🎁 앱별 선물하기 모음 ›</a></section>' +
      '<section class="box soft"><h2>알아 두세요</h2><ul>' +
      '<li>값은 모두 부가세 포함입니다. 대부분 정해진 기간만 쓰는 상품이고, 와파 · 폰플러스원 요금제처럼 자동 갱신되는 구독은 상품 설명에 적어 두었습니다. 사기 전에 각 앱의 상품 화면에서 한 번 더 확인해 주세요.</li>' +
      '<li>앱 안에서 사면 Google Play · App Store 결제, 웹에서 사면 카드 등 웹 결제입니다. 어느 쪽으로 사도 로그인한 같은 계정에 붙습니다.</li>' +
      '<li>환불은 각 앱의 취소 · 환불 규정을 따릅니다.</li></ul></section>';
    window.scrollTo(0, 0);
    if (window.ShopInstall && !ShopInstall.standalone) V2();
  }
  function V2() { document.querySelectorAll('[data-install]').forEach(function (x) { x.hidden = false; x.onclick = ShopInstall.open; }); }

  /* ── 앱 화면 ── */
  function card(a, p) {
    var url = BASE + '#' + a.id + '-' + p.id, web = p.noweb ? null : (p.web || a.buy.web);
    return '<article class="pc" id="p-' + a.id + '-' + p.id + '">' + art(a, p) +
      '<div class="pb"><h3>' + esc(p.name) + (p.best ? ' <span class="tag">' + esc(p.best) + '</span>' : '') + '</h3>' +
      '<p class="pr"><b data-price="' + a.id + '-' + p.id + '">' + esc(p.price) + '</b>' + (p.unit ? ' <small>' + esc(p.unit) + '</small>' : '') + '</p>' +
      '<ul class="has" data-has="' + a.id + '-' + p.id + '">' + p.has.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' +
      '<p class="for"><b>이런 분께</b> ' + esc(p.for) + '</p>' +
      (p.note ? '<p class="nt">' + esc(p.note) + '</p>' : '') +
      '<div class="acts">' +
      (web ? '<a class="btn" href="' + esc(web) + '" target="_blank" rel="noopener">🌐 웹에서 사기 ›</a>'
           : '<a class="btn" href="#' + a.id + '-how" data-how="1">📱 앱에서 사기 · 방법</a>') +
      (p.giftUrl || (a.giftSku && a.giftSku[p.id]) ? '<a class="btn gift" href="' + esc(p.giftUrl || a.giftUrl + a.giftSku[p.id]) + '" target="_blank" rel="noopener">🎁 선물하기</a>' : '') +
      '<button class="btn ghost" type="button" data-share="' + esc(p.id) + '">📤 보내기</button></div></div></article>';
  }
  function app(a, focus) {
    document.title = a.name + ' 이용권 · 상품 — 위브 상품몰';
    var stores = a.stores.map(function (s) { return '<a class="chip" href="' + esc(s[1]) + '" target="_blank" rel="noopener">📲 ' + esc(s[0]) + '</a>'; }).join('');
    $('view').innerHTML =
      '<a class="back" href="#">‹ 모든 앱</a>' +
      '<header class="ah" style="--c:' + a.color + '"><span class="ai big">' + a.icon + '</span><div><p class="kicker">' + esc(a.en) + '</p><h1>' + esc(a.name) + '</h1><p>' + esc(a.line) + '</p></div></header>' +
      '<div class="chips"><a class="chip main" href="' + esc(a.guide) + '" target="_blank" rel="noopener">📘 사용설명서</a>' + stores +
      (a.site && !a.stores.length ? '<a class="chip" href="' + esc(a.site) + '" target="_blank" rel="noopener">🌐 ' + esc(a.site.replace(/^https?:\/\//, '')) + '</a>' : '') +
      '<button class="chip" type="button" data-share="__app">📤 이 앱 소개 보내기</button></div>' +
      (a.storeNote ? '<p class="nt">' + esc(a.storeNote) + '</p>' : '') +   /* 🌱 2026-12-27 스토어 심사 중인 앱 */
      '<section class="box how" id="' + a.id + '-how"><h2>사는 법</h2><ol>' + a.buy.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      (a.buy.web ? '' : '<p class="nt">이 앱은 지금 앱 안에서만 살 수 있습니다.</p>') +
      '<h2>쓰는 법</h2><ol>' + a.use.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<h2>다른 분께 넘겨주기</h2><p>' + esc(a.gift || '상품마다 있는 📤 보내기로 상품 안내를 카카오톡 · 문자 등으로 보내 주세요. 받는 분이 링크를 눌러 자기 계정으로 사서 씁니다.') + '</p></section>' +
      a.groups.map(function (g) {
        return '<h2 class="sec">' + esc(g.title) + '</h2><div class="plist">' + g.items.map(function (p) { return card(a, p); }).join('') + '</div>' +
          (g.foot ? '<p class="foot">' + esc(g.foot) + '</p>' : '');
      }).join('');
    $('view').querySelectorAll('[data-share]').forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-share');
        if (id === '__app') return share(a.name + ' 이용권 안내', '[' + a.name + '] ' + a.line + '\n이용권 · 사용설명서를 한곳에서 보세요.', BASE + '#' + a.id);
        var p = null; each(a, function (x) { if (x.id === id) p = x; });
        var price = (document.querySelector('[data-price="' + a.id + '-' + id + '"]') || {}).textContent || p.price;
        share(p.name, '[' + a.name + '] ' + p.name + ' — ' + price + (p.unit ? ' (' + p.unit + ')' : '') + '\n' + p.for, BASE + '#' + a.id + '-' + p.id);
      };
    });
    $('view').querySelectorAll('[data-how]').forEach(function (l) {
      l.onclick = function (e) { e.preventDefault(); var h = $(a.id + '-how'); h.scrollIntoView({ behavior: 'smooth', block: 'start' }); h.classList.add('flash'); setTimeout(function () { h.classList.remove('flash'); }, 1600); };
    });
    live(a);
    var el = focus && $('p-' + a.id + '-' + focus);
    if (el) { setTimeout(function () { el.scrollIntoView({ block: 'center' }); el.classList.add('flash'); }, 60); } else window.scrollTo(0, 0);
  }

  /* ── 서버 요금표로 값 맞추기 (부름 · 폰플러스원) — 실패하면 적어 둔 값 그대로 ── */
  function rest(q) {
    if (!window.AL || !AL.SUPABASE_URL || !AL.SUPABASE_ANON) return Promise.reject();
    return fetch(AL.SUPABASE_URL + '/rest/v1/' + q, { headers: { apikey: AL.SUPABASE_ANON, Authorization: 'Bearer ' + AL.SUPABASE_ANON } })
      .then(function (r) { if (!r.ok) throw r.status; return r.json(); });
  }
  function setPrice(key, txt) { var el = document.querySelector('[data-price="' + key + '"]'); if (el && txt) el.textContent = txt; }
  function live(a) {
    if (a.id === 'ppo') {
      rest('ppo_plans?select=code,price_krw,voice_min,video_min,interp_min,storage_gb&active=eq.true').then(function (rows) {
        rows.forEach(function (r) {
          setPrice('ppo-' + r.code, won(r.price_krw));
          var ul = document.querySelector('[data-has="ppo-' + r.code + '"]');
          if (ul) ul.firstChild.textContent = '음성 ' + (r.voice_min == null ? '무제한' : Number(r.voice_min).toLocaleString('ko-KR') + '분') +
            ' · 영상 ' + Number(r.video_min).toLocaleString('ko-KR') + '분 · 통역 ' + r.interp_min + '분';
          if (ul && ul.children[1]) ul.children[1].textContent = '저장 ' + r.storage_gb + 'GB';
        });
      }).catch(function () {});
      rest('ppo_products?select=sku,price_krw&active=eq.true').then(function (rows) { rows.forEach(function (r) { setPrice('ppo-' + r.sku, won(r.price_krw)); }); }).catch(function () {});
    }
    if (a.id === 'burum') {
      rest('alias_pricing_plans?select=duration_months,price_krw&tier=eq.standard&is_active=eq.true&order=duration_months').then(function (rows) {
        if (!rows.length) return;
        setPrice('burum-pass', won(rows[0].price_krw) + '~');
        var ul = document.querySelector('[data-has="burum-pass"]');
        if (ul) { var li = document.createElement('li'); li.textContent = rows.map(function (r) { return r.duration_months + '개월 ' + won(r.price_krw); }).join(' · '); ul.appendChild(li); }
      }).catch(function () {});
    }
  }

  /* ── 🎁 선물하기 모음 · 📖 사용설명서 모음 (바탕화면 아이콘 길게 누르기 메뉴에서도 바로 열림) ── */
  function giftOf(a) {
    var g = a.giftUrl || ''; each(a, function (p) { if (!g && p.giftUrl) g = p.giftUrl; });
    return g ? g.replace(/([?&])sku=[^&]*$/, '').replace(/[?&]$/, '') : '';
  }
  function hub(kind) {
    var gift = kind === 'gift';
    document.title = gift ? '🎁 선물하기 모음 · 위브 상품몰' : '📖 사용설명서 모음 · 위브 상품몰';
    $('view').innerHTML = '<a class="back" href="#">‹ 모든 앱</a>' +
      '<section class="hero"><h1>' + (gift ? '🎁 앱별 선물하기' : '📖 앱별 사용설명서') + '</h1><p class="lead">' +
      (gift ? '선물은 웹에서 사서 <b>선물 번호 · 링크</b>를 카카오톡 · 문자로 보내면 돼요. 받는 분이 링크를 열어 「붙이기」를 누르면 끝. 받는 분이 어려워하시면 대신 붙여 드리는 길도 있어요.'
            : '쓰시는 앱을 누르면 처음 시작부터 이용권 쓰는 법까지 차례로 볼 수 있어요.') + '</p></section>' +
      '<div class="grid">' + APPS.map(function (a) {
        var u = gift ? giftOf(a) : a.guide; if (!u) return '';
        return '<a class="appc" href="' + esc(u) + '" target="_blank" rel="noopener" style="--c:' + a.color + '"><span class="ai">' + a.icon + '</span>' +
          '<span class="at"><b>' + esc(a.name) + '</b><small>' + esc(gift ? (a.gift || a.line).replace(/^🎁\s*/, '') : a.line) + '</small><em>' + (gift ? '🎁 선물 사기 · 받기' : '📖 설명서 열기') + '</em></span><span class="ar">›</span></a>';
      }).join('') + '</div>' +
      '<section class="box soft"><h2>' + (gift ? '받은 선물은 이렇게' : '설명서를 다른 분께') + '</h2><ul>' +
      (gift ? '<li>받은 링크를 누르면 그 앱의 선물 화면이 열려요. 안내대로 로그인(또는 방 · 사람 고르기)하고 「붙이기 · 받기」를 누르세요.</li><li>링크 대신 번호만 받으셨다면 위에서 그 앱을 누르고 선물 번호를 넣으세요.</li>'
            : '<li>설명서 화면에서 주소를 복사해 카카오톡 · 문자로 보내면 가족 · 지인도 같은 설명서를 볼 수 있어요.</li>') +
      '</ul></section><button type="button" class="btn" data-install hidden style="margin-top:16px;width:100%">📲 바탕화면에 「위브 상품몰」 아이콘 만들기</button>';
    window.scrollTo(0, 0);
    if (window.ShopInstall && !ShopInstall.standalone) V2();
  }

  /* ── 🔌 서랍 속 폰 깨우기 (wake.js) ── */
  function wake() {
    var W = window.SHOP_WAKE; if (!W) return home();
    var byId = {}; APPS.forEach(function (a) { byId[a.id] = a; });
    document.title = '🔌 서랍 속 폰 깨우기 · 위브 상품몰';
    $('view').innerHTML = '<a class="back" href="#">‹ 모든 앱</a>' +
      '<section class="hero wk"><p class="kicker">유심이 없어도 · 통신사 서비스가 끝났어도</p><h1>🔌 서랍 속 폰 깨우기</h1>' +
      '<p class="lead">고장 나지 않은 옛 휴대폰, 버리기 아깝지요? <b>와이파이만 있으면</b> 위브 앱으로 다시 일을 시킬 수 있어요. 집에 있는 폰은 그대로, 쓸모만 새로.</p>' +
      '<div class="quick">' + W.uses.map(function (u) { return '<a href="#wake" data-jump="' + u.id + '">' + u.em + ' ' + esc(u.name) + '</a>'; }).join('') + '</div></section>' +
      '<section class="box"><h2>준비물은 세 가지</h2><ul><li>📱 <b>켜지고 충전되는 옛 폰</b> — 유심은 없어도 돼요</li><li>📶 <b>와이파이</b> — 집 · 가게 · 학원의 와이파이</li><li>🎟 <b>앱 이용권</b> — 앱마다 이용권이 따로 필요해요. 이 상품몰에서 사거나 선물할 수 있어요</li></ul></section>' +
      '<h2 class="sec">다섯 가지 쓰임새</h2>' +
      W.uses.map(function (u) {
        return '<section class="box wku" id="wk-' + u.id + '" style="--c:' + u.c + '"><div class="wkh"><span class="ai big">' + u.em + '</span><div><h2>' + esc(u.name) + '</h2><small>' + esc(u.who) + '</small></div></div>' +
          '<ul>' + u.what.map(function (w) { return '<li>' + esc(w) + '</li>'; }).join('') + '</ul>' +
          '<p class="nt">📍 ' + esc(u.place) + '</p><div class="chips">' +
          u.apps.map(function (id) { var a = byId[id]; return a ? '<a class="chip" href="#' + id + '">' + a.icon + ' ' + esc(a.name.split(' · ')[0]) + ' 이용권 ›</a>' : ''; }).join('') + '</div></section>';
      }).join('') +
      '<section class="box"><h2>깨우는 순서</h2><ol class="wks">' +
      '<li><b>초기화 · 충전</b><span>옛 폰은 사진 · 연락처를 옮긴 뒤 「초기화」해 두면 깔끔하고 안전해요.</span></li>' +
      '<li><b>와이파이 연결</b><span>설정 → 와이파이에서 집(가게) 와이파이를 고릅니다.</span></li>' +
      '<li><b>앱 설치</b><span>Play 스토어 · App Store에서 쓰임새에 맞는 앱을 받습니다. 위 쓰임새의 이용권 단추를 누르면 그 앱 화면에 스토어 바로가기가 있어요.</span></li>' +
      '<li><b>이용권 붙이기</b><span>앱에서 로그인한 뒤 이 상품몰에서 산 이용권을 붙입니다. 다른 분 폰이라면 🎁 선물하기로 보내세요.</span></li>' +
      '<li><b>세워 두기</b><span>충전기에 꽂아 늘 켜 두고, 「배터리 최적화」에서 그 앱을 빼 두면 전화를 놓치지 않아요.</span></li></ol></section>' +
      '<section class="box" style="border:2px solid var(--acc,#0E7C86)"><h2>🛠 깨우기가 어려우시면 — 위브가 도와드려요</h2><ul>' +
      '<li>부모님 폰처럼 멀리 있는 폰은 <b>🎁 선물하기</b>로 이용권을 보내고, 살 때 <b>「🛠 받는 분이 휴대폰을 잘 못 다루세요」</b>에 체크하세요. 위브가 이용권을 받는 분 계정에 대신 붙여 드려요.</li>' +
      '<li>앱 설치 · 설정이 막히면 위브 고객센터(<b>weapps.kr@gmail.com</b>)로 기종과 쓰임새를 적어 보내 주세요. 차근차근 안내해 드립니다.</li></ul>' +
      '<a class="btn" href="#gift" style="margin-top:10px">🎁 선물하기 모음 ›</a></section>' +
      '<section class="box soft"><h2>꼭 알아 두세요</h2><ul>' +
      '<li><b>와이파이가 있는 곳에서만</b> 걸고 받을 수 있어요. 밖으로 들고 나가면 와이파이를 찾아야 해요.</li>' +
      '<li><b>112 · 119 같은 긴급 신고는 앱이 대신하지 않아요.</b> 유심 없는 폰도 긴급 전화가 걸리는 경우가 많지만 기종마다 달라요. 급할 때는 꼭 일반 전화로 신고하세요.</li>' +
      '<li>너무 오래된 기종은 앱이 설치되지 않을 수 있어요. 스토어에서 설치되는지 먼저 확인해 주세요.</li>' +
      '<li>폰은 집에 있는 것을 쓰지만, <b>앱 이용권은 따로</b> 필요해요. 값은 각 앱의 상품 화면에서 확인해 주세요.</li></ul></section>' +
      '<div class="quick" style="margin:16px 0 4px"><a href="#">🛍 모든 앱 보기</a><a href="#guides">📖 사용설명서 모음</a></div>';
    $('view').querySelectorAll('[data-jump]').forEach(function (b) { b.onclick = function (e) { e.preventDefault(); var t = document.getElementById('wk-' + b.getAttribute('data-jump')); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
    window.scrollTo(0, 0);
    if (window.ShopInstall && !ShopInstall.standalone) V2();
  }

  function route() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ''));
    if (!h) return home();
    if (h === 'wake') return wake();
    if (h === 'gift' || h === 'guides') return hub(h === 'gift' ? 'gift' : 'guides');
    var i = h.indexOf('-'), id = i < 0 ? h : h.slice(0, i), rest_ = i < 0 ? '' : h.slice(i + 1);
    var a = appOf(id);
    if (!a) return home();
    if (rest_ === 'how') { app(a); var x = $(a.id + '-how'); if (x) x.scrollIntoView(); return; }
    app(a, rest_);
  }
  window.addEventListener('hashchange', route);
  route();
})();
