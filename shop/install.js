/* 📲 위브 상품몰 — 휴대폰 바탕화면에 아이콘 만들기 (2026-12-24)
   · 안드로이드 크롬 · 삼성 인터넷(일부): 「설치」 창을 바로 띄움(버튼 한 번)
   · 아이폰 사파리 · 카카오톡 안 · 그 밖: 휴대폰 종류에 맞는 방법을 그림처럼 3단계로 안내
   · 이미 바탕화면 아이콘으로 열었으면(앱처럼 열림) 단추를 감춤
   다른 곳의 homeicon.js(가게 바로가기)와 같은 안내 글을 상품몰에 맞게 고쳐 씀 */
(function () {
  'use strict';
  var deferred = null;
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  if ('serviceWorker' in navigator) { try { navigator.serviceWorker.register('sw.js', { scope: './' }); } catch (e) {} }

  function kind() {
    var u = navigator.userAgent || '';
    var ios = /iPhone|iPad|iPod/i.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1);
    if (/KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\/|BAND\//i.test(u)) return ios ? 'inapp_ios' : 'inapp_and';
    if (ios) return /CriOS|FxiOS|EdgiOS/i.test(u) ? 'ios_other' : 'ios';
    if (/SamsungBrowser/i.test(u)) return 'samsung';
    if (/Android/i.test(u)) return 'android';
    return 'pc';
  }
  var STEPS = {
    ios: ['아래쪽(또는 위쪽) <b>공유</b> 단추 <span class="si-k">□↑</span>를 누르세요', '목록을 올려 <b>「홈 화면에 추가」</b>를 누르세요', '이름이 「위브 상품몰」인지 보고 오른쪽 위 <b>「추가」</b>를 누르면 끝!'],
    ios_other: ['이 브라우저에서는 바탕화면 추가가 안 될 수 있어요', '<b>주소 복사</b>를 눌러 <b>사파리(Safari)</b>에 붙여 넣고 열어 주세요', '사파리에서 <b>공유 □↑ → 「홈 화면에 추가」</b>'],
    android: ['오른쪽 위 <b>⋮</b>(점 세 개)를 누르세요', '<b>「홈 화면에 추가」</b> 또는 <b>「앱 설치」</b>를 누르세요', '<b>「추가」 · 「설치」</b>를 누르면 끝!'],
    samsung: ['아래쪽 <b>≡</b>(메뉴)를 누르세요', '<b>「현재 페이지 추가」 → 「홈 화면」</b>을 누르세요', '<b>「추가」</b>를 누르면 끝!'],
    inapp_and: ['카카오톡 · 네이버 · 밴드 안에서는 바로 안 돼요', '오른쪽 위(또는 아래) <b>⋮ → 「다른 브라우저로 열기」</b>(크롬)', '크롬에서 <b>⋮ → 「홈 화면에 추가」</b>'],
    inapp_ios: ['카카오톡 · 네이버 · 밴드 안에서는 바로 안 돼요', '오른쪽 아래 <b>공유 또는 ⋯ → 「Safari로 열기」</b>', '사파리에서 <b>공유 □↑ → 「홈 화면에 추가」</b>'],
    pc: ['<b>PC 크롬 · 엣지</b>: 주소창 오른쪽의 <b>설치 아이콘(⊕ 또는 □↓)</b> → 「설치」를 누르면 PC 바탕화면 · 시작 메뉴에 생겨요', '<b>휴대폰</b>에는 아래 QR을 휴대폰 카메라로 찍어 열고, 브라우저 메뉴에서 <b>「홈 화면에 추가」</b>', '바탕화면의 <b>위브 상품몰</b> 아이콘을 누르면 바로 열려요']
  };
  function guide() {
    var k = kind(), steps = STEPS[k] || STEPS.android, url = 'https://phoneplusone.com/shop/';
    var css = '.si-bg{position:fixed;inset:0;background:rgba(15,22,22,.5);z-index:9999;display:flex;align-items:flex-end;justify-content:center}' +
      '.si-s{background:#fff;color:#1D2321;width:100%;max-width:560px;max-height:90vh;overflow:auto;border-radius:24px 24px 0 0;padding:18px 18px calc(20px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:12px;font-family:"Noto Sans KR",system-ui,sans-serif}' +
      '.si-s h3{margin:0;font-size:19px}.si-s p{margin:0;color:#5B635F;font-size:14px;line-height:1.55}' +
      '.si-pv{display:flex;align-items:center;gap:12px;padding:12px;border-radius:16px;background:#EEF4F3}.si-pv img{width:60px;height:60px;border-radius:14px;flex:none}' +
      '.si-st{display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:1.5}.si-st i{flex:none;width:26px;height:26px;border-radius:13px;background:#0E7C86;color:#fff;font-style:normal;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:14px}' +
      '.si-k{display:inline-block;border:1px solid #CCD8D6;border-radius:6px;padding:0 5px;font-weight:800}' +
      '.si-b{min-height:48px;border-radius:14px;border:1px solid #DCE4E2;background:#fff;color:#1D2321;font:inherit;font-weight:800;font-size:15px;cursor:pointer;flex:1}.si-b.p{background:#0E7C86;color:#fff;border:0}';
    var bg = document.createElement('div'); bg.className = 'si-bg';
    bg.innerHTML = '<style>' + css + '</style><div class="si-s" role="dialog" aria-modal="true" aria-label="바탕화면에 아이콘 만들기"><h3>📲 바탕화면에 「위브 상품몰」 아이콘 만들기</h3>' +
      '<p>한 번 만들어 두면 앱처럼 아이콘을 눌러 바로 열려요. 설치비 · 앱 받기 없이 됩니다.</p>' +
      '<div class="si-pv"><img alt="" src="shop_icon_192.png"><div><b>위브 상품몰</b><p style="font-size:12px">phoneplusone.com/shop</p></div></div>' +
      steps.map(function (s, i) { return '<div class="si-st"><i>' + (i + 1) + '</i><span>' + s + '</span></div>'; }).join('') +
      (k === 'pc' ? '<img alt="상품몰 QR" src="shop_qr.png" style="width:180px;height:180px;align-self:center;border-radius:12px">' : '') +
      (k === 'inapp_and' || k === 'inapp_ios' && /KAKAOTALK/i.test(navigator.userAgent) ? '<button class="si-b p" type="button" data-o style="flex:none">🌐 ' + (k === 'inapp_ios' ? '사파리로' : '크롬으로') + ' 바로 열기</button>' : '') +
      '<div style="display:flex;gap:8px"><button class="si-b" type="button" data-c>주소 복사</button><button class="si-b" type="button" data-f>👨‍👩‍👧 가족에게 보내기</button></div>' +
      '<p style="font-size:12.5px">「가족에게 보내기」는 이 주소와 아이콘 만드는 법을 카카오톡 · 문자로 보내요. 받은 분이 열어 「📲 아이콘 만들기」를 누르면 돼요.</p>' +
      '<button class="si-b p" type="button" data-x style="flex:none">닫기</button></div>';
    function close() { bg.remove(); }
    bg.addEventListener('click', function (e) { if (e.target === bg) close(); });
    bg.querySelector('[data-x]').onclick = close;
    var ob = bg.querySelector('[data-o]');   /* 카카오톡 · 네이버 등 안: 바깥 브라우저로 */
    if (ob) ob.onclick = function () {
      var u = navigator.userAgent || '';
      if (/KAKAOTALK/i.test(u)) location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(url);
      else location.href = 'intent://' + url.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;end';
    };
    bg.querySelector('[data-f]').onclick = async function () {
      var text = '📲 위브 상품몰 — 앱 이용권 · 사용설명서 · 선물하기를 한곳에.\n링크를 열고 「📲 바탕화면에 아이콘 만들기」를 누르면 앱처럼 쓸 수 있어요.';
      if (navigator.share) { try { await navigator.share({ title: '위브 상품몰', text: text, url: url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      try { await navigator.clipboard.writeText(text + '\n' + url); this.textContent = '복사했어요 — 붙여 넣어 보내세요'; } catch (e) { prompt('복사해서 보내 주세요', text + '\n' + url); }
    };
    bg.querySelector('[data-c]').onclick = async function () {
      var b = this;
      try { await navigator.clipboard.writeText(url); } catch (e) { var t = document.createElement('textarea'); t.value = url; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (x) {} t.remove(); }
      b.textContent = '주소를 복사했어요';
    };
    document.body.appendChild(bg);
  }
  async function open() {
    if (deferred) {   // 안드로이드 크롬 등: 버튼 한 번으로 설치 창
      deferred.prompt();
      try { var r = await deferred.userChoice; if (r && r.outcome === 'accepted') { hide(); } } catch (e) {}
      deferred = null; return;
    }
    guide();
  }
  function hide() { var b = document.getElementById('inst'); if (b) b.hidden = true; document.querySelectorAll('[data-install]').forEach(function (x) { x.hidden = true; }); }
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; });
  window.addEventListener('appinstalled', hide);
  window.ShopInstall = { open: open, standalone: standalone };
  function wire() {
    if (standalone) return hide();
    var b = document.getElementById('inst'); if (b) { b.hidden = false; b.onclick = open; }
    document.querySelectorAll('[data-install]').forEach(function (x) { x.hidden = false; x.onclick = open; });
  }
  wire();
  window.addEventListener('hashchange', function () { setTimeout(wire, 0); });
})();
