/* =====================================================================
   폰플러스원 안에서 여는 가림 화면 공통 (2026-12-02)
   app/gr/<room|shop|car|qr>/ 아래 모든 화면 <head> 맨 앞에 sync_garim.py 가 넣어 줍니다.
   ① 가림 로그인이 없거나 · 다른 폰플러스원 사람 것이거나 · 12시간이 지났으면 → ppo_garim.html 로 (확인서 → 짝 계정 로그인)
   ② 결제 · 이용권 화면으로 가는 단추는 폰플러스원 요금제(ppo_plans.html)로 돌립니다 (각 앱의 스토어 상품은 PPO 앱에 없음)
   ③ 왼쪽 아래 「‹ 폰플러스원」 단추로 언제든 홈으로
   ===================================================================== */
(function () {
  'use strict';
  window.PPO_GARIM = true;
  var m = location.pathname.match(/\/gr\/(room|shop|car|qr)\//);
  if (!m) return;
  var feat = m[1];
  var ROOT = location.pathname.slice(0, location.pathname.indexOf('/gr/') + 1);   // …/app/
  var GKEY = feat === 'room' ? 'dantok-auth' : 'sb-qmwaraittiurkynszjts-auth-token';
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
  var css = document.createElement('style');
  css.textContent =
    '.store-btns,.storebtn,[data-ios][data-play],#toBurum{display:none!important}' +
    '#ppoHome{position:fixed;left:calc(10px + env(safe-area-inset-left,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:2147483000;' +
    'display:flex;align-items:center;gap:4px;padding:9px 14px;border-radius:999px;background:#1d4ed8;color:#fff;font:700 13px/1 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;' +
    'text-decoration:none;box-shadow:0 4px 14px rgba(0,0,0,.25);opacity:.92}';
  (document.head || document.documentElement).appendChild(css);

  /* ③ 홈 단추 */
  function addHome() {
    if (document.getElementById('ppoHome') || !document.body) return;
    var en = /^en/.test(get('alias_lang_v1') || '');
    var a = document.createElement('a');
    a.id = 'ppoHome'; a.href = ROOT + 'ppo_start.html'; a.textContent = en ? '‹ PhonePlusOne' : '‹ 폰플러스원';
    document.body.appendChild(a);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addHome); else addHome();
})();
