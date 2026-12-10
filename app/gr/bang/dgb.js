/* 🏠 단골방 공통 (dangolbang.kr) — 서버(가림 프로젝트) 연결 · 로그인 · 도우미.
   처음 오면 이 휴대폰(브라우저) 몫의 계정을 하나 만들어 씁니다(전화번호 · 가입 없이). 2026-12-10 */
(function(){
  var URL0 = 'https://qmwaraittiurkynszjts.supabase.co';
  var KEY0 = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFtd2FyYWl0dGl1cmt5bnN6anRzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY3ODQ5OTUsImV4cCI6MjEwMjM2MDk5NX0.9Qr2vFzDCSKS54N6C5QN44BvCzIPTMQyVz7nX3GqT9Y';
  var sb = window.supabase.createClient(URL0, KEY0, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'dangolbang-auth' } });
  var ERR = {
    login: '연결을 다시 시도해 주세요.', age14: '만 14세 이상만 쓸 수 있어요.', agree: '유의사항을 읽고 체크해 주세요.',
    name: '가게 이름을 적어 주세요.', category: '업종을 골라 주세요.', addr: '주소를 검색해서 골라 주세요.', phone: '가게 전화번호를 바르게 적어 주세요.',
    exists: '이미 이 가게 방이 있어요. 그 방으로 안내할게요.', trial_used: '무료 방은 한 사람당 한 번만 열 수 있어요.',
    nick_len: '닉네임은 2~12자로 정해 주세요.', nick_reserved: '「사장」 · 「관리자」 같은 말은 닉네임에 쓸 수 없어요.', nick_bad: '쓸 수 없는 닉네임이에요.',
    nick_shop: '가게 이름이 들어간 닉네임은 쓸 수 없어요.', nick_taken: '이 방에 같은 닉네임이 있어요. 다른 이름을 골라 주세요.', nick_daily: '닉네임은 하루에 한 번만 바꿀 수 있어요.',
    not_found: '방을 찾지 못했어요.', closed: '폐업한 가게의 방이에요.', kicked: '사장님이 내보낸 방이라 다시 들어갈 수 없어요.', full: '방이 가득 찼어요(300명).',
    not_member: '먼저 방에 들어가 주세요.', read_only: '지금은 읽기만 되는 방이에요. 이용권을 결제하면 다시 열려요.', empty: '내용을 적어 주세요.',
    no_owner: '사장님이 아직 오시지 않은 방이라 주문을 받을 수 없어요.', owner_self: '사장님은 자기 가게에 주문할 수 없어요.',
    noshow_block: '「안 오심」이 여러 번 있어 잠시 이 방에서 주문할 수 없어요.', too_many: '오늘은 더 보낼 수 없어요. 내일 다시 해 주세요.',
    not_owner: '사장님만 할 수 있어요.', title: '상품명을 적어 주세요.', price: '특판가는 시중가보다 낮게 적어 주세요.', until: '기간은 오늘부터 90일 안으로 골라 주세요.',
    max_deals: '특가는 동시에 5개까지예요. 하나를 내린 뒤 올려 주세요.', mode: '입장 방식을 다시 골라 주세요.', not_pending: '이미 처리된 신청이에요.', not_allowed: '할 수 없는 일이에요.', status: '다시 골라 주세요.', self: '나 자신에게는 할 수 없어요.',
    dm_off: '이분은 쪽지를 받지 않도록 해 두었어요.', dm_blocked: '차단한(또는 차단된) 사이라 쪽지를 보낼 수 없어요.', dm_declined: '상대가 쪽지 대화를 거절했어요.',
    dm_pending: '상대가 수락하면 이어서 보낼 수 있어요.', dm_answer_first: '먼저 이 쪽지를 수락해 주세요.',
    call_plan: '통화는 실용형 · 프리미엄형 이용권이 있는 방에서 할 수 있어요.', call_used_up: '올해 통화 시간을 다 썼어요. 사장님께 보충을 부탁해 보세요.',
    guest_calls_off: '이 방은 사장님이 손님끼리 통화를 꺼 두었어요. 사장님과는 통화할 수 있어요.', call_off: '이분은 통화 받기를 꺼 두었어요.', no_plan: '이용권이 있을 때 살 수 있어요.', addon_plan: '이 방 요금제에서는 쓸 수 없는 보충권이에요.', ppo_none: '폰플러스원 요금제가 있을 때 쓸 수 있어요.', owner_exists: '이미 사장님이 계신 방이에요.', ppo_limit: '폰플러스원 요금제의 단골방 개수를 다 썼어요.',
    banned: '운영 규칙 위반으로 잠시 이용이 멈춰 있어요. 문의: weapps.kr@gmail.com', room_blocked: '운영팀이 멈춘 방이라 지금은 쓸 수 없어요.', blocked: '운영팀이 멈춘 방이라 지금은 읽기만 돼요.'
  };
  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var tt; function toast(m){ var t = $('toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function(){ t.classList.remove('on'); }, 2800); }
  function errText(e){ if (!e) return '잠시 뒤에 다시 해 주세요.'; if (typeof e === 'string') return ERR[e] || e; var m = String(e.message || e); if (ERR[m]) return ERR[m]; if (/Failed to fetch|NetworkError|network/i.test(m)) return '인터넷 연결을 확인해 주세요.'; return '잠시 뒤에 다시 해 주세요.'; }
  var readyP = null;
  function ready(){
    if (readyP) return readyP;
    readyP = (async function(){
      var s = (await sb.auth.getSession()).data.session;
      if (s && s.user) return s.user;
      var r = await sb.auth.signInAnonymously();
      if (r.error) { readyP = null; throw r.error; }
      return r.data.user;
    })();
    return readyP;
  }
  /* 로그인 없이도 되는 것(찾기 · 미리 보기)은 바로, 나머지는 계정을 만든 뒤 */
  async function rpc(fn, args, noLogin){ if (!noLogin) await ready(); var r = await sb.rpc(fn, args || {}); if (r.error) throw r.error; return r.data; }
  /* 알림: 보낸 글 번호를 알림 함수에 넘김(실패해도 조용히) */
  async function notify(msg, dm){
    if (!msg) return;
    try { var s = (await sb.auth.getSession()).data.session; if (!s) return;
      fetch(URL0 + '/functions/v1/dangolbang-notify', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + s.access_token, apikey: KEY0 }, body: JSON.stringify(dm ? { dm: msg } : { msg: msg }) }).catch(function(){});
    } catch (e) {}
  }
  function won(n){ return (Number(n) || 0).toLocaleString('ko-KR') + '원'; }
  function first(s){ s = String(s || '').replace(/\[[^\]]*\]/g, ''); var m = s.match(/[\p{L}\p{N}]/u); return m ? m[0] : '?'; }   // [시험] 같은 머리말 · 기호는 건너뜀
  function photo(path, label){ return path ? '<img alt="" src="' + esc(path) + '">' : esc(first(label)); }
  function hm(t){ var d = new Date(t); return (d.getHours() < 12 ? '오전 ' : '오후 ') + ((d.getHours() % 12) || 12) + ':' + String(d.getMinutes()).padStart(2, '0'); }
  function ymd(t){ var d = new Date(t); return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일'; }
  function sheet(html){
    var bg = document.createElement('div'); bg.className = 'sheet-bg';
    bg.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' + html + '</div>';
    bg.addEventListener('click', function(e){ if (e.target === bg) close(); });
    function close(){ bg.remove(); }
    document.body.appendChild(bg); return { el: bg.firstChild, close: close };
  }
  /* 주야간 단추 (고른 값은 이 휴대폰에만 기억) */
  var SUN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  function themeBtn(where){
    var R = document.documentElement;
    function dark(){ var t = R.getAttribute('data-theme'); return t ? t === 'dark' : !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); }
    var b = document.createElement('button'); b.type = 'button'; b.className = 'iconbtn';
    function paint(){ var d = dark(); b.innerHTML = d ? SUN : MOON; b.title = b.ariaLabel = d ? '주간 모드로' : '야간 모드로'; }
    b.onclick = function(){ var t = dark() ? 'light' : 'dark'; R.setAttribute('data-theme', t); try { localStorage.setItem('dgb_theme', t); } catch (e) {} paint(); };
    paint(); if (where) where.appendChild(b); return b;
  }
  async function copy(text){
    try { await navigator.clipboard.writeText(text); toast('복사했어요.'); }
    catch (e) { var i = document.createElement('textarea'); i.value = text; document.body.appendChild(i); i.select(); try { document.execCommand('copy'); toast('복사했어요.'); } catch (x) { toast(text); } i.remove(); }
  }
  async function share(title, text, url){
    if (navigator.share) { try { await navigator.share({ title: title, text: text, url: url }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
    copy(text + '\n' + url);
  }
  /* 만 14세 확인(처음 한 번) */
  async function ensureAge(){
    var me = await rpc('dgb_me_set', {});
    if (me && me.age14) return true;
    return new Promise(function(ok){
      var s = sheet('<h3>처음 오셨네요</h3><p class="hint">단골방은 만 14세 이상만 쓸 수 있어요.</p>' +
        '<label class="chk"><input type="checkbox" id="a14">만 14세 이상입니다</label>' +
        '<p class="hint">계속하면 <a href="terms.html" target="_blank">이용약관</a>과 <a href="privacy.html" target="_blank">개인정보 처리방침</a>에 동의하는 것으로 봅니다.</p>' +
        '<button class="btn" type="button" id="a14go">확인</button>');
      s.el.querySelector('#a14go').onclick = async function(){
        if (!s.el.querySelector('#a14').checked) return toast(ERR.age14);
        try { await rpc('dgb_me_set', { p_age14: true }); s.close(); ok(true); } catch (e) { toast(errText(e)); }
      };
    });
  }
  var CATS = ['분식', '한식', '중식', '일식', '치킨 · 피자', '카페', '빵집', '반찬 · 도시락', '정육점', '과일 · 채소', '미용실', '네일 · 피부', '세탁소', '꽃집', '편의점 · 마트', '기타'];
  var BIZ = '위브앱솔루션 · 대표 이미화 · 사업자등록번호 206-08-71754<br>경기도 수원시 권선구 수성로47 10동 501호 · 010-9237-9042 · weapps.kr@gmail.com';
  window.DGB = { CATS: CATS, BIZ: BIZ, sb: sb, URL: URL0, KEY: KEY0, $: $, esc: esc, toast: toast, errText: errText, ERR: ERR, ready: ready, rpc: rpc, notify: notify,
    won: won, first: first, photo: photo, hm: hm, ymd: ymd, sheet: sheet, themeBtn: themeBtn, copy: copy, share: share, ensureAge: ensureAge };
})();
