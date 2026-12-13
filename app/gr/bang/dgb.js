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
    call_plan: '이용권이 켜진 방에서 통화할 수 있어요.', call_used_up: '이 방의 통화 한도를 다 썼어요. ☰ → 이용권에서 누구나 보충할 수 있어요.',
    guest_calls_off: '이 방은 사장님이 손님끼리 통화를 꺼 두었어요. 사장님과는 통화할 수 있어요.', call_off: '이분은 통화 받기를 꺼 두었어요.', no_plan: '이용권이 있을 때 살 수 있어요.', addon_plan: '이용권이 켜진 방에서 보충할 수 있어요.', ppo_none: '폰플러스원 요금제가 있을 때 쓸 수 있어요.', owner_exists: '이미 사장님이 계신 방이에요.', ppo_limit: '폰플러스원 요금제의 단골방 개수를 다 썼어요.',
    photo_plan: '이용권이 켜진 방에서 사진 · 동영상을 보낼 수 있어요.', photo_full: '이 방의 사진 · 동영상 보관 공간이 다 찼어요. ☰ → 이용권에서 보충할 수 있어요.', photo_denied: '사진을 올릴 수 없어요(권한 · 공간을 확인해 주세요).', photo_bad: '사진 파일을 읽지 못했어요.', video_bad: '이 동영상 형식은 보낼 수 없어요(mp4 · mov · webm).', video_big: '동영상이 너무 커요(30MB까지). 더 짧게 찍어 주세요.', photo_fail: '사진을 올리지 못했어요. 다시 해 주세요.',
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
      var r = await sb.auth.signInAnonymously({ options: { data: { app: /phoneplusone/.test(location.hostname) ? 'ppo_bang' : 'dangolbang' } } });   /* 관리자 통계: 어느 앱에서 시작했는지 */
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
  /* 🙂 프로필: 사진 주소 · 'e:그림' · 없으면 첫 글자 (54_dangolbang_face.sql) */
  function face(photo, nick){
    if (photo && /^e:/.test(photo)) return '<i class="fc-e">' + esc(photo.slice(2)) + '</i>';
    if (photo && /^https:\/\/[^"'<>]+\/dangolbang\/[0-9a-f-]{36}\/face\//.test(photo)) return '<img class="fc-i" alt="" loading="lazy" src="' + esc(photo) + '">';
    return esc(first(nick));
  }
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
  /* 📱 2026-12-10 단골방 앱(안드로이드 · 아이폰) — 앱 안에서만: 알림 주소 맡기기 · 알림 누르면 그 방으로 · 앱 결제.
     앱 표시: 아이폰은 앱이 window.ALIAS_APP='dangolbang' 을 넣고, 안드로이드는 앱 이름표(DGBApp)를 붙입니다. 폰플러스원 안(PPO_GARIM)은 앱이 아님. */
  if (!window.sb) window.sb = sb;
  /* 앱 안에서는 바탕화면 바로가기(웹 브라우저 기능) 단추를 숨김 */
  try { if (isApp()) document.documentElement.classList.add('inapp'); } catch (e) {}   // aliascall_store.js 가 이 로그인으로 영수증을 보냄
  function isApp(){
    try { if (window.PPO_GARIM) return false;
      return window.ALIAS_APP === 'dangolbang' || /DGBApp/.test(navigator.userAgent) || !!(window.AliasNative && AliasNative.appKind && AliasNative.appKind() === 'dangolbang'); } catch (e) { return false; }
  }
  function PN(){ try { return isApp() && window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform() && Capacitor.Plugins && Capacitor.Plugins.PushNotifications; } catch (e) { return null; } }
  function pushToken(P){
    return new Promise(function(res, rej){
      var done = false, t = setTimeout(function(){ if (!done) { done = true; rej(new Error('timeout')); } }, 15000);
      P.addListener('registration', function(x){ if (!done) { done = true; clearTimeout(t); res(x.value); } });
      P.addListener('registrationError', function(e){ if (!done) { done = true; clearTimeout(t); rej(new Error(JSON.stringify(e))); } });
      P.register();
    });
  }
  async function pushSync(force){
    var P = PN(); if (!P) return;
    var last = 0; try { last = +localStorage.getItem('dgb_push_at') || 0; } catch (e) {}
    /* 🔴 2026-12-12 알림에서 바로 [답장] [읽음]: 앱이 되는지(qr1) 기기 종류에 붙여 적음. 처음 한 번은 바로 다시 적음 */
    var caps = ''; try { if (window.AliasNative && typeof AliasNative.caps === 'function') caps = String(AliasNative.caps() || ''); } catch (e) {}
    var capsSaved = null; try { capsSaved = localStorage.getItem('dgb_push_caps'); } catch (e) {}
    if (!force && Date.now() - last < 86400e3 && capsSaved === caps) return;
    await ready();
    try { if (Capacitor.getPlatform && Capacitor.getPlatform() === 'android' && P.createChannel) {   // 안드로이드 알림 종류(설정에서 따로 끌 수 있게)
      await P.createChannel({ id: 'dangolbang_msg', name: '단골방 소식 · 특가', importance: 4, sound: 'default' });
      await P.createChannel({ id: 'dangolbang_order', name: '주문 · 주문 응답', importance: 5, sound: 'default' });
      await P.createChannel({ id: 'dangolbang_dm', name: '쪽지', importance: 4, sound: 'default' });
      await P.createChannel({ id: 'dangolbang_call', name: '전화', importance: 5, sound: 'default' });
    } } catch (e) {}
    var perm = await P.checkPermissions();
    if (perm.receive !== 'granted') { perm = await P.requestPermissions(); if (perm.receive !== 'granted') return; }
    var tk = await pushToken(P);
    var r = await sb.rpc('dgb_push_set', { p_token: tk, p_platform: ((Capacitor.getPlatform && Capacitor.getPlatform()) || '') + (caps ? ':' + caps : '') });
    if (r.data && r.data.ok) { try { localStorage.setItem('dgb_push_at', String(Date.now())); localStorage.setItem('dgb_push_caps', caps); } catch (e) {} }
  }
  (function(){ var P = PN(); if (!P || window.__dgbTap) return; window.__dgbTap = true;
    P.addListener('pushNotificationActionPerformed', function(a){ var d = (a && a.notification && a.notification.data) || {};
      if (d.url && /^(room\.html\?r=[0-9a-f-]{36}|dm\.html)$/.test(d.url)) location.href = d.url; });
    setTimeout(function(){ pushSync().catch(function(){}); }, 1500); })();
  /* 앱 결제: sku = dangolbang_…(애플은 앱이 끝에 _nr 를 붙여 찾음). 사장님이 사면 사장님 이용권(dangolbang_owner) */
  function buy(sku, room, asOwner, after){
    if (window.PPO_GARIM) return toast('폰플러스원 안에서는 살 수 없어요.');
    if (window.ACStore && ACStore.oldApp && ACStore.oldApp()) return toast('앱을 최신으로 업데이트한 뒤 다시 눌러 주세요.');
    if (!(window.ACStore && ACStore.inApp())) return toast('이용권 · 보충권은 단골방 앱에서 살 수 있어요.');
    ACStore.onDone = function(r){
      if (r && r.ok) { toast(r.already ? '이미 적용된 결제예요.' : '결제가 끝났어요. 고맙습니다!'); if (after) after(r); return; }
      if (!r || r.canceled) return toast('결제를 취소했어요.');
      if (r.pending) return toast('결제가 아직 끝나지 않았어요. 끝나면 자동으로 적용돼요.');
      if (r.error === 'login') return toast('로그인이 풀렸어요. 앱을 다시 열어 주세요.');
      var why = String(r.error || ''); if (/[{}]|permission|HTTP|androidpublisher|token|apple/i.test(why)) why = '결제 확인이 늦어지고 있어요. 다시 결제하지 마시고 잠시 뒤 앱을 다시 열어 주세요.';
      toast('결제를 마치지 못했어요. ' + (ERR[why] || why));
    };
    ready().then(function(){ ACStore.buy(sku, { usageKind: asOwner ? 'dangolbang_owner' : 'dangolbang', usageTargetId: room || null }); });
  }
  /* 📷 사진 올리기: 긴 변 1600px · JPEG 로 줄여서 Storage 'dangolbang/<방>/<chat|shop|deal>/<임의>.jpg' 에. 주소를 돌려줌 */
  function shrink(file, max){
    return new Promise(function(ok, no){
      var img = new Image(), u = URL.createObjectURL(file);
      img.onload = function(){ var M = max || 1600, w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, M / Math.max(w, h));
        var c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
        c.toBlob(function(b){ b ? ok(b) : no(new Error('photo_bad')); }, 'image/jpeg', 0.82); };
      img.onerror = function(){ URL.revokeObjectURL(u); no(new Error('photo_bad')); };
      img.src = u;
    });
  }
  async function upload(room, kind, file){
    if (!file || !/^image\//.test(file.type || 'image/')) throw new Error('photo_bad');
    await ready();
    var blob = await shrink(file, kind === 'face' ? 640 : 1600);
    var id = (window.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2)).replace(/[^A-Za-z0-9_-]/g, '');
    if (kind === 'face') { var ss = (await sb.auth.getSession()).data.session; id = (ss && ss.user ? ss.user.id : '') + '-' + id.slice(0, 12); }   // 🙂 프로필 사진: 파일 이름이 내 계정 번호로 시작해야 올라감(54)
    var path = room + '/' + kind + '/' + id + '.jpg';
    var r = await sb.storage.from('dangolbang').upload(path, blob, { contentType: 'image/jpeg', upsert: false });
    if (r.error) throw new Error(/row-level|policy|403|Unauthorized/i.test(r.error.message || '') ? 'photo_denied' : (r.error.message || 'photo_fail'));
    return URL0 + '/storage/v1/object/public/dangolbang/' + path;
  }
  /* 🎬 짧은 동영상(30초 · 30MB까지): 줄이지 않고 그대로 'dangolbang/<방>/chat/<임의>.<mp4|mov|webm>' */
  function videoSecs(file){
    return new Promise(function(ok){
      var v = document.createElement('video'), u = URL.createObjectURL(file), fin = false; v.preload = 'metadata'; v.muted = true;
      var done = function(x){ if (fin) return; fin = true; URL.revokeObjectURL(u); ok(x); };
      v.onloadedmetadata = function(){ done(isFinite(v.duration) ? v.duration : 0); };
      v.onerror = function(){ done(0); }; setTimeout(function(){ done(0); }, 8000);
      v.src = u;
    });
  }
  async function uploadVideo(room, file){
    var ty = (file.type || '').toLowerCase(), ext = ty === 'video/quicktime' ? 'mov' : ty === 'video/webm' ? 'webm' : ty === 'video/mp4' ? 'mp4' : null;
    if (!ext) throw new Error('video_bad');
    await ready();
    var id = (window.crypto && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(36).slice(2)).replace(/[^A-Za-z0-9_-]/g, '');
    var path = room + '/chat/' + id + '.' + ext;
    var r = await sb.storage.from('dangolbang').upload(path, file, { contentType: ty, upsert: false });
    if (r.error) throw new Error(/row-level|policy|403|Unauthorized/i.test(r.error.message || '') ? 'photo_denied' : /size|large|413/i.test(r.error.message || '') ? 'video_big' : (r.error.message || 'photo_fail'));
    return URL0 + '/storage/v1/object/public/dangolbang/' + path;
  }
  window.DGB = { CATS: CATS, BIZ: BIZ, sb: sb, URL: URL0, KEY: KEY0, $: $, esc: esc, toast: toast, errText: errText, ERR: ERR, ready: ready, rpc: rpc, notify: notify,
    won: won, first: first, face: face, photo: photo, hm: hm, ymd: ymd, sheet: sheet, themeBtn: themeBtn, copy: copy, share: share, ensureAge: ensureAge, isApp: isApp, pushSync: pushSync, buy: buy, upload: upload, uploadVideo: uploadVideo, videoSecs: videoSecs };
})();
