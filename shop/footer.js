/* 🛍 위브 상품몰 안내 — 각 앱 사이트 · 사용설명서 맨 아래에 붙는 작은 안내 (2026-12-24)
   쓰는 법: <script src="https://phoneplusone.com/shop/footer.js" defer></script>
   · 놓을 자리를 정하려면 <div data-weve-shop></div> — 없으면 <footer> 바로 앞, 그것도 없으면 본문 맨 끝
   · ⚠ 앱 안(안드로이드 · 아이폰 앱 화면)에서는 보이지 않습니다 — 스토어 규칙상 앱 안에서 바깥 결제로 안내하지 않음
   · 가격 · 「무료」 글자 없음. 문서가 영어(lang="en…")면 영어로 */
(function () {
  'use strict';
  if (window.__weveShopFoot) return; window.__weveShopFoot = 1;

  function inApp() {
    try {
      var w = window, ua = navigator.userAgent || '';
      if (w.AliasNative || w.KFNative || w.ReactNativeWebView) return true;
      if (w.Capacitor && w.Capacitor.isNativePlatform && w.Capacitor.isNativePlatform()) return true;
      if (w.webkit && w.webkit.messageHandlers && (w.webkit.messageHandlers.aliasIOS || w.webkit.messageHandlers.csIOS)) return true;
      if (/BurumApp|WeveApp|; wv\)/.test(ua)) return true;
      if (/kf-app/.test(document.documentElement.className || '')) return true;
      if (/[?&](app|inapp)=1\b/.test(location.search)) return true;
    } catch (e) { return true; }
    return false;
  }

  function build() {
    if (inApp() || /^\/shop\//.test(location.pathname) && /phoneplusone\.com$/.test(location.hostname)) return;
    if (document.querySelector('.weve-shop-foot')) return;
    var en = /^en/i.test(document.documentElement.lang || '');
    var src = encodeURIComponent((location.hostname || '').replace(/^www\./, ''));
    var T = en
      ? { k: 'Weve Shop', h: 'Passes, guides and gifts for every Weve app — in one place', a: 'Open Weve Shop ›', b: '🎁 Gifts', c: '📖 Guides' }
      : { k: '위브 상품몰', h: '위브 앱들의 이용권 · 사용설명서 · 선물하기를 한곳에서 보세요', a: '상품몰 가기 ›', b: '🎁 선물하기', c: '📖 사용설명서' };
    var st = document.createElement('style');
    st.textContent =
      '.weve-shop-foot{box-sizing:border-box;max-width:720px;margin:28px auto 20px;padding:0 16px;font-family:inherit;word-break:keep-all}' +
      '.weve-shop-foot .wsf{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;padding:16px 18px;border-radius:18px;background:linear-gradient(135deg,#0F6A72,#0B4C53);color:#fff;box-shadow:0 6px 20px rgba(8,61,66,.18)}' +
      '.weve-shop-foot .wsi{flex:none;width:46px;height:46px;border-radius:12px;background:#fff center/100% no-repeat}' +
      '.weve-shop-foot .wst{flex:1 1 220px;min-width:0;display:flex;flex-direction:column;gap:3px;line-height:1.45}' +
      '.weve-shop-foot .wst b{font-size:15.5px;color:#fff}.weve-shop-foot .wst span{font-size:13.5px;color:#E3F6F3}' +
      '.weve-shop-foot .wsb{display:flex;flex-wrap:wrap;gap:8px;flex:1 1 100%}' +
      '.weve-shop-foot a{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:0 16px;border-radius:999px;font-size:14px;font-weight:800;text-decoration:none;color:#0B4C53;background:#fff}' +
      '.weve-shop-foot a.g{background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.35)}' +
      '@media(min-width:560px){.weve-shop-foot .wsb{flex:0 0 auto}}';
    document.head.appendChild(st);
    var box = document.createElement('aside');
    box.className = 'weve-shop-foot'; box.setAttribute('aria-label', T.k);
    var q = '?src=' + src;
    box.innerHTML = '<div class="wsf"><span class="wsi" style="background-image:url(https://phoneplusone.com/shop/shop_icon_192.png)" aria-hidden="true"></span>' +
      '<div class="wst"><b>🛍 ' + T.k + '</b><span>' + T.h + '</span></div>' +
      '<div class="wsb"><a href="https://phoneplusone.com/m' + q + '" target="_blank" rel="noopener">' + T.a + '</a>' +
      '<a class="g" href="https://phoneplusone.com/s' + q + '" target="_blank" rel="noopener">' + T.b + '</a>' +
      '<a class="g" href="https://phoneplusone.com/d' + q + '" target="_blank" rel="noopener">' + T.c + '</a></div></div>';
    var slot = document.querySelector('[data-weve-shop]'), ft = document.querySelector('body > footer, footer');
    if (slot) slot.appendChild(box);
    else if (ft && ft.parentNode) ft.parentNode.insertBefore(box, ft);
    else (document.querySelector('main') || document.body).appendChild(box);
  }

  /* 앱이 알림(AliasNative 등)을 조금 늦게 심는 경우가 있어 잠깐 기다렸다가 붙입니다 */
  function go() { setTimeout(build, 700); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
