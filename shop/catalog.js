/* 위브 이용권 안내 · 상품몰 — 상품표 (2026-12-24)
   값은 각 앱의 상품 화면 · 서버 상품표에서 옮겨 왔습니다. 값이 바뀌면 여기도 함께 고칩니다.
   부름 대화 · 전화 이용권과 폰플러스원 요금제 · 보충권은 화면이 열릴 때 서버 요금표에서 다시 읽어 맞춥니다(shop.js).
   buy.web = 웹에서 바로 살 수 있는 주소, 없으면 앱에서만 삽니다. */
window.SHOP = (function () {
  var PLAY = 'https://play.google.com/store/apps/details?id=com.weaveapp.';
  var IOS = 'https://apps.apple.com/kr/app/id';

  var ROOM = [   // 단톡방 상품 — 단톡방 · 야자타임 · BOSS · 와파 · 폰플러스원 모임방에서 같은 값
    { id: 'room1y', icon: '🚪', name: '방 이용 1년', price: '9,900원', unit: '방 1개 · 1년',
      has: ['방 하나를 1년 동안 열어 둡니다', '사진 · 동영상 보관 3GB', '방 음성 통화 600분 · 영상 통화 60분'],
      for: '모임 · 동호회 · 가족방을 번호 없이 오래 쓰실 때. 방장이 아니어도 방 사람 누구나 사서 이어 갈 수 있어요.',
      note: '🆕 방을 만들기 전에 미리 사 둘 수 있어요. 1년은 산 날이 아니라 방을 만든 날부터 셉니다.' },
    { id: 'room10g', icon: '💾', name: '방 저장 공간 +10GB', price: '7,900원', unit: '방 1개 · 1년',
      has: ['방의 사진 · 동영상 보관 공간 10GB 더'], for: '사진 · 동영상이 많아 방 공간이 모자랄 때만. 기간은 늘지 않아요.' },
    { id: 'roomvoice', icon: '📞', name: '방 음성 통화 +300분', price: '3,300원', unit: '방 1개',
      has: ['방 안 번호 없는 음성 통화 300분 더'], for: '방에서 통화를 많이 하셔서 기본 600분이 모자랄 때.' },
    { id: 'roomvideo', icon: '🎥', name: '방 영상 통화 +100분', price: '3,300원', unit: '방 1개',
      has: ['방 안 번호 없는 영상 통화 100분 더'], for: '얼굴 보며 통화하는 모임이 잦을 때.' },
    { id: 'gal5', icon: '🖼️', name: '내 갤러리 5GB', price: '4,900원', unit: '나 · 1년',
      has: ['나만 쓰는 갤러리 5GB', '동영상도 올릴 수 있어요'], for: '방과 상관없이 내 사진 · 동영상을 모아 둘 때. 무료는 사진 200장 · 500MB.' },
    { id: 'gal15', icon: '🗃️', name: '내 갤러리 15GB', price: '9,900원', unit: '나 · 1년',
      has: ['나만 쓰는 갤러리 15GB', '동영상도 올릴 수 있어요'], for: '사진 · 동영상이 아주 많은 분.' }
  ];
  var AI_TIME = [
    { id: 'ai30', icon: '🤖', name: 'AI 시간 30분', price: '6,600원', unit: '30분 · 기한 없음',
      has: ['통화 중 AI 통역', '마주 보고 AI 통역', 'AI 전화비서 위브가 대신 받기'],
      for: '외국인과 말이 안 통할 때, 전화를 못 받을 때 위브가 대신 받게 할 때. 쓴 만큼 초 단위로 줄어요.' },
    { id: 'ai60', icon: '🤖', name: 'AI 시간 60분', price: '12,100원', unit: '60분 · 기한 없음',
      has: ['30분짜리 두 장보다 조금 저렴', '통역 · 위브에 함께 씁니다'], for: 'AI 통역 · 위브를 자주 쓰시는 분.' }
  ];
  var CONSULT = [
    ['ctt1', '✍️', '글로 묻고 글로 받기 · 중급', '6,600원'], ['ctt2', '✍️', '글로 묻고 글로 받기 · 상급', '8,800원'],
    ['ctv1', '🔊', '글로 묻고 목소리로 듣기 · 중급', '9,900원'], ['ctv2', '🔊', '글로 묻고 목소리로 듣기 · 상급', '13,200원'],
    ['cvt1', '🎙️', '말로 묻고 글로 받기 · 중급', '9,900원'], ['cvt2', '🎙️', '말로 묻고 글로 받기 · 상급', '13,200원'],
    ['cvv1', '🗣️', '말로 묻고 목소리로 듣기 · 중급', '13,200원'], ['cvv2', '🗣️', '말로 묻고 목소리로 듣기 · 상급', '16,500원']
  ].map(function (c) {
    return { id: c[0], icon: c[1], name: 'AI 역술가 상담 · ' + c[2], price: c[3], unit: '상담 1번',
      has: ['한 번에 질문 20번까지 · 최대 30분', '역술가 10명 가운데 골라서'], for: '사주를 바탕으로 고민을 직접 묻고 싶을 때. 상급은 더 길고 자세하게 답해요.' };
  });
  function clone(list) { return list.map(function (p) { return Object.assign({}, p); }); }

  var APPS = [
    { id: 'ppo', name: '폰플러스원', en: 'PhonePlusOne', color: '#0E7C86', icon: '📱',
      line: '내 번호를 감추는 두 번째 전화 · 통역 · 핫라인 · 모임방을 한 앱에',
      guide: 'https://phoneplusone.com/app/ppo_guide.html', site: 'https://phoneplusone.com',
      stores: [['Google Play', PLAY + 'phoneplusone']],
      buy: { web: 'https://phoneplusone.com/app/ppo_gift.html', steps: ['앱: 아래 메뉴 ⚙️ 나 · 요금 → 요금제 바꾸기 또는 보충권 → Google Play 결제(자동 갱신 구독).', '웹: phoneplusone.com 「선물하기」에서 「내 계정에」를 고르고 카드로 결제(1개월권 · 자동 결제 없음).', '로그인하지 않아도 이메일 + 주문 비밀번호로 선물을 살 수 있어요.'] },
      use: ['결제하면 바로 내 계정에 붙습니다. 1개월권은 쓰는 요금제가 있으면 그게 끝난 뒤 이어서 시작돼요.', '남은 양은 ⚙️ 나 · 요금에서 봅니다.', '받은 상품권은 phoneplusone.com → 「받은 상품권 등록하기」에서 등록합니다.'],
      gift: '🎁 선물하기에서 요금제 1개월권 · 보충권을 사서 받는 분 @아이디로 바로 붙이거나, 상품권 번호 · 링크를 카카오톡 · 문자로 보내세요. 받기 어려워하시는 분은 「🛠 받는 분이 휴대폰을 잘 못 다루세요」에 체크하면 위브가 대신 붙여 드려요.',
      giftUrl: 'https://phoneplusone.com/app/ppo_gift.html?way=gift&sku=',
      giftSku: { essential: 'ppo_essential_gift1', lite: 'ppo_lite_gift1', basic: 'ppo_basic_gift1', plus: 'ppo_plus_gift1', pro: 'ppo_pro_gift1', signature: 'ppo_signature_gift1',
                 ppo_voice300: 'ppo_voice300', ppo_video100: 'ppo_video100', ppo_interp30: 'ppo_interp30', ppo_interp60: 'ppo_interp60', ppo_storage10: 'ppo_storage10', ppo_notify1000: 'ppo_notify1000', ppo_onetime10: 'ppo_onetime10' },
      groups: [
        { title: '요금제 — 모든 기능이 들어 있고 양만 달라요', live: 'ppo_plans', items: [
          { id: 'essential', icon: '🌱', name: '에센셜', price: '3,300원', unit: '한 달', has: ['음성 60분 · 영상 10분 · 통역 5분', '저장 1GB'], for: '가족 몇 명과 가끔 통화 · 핫라인으로 바로 연결' },
          { id: 'lite', icon: '💡', name: '라이트', price: '9,900원', unit: '한 달', best: '추천', has: ['음성 500분 · 영상 100분 · 통역 15분', '저장 5GB'], for: '매일 통화하는 분 · 처음이라 잘 모르겠으면 이것' },
          { id: 'basic', icon: '🏠', name: '베이직', price: '22,000원', unit: '한 달', has: ['음성 1,000분 · 영상 200분 · 통역 30분', '저장 10GB'], for: '가족 · 친구와 자주 · 모임방도 여러 개' },
          { id: 'plus', icon: '➕', name: '플러스', price: '33,000원', unit: '한 달', has: ['음성 3,000분 · 영상 600분 · 통역 60분', '저장 30GB'], for: '영상통화 · AI 통역을 자주 쓰는 분' },
          { id: 'pro', icon: '💼', name: '프로', price: '55,000원', unit: '한 달', has: ['음성 무제한 · 영상 1,500분 · 통역 150분', '저장 100GB'], for: '가게 · 일로 많이 쓰는 분' },
          { id: 'signature', icon: '👑', name: '시그니처', price: '99,000원', unit: '한 달', has: ['음성 무제한 · 영상 3,000분 · 통역 300분', '저장 300GB'], for: '많은 사람 · 많은 번호를 함께 관리하는 분' }
        ], foot: '1년으로 결제하면 12개월 값으로 13개월을 씁니다. 자동 갱신되며 언제든 해지할 수 있어요.' },
        { title: '보충권 — 이번 달 양이 모자랄 때만', live: 'ppo_products', items: [
          { id: 'ppo_voice300', icon: '📞', name: '음성 통화 +300분', price: '3,300원', has: ['요금제 양을 먼저 쓰고, 모자랄 때 여기서'], for: '통화가 많은 달' },
          { id: 'ppo_video100', icon: '🎥', name: '영상 통화 +100분', price: '5,500원', has: ['요금제 양을 먼저 쓰고, 모자랄 때 여기서'], for: '영상통화가 많은 달' },
          { id: 'ppo_interp30', icon: '🌐', name: 'AI 통역 30분', price: '6,600원', has: ['마주 보고 통역 · 통화 통역'], for: '외국인과 이야기할 일이 생겼을 때' },
          { id: 'ppo_interp60', icon: '🌐', name: 'AI 통역 60분', price: '12,100원', has: ['마주 보고 통역 · 통화 통역'], for: '통역을 오래 쓸 때' },
          { id: 'ppo_storage10', icon: '💾', name: '저장 공간 +10GB', price: '2,200원', has: ['사진 · 영상 · 파일 보관 10GB 더'], for: '공간이 가득 찼을 때' },
          { id: 'ppo_notify1000', icon: '📣', name: '알림 +1,000건', price: '5,500원', has: ['동시통보 · 알림 1,000건 더'], for: '모임 · 가게에서 알림을 많이 보낼 때' },
          { id: 'ppo_onetime10', icon: '🎟️', name: '1회용 연락처 +10개', price: '3,300원', has: ['한 번 쓰고 버리는 연락처 10개 더'], for: '중고거래 · 배달처럼 잠깐만 연락할 때' }
        ] },
        { title: '번호 — 하나 더 · 외우기 쉬운 번호', live: 'ppo_products', items: [
          { id: 'ppo_num_extra', icon: '🔢', name: '번호 하나 더', price: '3,300원', has: ['위브번호를 하나 더 받기'], for: '일 · 개인 번호를 나눠 쓸 때' , noweb: true },
          { id: 'ppo_num_silver', icon: '🥈', name: '좋은 번호 · 실버', price: '11,000원', has: ['같은 숫자가 이어지는 번호'], for: '손님이 외우기 쉬운 번호가 필요할 때' , noweb: true },
          { id: 'ppo_num_gold', icon: '🥇', name: '좋은 번호 · 골드', price: '55,000원', has: ['더 외우기 쉬운 번호'], for: '가게 · 사무실 대표 번호' , noweb: true },
          { id: 'ppo_num_premium', icon: '💎', name: '좋은 번호 · 프리미엄', price: '110,000원', has: ['가장 외우기 쉬운 번호'], for: '한 번 들으면 잊지 않는 번호' , noweb: true },
          { id: 'ppo_num_transfer', icon: '🔁', name: '번호 넘기기', price: '3,300원', has: ['내 번호를 다른 분 계정으로 옮기기'], for: '가족 · 직원에게 번호를 넘겨줄 때' , noweb: true }
        ] }
      ] },

    { id: 'wafa', name: '와파', en: 'WAFA', color: '#1F6FEB', icon: '☎️',
      line: '와이파이로 걸고 받는 비상폰 · 내 와파 번호 · 단톡방까지',
      guide: 'https://wafa.kr/wafa_guide.html', site: 'https://wafa.kr',
      stores: [['Google Play', PLAY + 'wafa']],
      buy: { web: 'https://wafa.kr/wafa_gift.html', steps: ['앱: 다이얼 7 또는 💳 요금 → 「하고 싶은 일을 고르세요」 → 스토어 결제(요금제는 자동 갱신 구독).', '웹: wafa.kr 「웹에서 사기 · 선물하기」 → 「내 와파에」 → 카드 결제(요금제 1 · 3 · 6 · 12개월 · 자동 결제 없음).', '로그인하지 않아도 이메일만으로 선물을 살 수 있어요.'] },
      use: ['결제하면 바로 내 계정에 붙습니다. 앱에서 자동 갱신 구독 중이면, 웹 기간권은 그 구독이 끝난 뒤 이어서 시작돼요.', '남은 양은 다이얼 8 또는 📊 사용량에서 봅니다.'],
      gift: '🎁 선물하기로 요금제 기간권 · 보충권을 사서 받는 분 @아이디로 바로 붙이거나, 선물 번호 · 링크를 카카오톡 · 문자로 보내세요. 받기 어려워하시는 분은 「🛠 받는 분이 휴대폰을 잘 못 다루세요」에 체크하면 위브가 대신 붙여 드려요.',
      giftUrl: 'https://wafa.kr/wafa_gift.html?way=gift&sku=',
      giftSku: { p1: 'wafa_web_1m', p3: 'wafa_web_3m', p6: 'wafa_web_6m', p12: 'wafa_web_12m', topup: 'wafa_addon' },
      groups: [
        { title: '요금제 — 전화 · 문자 쓰기', items: [
          { id: 'p1', icon: '📞', name: '와파 요금제 1개월', price: '1,500원', unit: '1개월 · 자동 갱신', has: ['달마다 음성 300분 · 영상 100분 · 보관 1GB', '문자 무제한'], for: '와이파이만 되는 휴대폰을 비상폰 · 업무폰으로 쓸 때' },
          { id: 'p3', icon: '📞', name: '와파 요금제 3개월', price: '3,300원', unit: '3개월 · 자동 갱신', has: ['1개월과 같은 양 · 3개월'], for: '석 달 이상 쓰실 때' },
          { id: 'p6', icon: '📞', name: '와파 요금제 6개월', price: '5,500원', unit: '6개월 · 자동 갱신', has: ['1개월과 같은 양 · 6개월'], for: '반년 이상 쓰실 때' },
          { id: 'p12', icon: '📞', name: '와파 요금제 12개월', price: '9,900원', unit: '12개월 · 자동 갱신', best: '한 달 825원꼴', has: ['1개월과 같은 양 · 12개월'], for: '오래 쓰실 때 가장 저렴' }
        ], foot: '남은 시간은 다음 달로 넘어갑니다. 구독이 끝나도 문자와 전화 받기는 됩니다. 해지는 스토어 구독 화면에서 언제든.' },
        { title: '보충권 · 번호 · AI', items: [
          { id: 'topup', icon: '➕', name: '보충권', price: '1,100원', unit: '1장', has: ['음성 330분 · 영상 110분 · 보관 1.1GB 중 하나로 담기', '[📞 음성으로 모두 담기]처럼 단추 하나로'], for: '이번 달 양이 모자랄 때' },
          { id: 'number', icon: '🔢', name: '번호 하나 더 · 좋은 번호', price: '3,300원~', has: ['와파 번호를 하나 더 받거나', '외우기 쉬운 번호 고르기'], for: '번호를 나눠 쓰거나 외우기 쉬운 번호가 필요할 때', noweb: true }
        ].concat(clone(AI_TIME).map(function (p) { p.web = 'https://wafa.kr/interp_buy.html'; p.giftUrl = 'https://burum.kr/burum_gift.html?way=gift&sku=interp_' + p.id.slice(2); return p; })) },
        { title: '💬 와파 단톡방', items: clone(ROOM).map(function (p) { p.noweb = true; return p; }), foot: '처음 만든 방 하나는 7일 체험. 단톡방 첫 화면의 「이용권 구매」 띠에서 삽니다.' }
      ] },

    // 🌱 2026-12-27 중고폰 부활 (rephone.kr) — 와파와 같은 계정 · 같은 번호 · 같은 요금. 웹 구매 · 선물은 와파 화면을 함께 씀
    { id: 'upr', name: '중고폰 부활', en: 'Used Phone Revival', color: '#15803D', icon: '🌱',
      line: '서랍 속 옛 폰을 와이파이 전화로 · 큰 다이얼 12칸 · 16개 언어',
      guide: 'https://wafa.kr/wafa_guide.html', site: 'https://rephone.kr',
      stores: [['Google Play', PLAY + 'usedphone']],   /* 🌱 2026-12-27 구글 플레이 출시 */
      storeNote: '아이폰(앱스토어)은 심사 중 — 그동안 아이폰에서는 rephone.kr 을 바탕화면에 추가해 쓰실 수 있어요.',
      buy: { web: 'https://wafa.kr/wafa_gift.html', steps: ['앱: 0 「내 번호」 → 「이용권」 → 스토어 결제(요금제는 자동 갱신 구독).', '웹: 「웹에서 사기 · 선물하기」 → 「내 와파에」(같은 계정) → 카드 결제(요금제 1 · 3 · 6 · 12개월 · 자동 결제 없음). 와파와 같은 계정이라 같은 화면에서 삽니다.', '로그인하지 않아도 이메일만으로 선물을 살 수 있어요.'] },
      use: ['결제하면 바로 내 계정에 붙습니다. 와파와 같은 계정이라 두 앱 어디서 써도 같은 이용권이에요.', '남은 양은 0 「내 번호」 → 「이용권」에서 봅니다.'],
      gift: '🎁 서랍 속 폰을 부모님 · 아이에게 깨워 드릴 때 이용권을 선물하세요. 받는 분 @아이디로 바로 붙이거나, 선물 번호 · 링크를 카카오톡 · 문자로 보내세요. 받기 어려워하시면 「🛠 받는 분이 휴대폰을 잘 못 다루세요」에 체크하면 위브가 대신 붙여 드려요.',
      giftUrl: 'https://wafa.kr/wafa_gift.html?way=gift&sku=',
      giftSku: { p1: 'wafa_web_1m', p3: 'wafa_web_3m', p6: 'wafa_web_6m', p12: 'wafa_web_12m', topup: 'wafa_addon' },
      groups: [
        { title: '요금제 — 옛 폰으로 전화 · 문자', items: [
          { id: 'p1', icon: '📞', name: '중고폰 부활 요금제 1개월', price: '1,500원', unit: '1개월 · 자동 갱신', has: ['달마다 음성 300분 · 영상 100분 · 보관 1GB', '문자 무제한'], for: '서랍 속 옛 폰을 부모님 집전화 · 아이 첫 폰 · 가게 전화로 쓸 때' },
          { id: 'p3', icon: '📞', name: '중고폰 부활 요금제 3개월', price: '3,300원', unit: '3개월 · 자동 갱신', has: ['1개월과 같은 양 · 3개월'], for: '석 달 이상 쓰실 때' },
          { id: 'p6', icon: '📞', name: '중고폰 부활 요금제 6개월', price: '5,500원', unit: '6개월 · 자동 갱신', has: ['1개월과 같은 양 · 6개월'], for: '반년 이상 쓰실 때' },
          { id: 'p12', icon: '📞', name: '중고폰 부활 요금제 12개월', price: '9,900원', unit: '12개월 · 자동 갱신', best: '한 달 825원꼴', has: ['1개월과 같은 양 · 12개월'], for: '오래 쓰실 때 가장 저렴' }
        ], foot: '와파 요금제와 같은 상품 · 같은 값입니다(같은 계정). 남은 시간은 다음 달로 넘어가고, 구독이 끝나도 문자와 전화 받기는 됩니다.' },
        { title: '보충권 · 번호 · AI', items: [
          { id: 'topup', icon: '➕', name: '보충권', price: '1,100원', unit: '1장', has: ['음성 330분 · 영상 110분 · 보관 1.1GB 중 하나로 담기'], for: '이번 달 양이 모자랄 때' },
          { id: 'number', icon: '🔢', name: '번호 하나 더 · 좋은 번호', price: '3,300원~', has: ['번호를 하나 더 받거나', '외우기 쉬운 번호 고르기 (4-3-3 · 세계에 하나뿐)'], for: '가게 번호를 따로 두거나 외우기 쉬운 번호가 필요할 때', noweb: true }
        ].concat(clone(AI_TIME).slice(0, 1).map(function (p) { p.web = 'https://wafa.kr/interp_buy.html'; p.giftUrl = 'https://burum.kr/burum_gift.html?way=gift&sku=interp_30'; p.has = ['마주 보고 AI 통역 (4번 칸)', 'AI 전화비서 위브가 대신 받기', '여러 장 사면 시간이 쌓여요']; return p; })),
          foot: '🌱 옛 폰 한 대를 다시 쓰면 새 폰 한 대를 덜 만듭니다 — 작은 행동으로 지구를 살려요.' }
      ] },

    // 🎵 2027-01-02 DJ 위브 (wafa.kr/dj · mydj.kr) — 와파 · 부름과 같은 계정. 웹 구매는 wafa.kr/dj/shop.html
    { id: 'djweve', name: 'DJ 위브', en: 'DJ Weve', color: '#6D28D9', icon: '🎧',
      line: '말로 신청하면 찾아서 틀어 드려요 — 같은 노래를 같은 순간에 함께',
      guide: 'https://wafa.kr/dj/guide.html', site: 'https://mydj.kr',
      gift: '🎁 이용권 · 응원 별은 선물할 수 있어요. 선물 번호 · 링크를 카카오톡 · 문자로 보내거나, 받는 분 @아이디로 바로 넣어요. 받기 어려워하시면 「🛠 대신 붙여 드려요」에 체크하세요.',
      giftUrl: 'https://wafa.kr/dj/gift.html?app=dj&sku=',
      giftSku: { dj250: 'dj_pass_250', dj600: 'dj_pass_600', dj1000: 'dj_pass_1000', dj2000: 'dj_pass_2000', ai300: 'dj_ai_300', ai500: 'dj_ai_500', ai1000: 'dj_ai_1000', star10: 'radio_star_10', star50: 'radio_star_50', star100: 'radio_star_100', star500: 'radio_star_500' },
      stores: [['Google Play', PLAY + 'djweve']],
      storeNote: '아이폰(앱스토어)은 심사 중 — 그동안 아이폰에서는 wafa.kr/dj 를 브라우저로 쓰실 수 있어요.',
      buy: { web: 'https://wafa.kr/dj/shop.html', steps: ['앱: 「🎙 진행DJ 이용화면」 → 「💳 이용권」 → 스토어 결제.', '웹: wafa.kr/dj/shop.html 에 로그인 → 상품을 고르고 카드 결제(해외는 PayPal).'] },
      use: ['듣는 분은 이용권 없이 로그인하지 않고 들어와 신청하고 들어요. 이용권은 방을 만들어 진행하는 분에게만 필요해요.', '결제하면 바로 내 계정에 붙고, 남은 기간 · AI 횟수는 진행DJ 이용화면 위쪽에 보여요.', '음악은 유튜브 공식 플레이어로 재생해요. 이용권은 방 만들기 · AI 같은 도구의 값이에요.'],
      groups: [
        { title: 'DJ 위브 1년 이용권 — 방 만들기 · 진행', items: [
          { id: 'dj250', icon: '🎧', name: 'DJ 위브 1년 · AI 250회', price: '5,500원', unit: '1년', has: ['방 만들기 · 진행 1년', 'AI(말로 신청 · AI DJ 소개) 250회'], for: '가족방 · 내 전용 DJ를 가끔 쓰실 때' },
          { id: 'dj600', icon: '🎧', name: 'DJ 위브 1년 · AI 600회', price: '9,900원', unit: '1년', has: ['방 만들기 · 진행 1년', 'AI 600회'], for: '모임방을 꾸준히 여실 때' },
          { id: 'dj1000', icon: '🎧', name: 'DJ 위브 1년 · AI 1,000회', price: '13,200원', unit: '1년', has: ['방 만들기 · 진행 1년', 'AI 1,000회'], for: '음악다방을 자주 여실 때' },
          { id: 'dj2000', icon: '🎧', name: 'DJ 위브 1년 · AI 2,000회', price: '22,000원', unit: '1년', best: '많이 쓰는 분께', has: ['방 만들기 · 진행 1년', 'AI 2,000회'], for: '신청곡 방송을 정기적으로 하실 때' }
        ], foot: '남은 기간이 있을 때 또 사면 기간과 AI 횟수가 더해져요. 인기 음악다방 · 신청곡 방송은 청취자의 응원 별이 진행DJ의 이용권 적립금으로 쌓여 이용권 · AI 보충권으로 바꿀 수 있어요(현금 인출은 안 돼요).' },
        { title: 'AI 보충권', items: [
          { id: 'ai300', icon: '🤖', name: 'AI 보충권 300회', price: '3,300원', unit: '300회', has: ['말로 신청 · AI DJ 소개에 쓰는 횟수'], for: '이번 기간에 AI가 모자랄 때' },
          { id: 'ai500', icon: '🤖', name: 'AI 보충권 500회', price: '4,400원', unit: '500회', has: ['AI 500회'], for: '넉넉히 더 쓰실 때' },
          { id: 'ai1000', icon: '🤖', name: 'AI 보충권 1,000회', price: '7,700원', unit: '1,000회', has: ['AI 1,000회'], for: '방송을 많이 하실 때' }
        ], foot: '이용권 기간 안에 씁니다.' },
        { title: '⭐ 응원 별 — 듣는 분이 DJ를 응원', items: [
          { id: 'star10', icon: '⭐', name: '응원 별 10개', price: '1,100원', unit: '10개', has: ['음악다방 · 신청곡 방송 DJ에게 보내는 응원'], for: '좋아하는 DJ를 응원하고 싶을 때' },
          { id: 'star50', icon: '⭐', name: '응원 별 50개', price: '5,500원', unit: '50개', has: ['응원 별 50개'], for: '자주 응원하실 때' },
          { id: 'star100', icon: '⭐', name: '응원 별 100개', price: '11,000원', unit: '100개', has: ['응원 별 100개'], for: '단골 DJ를 꾸준히 응원할 때' },
          { id: 'star500', icon: '⭐', name: '응원 별 500개', price: '55,000원', unit: '500개', has: ['응원 별 500개'], for: '크게 응원하실 때' }
        ], foot: '응원은 선택이에요. 사지 않아도 듣기 · 신청곡 순서 · 채팅에서 아무런 차별이 없어요. 위브 라디오와 같은 별이라 어디서 사도 함께 써요. 보낸 별은 환불되지 않고, 안 쓴 별은 산 날부터 7일 안에 환불을 요청할 수 있어요.' }
      ] },

    // 📻 2027-01-02 위브 라디오 (wafa.kr/radio · myfm.kr) — DJ 위브와 같은 계정. 웹 구매는 wafa.kr/dj/shop.html?radio=1
    { id: 'weveradio', name: '위브 라디오', en: 'Weve Radio', color: '#DB2777', icon: '📻',
      line: '누구나 여는 나만의 라디오 방송국 — 신청곡 · 전화 · 엽서 · 예약 방송',
      guide: 'https://wafa.kr/radio/guide.html', site: 'https://myfm.kr',
      gift: '🎁 방송국 개설 · 이용권 · 내 곡 보관권 · 응원 별을 선물할 수 있어요. 선물 번호 · 링크로 보내거나 받는 분 @아이디로 바로 넣어요.',
      giftUrl: 'https://wafa.kr/dj/gift.html?app=radio&sku=',
      giftSku: { ropen: 'radio_open', r1m: 'radio_1m', r12m: 'radio_12m', tr10: 'radio_tracks_10', tr50: 'radio_tracks_50', tr100: 'radio_tracks_100', rstar10: 'radio_star_10', rstar50: 'radio_star_50', rstar100: 'radio_star_100', rstar500: 'radio_star_500', rai300: 'dj_ai_300' },
      stores: [['Google Play', PLAY + 'weveradio']],
      storeNote: '아이폰(앱스토어)은 심사 중 — 그동안 아이폰에서는 wafa.kr/radio 를 브라우저로 쓰실 수 있어요.',
      buy: { web: 'https://wafa.kr/dj/shop.html?radio=1', steps: ['앱: 「🎙 방송국 이용화면」 → 「💳 이용권」 → 스토어 결제.', '웹: wafa.kr/dj/shop.html?radio=1 에 로그인 → 상품을 고르고 카드 결제(해외는 PayPal).'] },
      use: ['듣는 분은 로그인 없이 방송국을 골라 들어요. 개설권 · 라디오 이용권은 방송국을 여는 분에게만 필요해요.', '방송국을 열려면 「방송국 개설」과 「라디오 이용권」이 함께 필요해요.', '음악은 유튜브 공식 플레이어로 재생해요. 이용권은 방송 도구 · AI의 값이에요.'],
      groups: [
        { title: '방송국 개설 · 라디오 이용권', items: [
          { id: 'ropen', icon: '📡', name: '방송국 개설', price: '50,000원', unit: '방송국 1개', has: ['내 이름의 방송국 하나 · 호출 명칭 · 주소(myfm.kr/…)'], for: '방송국을 처음 여실 때 한 번' },
          { id: 'r1m', icon: '📻', name: '라디오 이용권 1개월', price: '9,900원', unit: '1개월 · 자동 갱신 아님', has: ['스튜디오 · 큐시트 예약 방송 · 생방송 · 전화 연결', 'AI 1,500회'], for: '한 달 먼저 해 보실 때' },
          { id: 'r12m', icon: '📻', name: '라디오 이용권 12개월', price: '99,000원', unit: '12개월 · 자동 갱신 아님', best: '두 달 값 아끼기', has: ['1개월과 같은 기능 · 12개월', 'AI 18,000회'], for: '꾸준히 방송하실 때' }
        ], foot: '남은 기간이 있을 때 또 사면 이어서 늘어나요. PC에서는 Radio Studio 콘솔로 방송 · 사연 · 채팅을 한 화면에서 관리해요.' },
        { title: '🎤 내 곡 보관권 — 직접 만든 곡만', items: [
          { id: 'tr10', icon: '🎤', name: '내 곡 보관 10곡', price: '1,100원', unit: '1개월', has: ['직접 만든 곡 10곡을 방송에'], for: '자작곡을 몇 곡 트실 때' },
          { id: 'tr50', icon: '🎤', name: '내 곡 보관 50곡', price: '5,500원', unit: '1개월', has: ['직접 만든 곡 50곡'], for: '앨범 하나쯤' },
          { id: 'tr100', icon: '🎤', name: '내 곡 보관 100곡', price: '9,900원', unit: '1개월', has: ['직접 만든 곡 100곡'], for: '자작곡 방송을 많이 하실 때' }
        ], foot: '다른 사람의 음원은 올릴 수 없어요.' },
        { title: '⭐ 응원 별 · 🤖 AI 보충권', items: [
          { id: 'rstar10', icon: '⭐', name: '응원 별 10개', price: '1,100원', unit: '10개', has: ['좋아하는 방송국에 보내는 응원'], for: '처음 응원해 보실 때' },
          { id: 'rstar50', icon: '⭐', name: '응원 별 50개', price: '5,500원', unit: '50개', has: ['응원 별 50개'], for: '자주 응원하실 때' },
          { id: 'rstar100', icon: '⭐', name: '응원 별 100개', price: '11,000원', unit: '100개', has: ['응원 별 100개'], for: '단골 방송국을 꾸준히' },
          { id: 'rstar500', icon: '⭐', name: '응원 별 500개', price: '55,000원', unit: '500개', has: ['응원 별 500개'], for: '크게 응원하실 때' },
          { id: 'rai300', icon: '🤖', name: 'AI 보충권 300회', price: '3,300원', unit: '300회', has: ['AI 엽서 읽기 · AI DJ 멘트 등에 쓰는 횟수'], for: 'AI가 모자랄 때' }
        ], foot: '응원은 선택이며 차별은 없어요. 별 1개당 55원이 진행자에게 정산돼요(다음 달 20일). 보낸 별은 환불되지 않고, 안 쓴 별은 산 날부터 7일 안에 환불을 요청할 수 있어요.' }
      ] },

    { id: 'burum', name: '부름', en: 'Burum', color: '#E8590C', icon: '🔔',
      line: '전화번호 없이 별칭으로 대화 · 전화 — 관계마다 다른 이름',
      guide: 'https://burum.kr/burum_guide.html', site: 'https://burum.kr',
      gift: '🎁 선물하기로 사서 받는 분 @아이디로 바로 붙이거나, 선물 번호 · 링크를 카카오톡 · 문자로 보내세요. 받기 어려워하시는 분은 「🛠 받는 분이 휴대폰을 잘 못 다루세요」에 체크하면 위브가 대신 붙여 드려요. (선물 사기는 웹에서)',
      giftUrl: 'https://burum.kr/burum_gift.html?site=burum&way=gift&sku=',
      giftSku: { pass: 'burum_pass_12m', nureum: 'nureum_1m', ai30: 'interp_30', ai60: 'interp_60' },
      stores: [['Google Play', PLAY + 'alias'], ['App Store', IOS + '6819847165']],
      buy: { web: 'https://burum.kr/alias_buy.html', steps: ['부름에 로그인합니다(앱 또는 burum.kr).', '👤 나 → 이용권 · 저장 공간을 엽니다.', '「하고 싶은 일을 고르세요」에서 상품을 고르고 결제합니다. 웹에서는 카드 · PayPal, 앱에서는 스토어 결제.'] },
      use: ['결제하면 바로 내 계정에 붙습니다. 자동 결제는 없습니다.', '남은 기간 · 양은 👤 나에서 봅니다.'],
      groups: [
        { title: '💬 대화 · 전화 이용권 — 부름의 기본', live: 'burum_plans', items: [
          { id: 'pass', icon: '💬', name: '대화 · 전화 이용권', price: '3 · 6 · 12개월', unit: '자동 결제 없음', has: ['보내기 · 전화 · 영상 걸기', '새 사람과 연결 · 단체방 · 동시통보', '임시연락처 · 사진 · 영상 3GB'], for: '번호를 알리지 않고 사람들과 이어지고 싶을 때', note: '무료 체험 중 처음 사면 1개월을 더 드려요(한 번).' }
        ] },
        { title: '더하기', items: [
          { id: 'nureum', icon: '🔴', name: '누름 · 한 사람과 바로', price: '1,700원', unit: '라인 1개 · 1개월', has: ['바탕화면 아이콘 하나로 정해 둔 한 사람에게 바로 전화', '12개월권 16,500원', '상대방은 무료'], for: '부모님 · 아이처럼 눌러서 바로 통해야 하는 한 사람', web: 'https://burum.kr/nureum.html' },
          { id: 'number', icon: '🔢', name: '외우기 쉬운 부름번호', price: '3,300원~', unit: '한 번 결제', has: ['번호 바꾸기 3,300원', '좋은 번호 실버 11,000 · 골드 55,000 · 프리미엄 110,000원'], for: '알려 주기 쉬운 번호가 필요할 때', web: 'https://burum.kr/alias_number.html#shop' },
          { id: 'storage', icon: '🗂️', name: '저장 공간 +1GB', price: '2,000원', unit: '3개월', has: ['사진 · 영상 보관 1GB 더'], for: '보관 공간이 가득 찼을 때', web: 'https://burum.kr/alias_storage.html' }
        ].concat(clone(AI_TIME).map(function (p) { p.web = 'https://burum.kr/interp_buy.html'; return p; })) }
      ] },

    { id: 'nureum', name: '누름', en: 'Nureum', color: '#DC2626', icon: '🔴',
      line: '바탕화면 아이콘 하나로 정해 둔 한 사람에게 바로 — 부모님 · 아이 핫라인',
      guide: 'https://burum.kr/nureum_guide.html', site: 'https://burum.kr/nureum.html',
      gift: '🎁 선물하기로 사서 받는 분 @아이디로 바로 붙이거나, 선물 번호 · 링크를 카카오톡 · 문자로 보내세요. 받기 어려워하시는 분은 「🛠 받는 분이 휴대폰을 잘 못 다루세요」에 체크하면 위브가 대신 붙여 드려요. (선물 사기는 웹에서)',
      giftUrl: 'https://burum.kr/burum_gift.html?site=burum&way=gift&sku=',
      giftSku: { m1: 'nureum_1m', m12: 'nureum_12m' },
      stores: [['Google Play', PLAY + 'alias'], ['App Store', IOS + '6819847165']],
      buy: { web: 'https://burum.kr/nureum_plan.html', steps: ['부름 앱(또는 burum.kr)에서 🔴 누름 라인을 만들고 상대와 짝을 맺습니다.', '라인 화면 → 전체 메뉴 → 📊 이용 현황 · 연장을 엽니다.', '1개월권 · 12개월권을 고르고 결제합니다. 라인을 만든 분만 내고 상대방은 무료.'] },
      use: ['바탕화면의 누름 아이콘을 누르면 그 사람에게 바로 겁니다.', '🖨 QR 카드를 인쇄해 냉장고 · 지갑에 두면, 카드를 찍어 바로 그 사람 화면을 엽니다.', '남은 기간과 이번 달 용량은 📊 이용 현황 · 연장에서 봅니다.'],
      groups: [ { title: '누름 라인 이용권 — 라인 1개 기준', items: [
        { id: 'm1', icon: '🔴', name: '누름 1개월권', price: '1,700원', unit: '라인 1개 · 1개월', has: ['정해 둔 한 사람에게 아이콘 하나로 바로 전화', '한 달 음성 200분 · 영상 70분 · 보관 1GB', '상대방은 무료'], for: '부모님 · 아이처럼 눌러서 바로 통해야 하는 한 사람' },
        { id: 'm12', icon: '🔴', name: '누름 12개월권', price: '16,500원', unit: '라인 1개 · 12개월', best: '2달 덤', has: ['1개월권과 같은 양 · 12개월'], for: '오래 쓰실 때' },
        { id: 'addon', icon: '➕', name: '추가 구입', price: '1,100원', unit: '각 · 이번 달만', has: ['음성 +300분 · 영상 +100분 · 보관 +1GB 중 하나'], for: '이번 달 용량이 모자랄 때. 다음 달 것을 당겨 쓸 수도 있어요' }
      ], foot: '음성 · 영상 용량을 다 써도 문자 · 사진은 그대로 됩니다. 자동 결제 없음.' } ] },

    { id: 'garim', name: '가림콜', en: 'Aliascall', color: '#0F766E', icon: '🛡️',
      line: '내 번호 가리고 안전한 연결 — 차량 · 물건 QR · 보안통신 · 업무용',
      guide: 'https://aliascall.com/aliascall_guide.html', site: 'https://aliascall.com',
      gift: '🎁 선물하기로 사면 선물 번호와 링크가 나와요. 카카오톡 · 문자로 보내면 받는 분이 열어 로그인하고 「내 계정에 붙이기」를 누르면 끝. 받기 어려워하시는 분께는 받는 분 닉네임으로 대신 붙여 드리고, 그것도 모르시면 위브에 맡기시면 고객센터가 붙여 드려요. (선물 사기는 웹에서)',
      giftUrl: 'https://aliascall.com/aliascall_gift.html?sku=',
      giftSku: { emergency: 'ac_plan_emergency_12m', basic: 'ac_plan_basic_3m', premium: 'ac_plan_premium_3m' },
      stores: [['Google Play', PLAY + 'aliascall'], ['App Store', IOS + '6819847249']],
      buy: { web: 'https://aliascall.com/aliascall_plans.html', steps: ['가림콜에 로그인합니다(앱 또는 aliascall.com).', '이용권 화면의 「무엇을 하고 싶으세요?」에서 목적을 고릅니다.', '기간을 고르고 결제합니다. 웹에서는 카드 · PayPal, 앱에서는 스토어 결제.'] },
      use: ['결제하면 바로 내 계정에 붙습니다.', 'QR 스티커는 사용설명서의 「QR 스티커」 장을 보고 인쇄해 붙입니다.'],
      groups: [
        { title: '목적별 이용권', items: [
          { id: 'emergency', icon: '🚗', name: '긴급 이용권', price: '2,200원', unit: '1년', has: ['번호판으로 찾아 전화 + 문자 연락', '물건 · 소지품 QR 연락', '1회용 임시연락처'], for: '주차 · 물품 · 각종 등록 시. 내 번호를 붙여 두지 않고 연락받을 때', web: 'https://aliascall.com/aliascall_plans.html?plan=emergency' },
          { id: 'basic', icon: '💚', name: '일반 이용권 (2인 회선)', price: '9,900원~', unit: '3개월(+1개월 덤)부터', has: ['정해진 한 사람과 번호 없이 대화 · 통화', '3개월마다 5GB', '긴급 이용권 기능 모두 포함', '6개월 17,000원 · 12개월 29,000원(+1개월)'], for: '둘이서만 쓰는 보안통신', web: 'https://aliascall.com/aliascall_plans.html?plan=basic' },
          { id: 'premium', icon: '💚', name: '프리미엄 이용권 (4인 회선)', price: '16,000원~', unit: '3개월(+1개월 덤)부터', has: ['네 명이 함께 쓰는 보안통신', '3개월마다 20GB', '6개월 28,000원 · 12개월 48,000원(+1개월)'], for: '가족 · 친한 친구 · 작은 팀', web: 'https://aliascall.com/aliascall_plans.html?plan=premium' }
        ] },
        { title: '💼 업무용 프로 — 손님 문의를 번호 없이', items: [
          { id: 'pro_starter', icon: '💼', name: '프로 스타터', price: '9,900원', unit: '한 달', has: ['손님마다 방 따로 50개', '매달 50GB', '6개월 53,500원 · 12개월 98,600원'], for: '가게 · 사무소 · 상담 창구', web: 'https://aliascall.com/aliascall_plans.html?plan=pro_starter' },
          { id: 'pro_business', icon: '💼', name: '프로 비즈니스', price: '19,900원', unit: '한 달', has: ['방 100개', '매달 150GB'], for: '손님이 많은 곳', web: 'https://aliascall.com/aliascall_plans.html?plan=pro_business' },
          { id: 'pro_enterprise', icon: '🏢', name: '프로 엔터프라이즈', price: '39,900원', unit: '한 달', has: ['방 150개', '매달 400GB'], for: '여러 명이 함께 응대하는 곳', web: 'https://aliascall.com/aliascall_plans.html?plan=pro_enterprise' },
          { id: 'listing', icon: '📋', name: '공개 업체 목록 게재', price: '5,500원', unit: '1개월', has: ['업무용 프로가 공개 업체 목록에 올라 손님이 번호 없이 문의', '6개월 29,700원 · 12개월 54,800원'], for: '새 손님을 찾고 싶은 업체', note: '사업자등록증 · 해당 자격증을 올리고 확인을 통과한 뒤 게시됩니다.', web: 'https://aliascall.com/aliascall_plans.html?plan=listing' }
        ] },
        { title: '더하기', items: [
          { id: 'usage', icon: '📶', name: '추가 사용량 1GB', price: '2,000원', unit: '3개월', has: ['쓰고 있는 회선에 1GB 더'], for: '회선 사용량을 다 써서 새 통화가 멈췄을 때', web: 'https://aliascall.com/aliascall_plans.html?plan=usage' },
          { id: 'number', icon: '🔢', name: '기억하기 쉬운 회선번호', price: '11,000원~', unit: '실버 · 골드 · 프리미엄', has: ['실버 11,000 · 골드 55,000 · 프리미엄 110,000원', '1년 더 잡아 두기 1,100원'], for: '쓰고 있는 회선에 좋은 번호를 붙일 때', web: 'https://aliascall.com/aliascall_numbers.html' }
        ].concat(clone(AI_TIME).map(function (p) { p.web = 'https://aliascall.com/interp_buy.html'; p.has = p.has.concat(['위브 QR에 AI 비서가 먼저 응대']); return p; })) }
      ] },

    { id: 'dangol', name: '단골창구', en: 'Dangol', color: '#B45309', icon: '🏪',
      line: '우리 가게 문의 창구 — 손님이 번호 없이 묻고 통화',
      guide: 'https://dangol.org/dangol_guide.html', site: 'https://dangol.org',
      gift: '🎁 선물하기로 사면 선물 번호와 링크가 나와요. 카카오톡 · 문자로 보내면 받는 분이 열어 로그인하고 「내 계정에 붙이기」를 누르면 끝. 받기 어려워하시는 분께는 받는 분 닉네임으로 대신 붙여 드리고, 그것도 모르시면 위브에 맡기시면 고객센터가 붙여 드려요. (선물 사기는 웹에서)',
      giftUrl: 'https://aliascall.com/aliascall_gift.html?sku=',
      giftSku: { basic: 'dangol_1y', plus: 'dangol_plus_1y', premium: 'dangol_premium_1y' },
      stores: [['Google Play', PLAY + 'dangol']],
      buy: { web: 'https://dangol.org/dangol_owner.html', steps: ['dangol.org 또는 앱에서 사장님으로 로그인합니다.', '창구를 열고 「요금제」에서 기본형 · 실용형 · 프리미엄형을 고릅니다.', '결제하면 창구가 열리고 「사장님」 표시가 붙습니다.'] },
      use: ['창구 QR을 가게에 붙이면 손님이 번호 없이 문의합니다.', '처음 7일은 써 보고 결정하세요.'],
      groups: [
        { title: '창구 요금제 — 1년', items: [
          { id: 'basic', icon: '🏪', name: '기본형', price: '9,900원', unit: '1년', has: ['글 문의 · 답장 · 공지 · 자동 안내', '사진 · 짧은 동영상', '한 달 음성 60분 · 영상 10분 · 보관 1GB'], for: '작은 가게 문의 창구 하나' },
          { id: 'plus', icon: '🏬', name: '실용형', price: '19,800원', unit: '1년', has: ['기본형 + 한 달 음성 600분 · 영상 50분 · 보관 3GB'], for: '전화 문의가 많은 가게' },
          { id: 'premium', icon: '🏢', name: '프리미엄형', price: '33,000원', unit: '1년', has: ['기본형 + 한 달 음성 600분 · 영상 100분 · 보관 6GB'], for: '영상 상담 · 사진이 많은 가게' }
        ] },
        { title: '보충', items: [
          { id: 'voice', icon: '📞', name: '음성 통화 +300분', price: '3,300원', unit: '이번 달 말까지', has: ['창구 음성 통화 300분 더'], for: '이번 달 통화가 많을 때' },
          { id: 'video', icon: '🎥', name: '영상 통화 +100분', price: '3,300원', unit: '이번 달 말까지', has: ['창구 영상 통화 100분 더'], for: '영상 상담이 많을 때' },
          { id: 'store', icon: '💾', name: '사진 · 동영상 보관 +1GB', price: '1,100원', unit: '요금제 끝날 때까지', has: ['보관 공간 1GB 더'], for: '공간이 가득 찼을 때' }
        ] }
      ] },

    { id: 'dangolbang', name: '단골방', en: 'Dangolbang', color: '#C2410C', icon: '🏘️',
      line: '동네 가게를 가운데 두고 사장님과 단골이 모이는 방 — 특가 · 주문 · 번호 없는 통화',
      guide: 'https://dangolbang.kr/guide.html', site: 'https://dangolbang.kr',
      stores: [['Google Play', PLAY + 'dangolbang'], ['App Store', IOS + '6845369034']],
      buy: { web: 'https://dangolbang.kr', steps: ['단골방 앱이나 dangolbang.kr 에서 가게 방을 찾거나 새로 엽니다.', '방 안에서 ⋯ 메뉴 → 「이용권」(보충권은 「보충권 · 모자랄 때 더하기」)을 누릅니다.', '기본형 · 실용형 · 프리미엄형을 고르고 결제합니다(앱은 스토어 결제, 인터넷에서는 카드 결제).'] },
      use: ['결제하면 방이 열리고 이름 옆에 「사장님」 표시가 붙어요.', '손님이 먼저 연 방은 2주 무료로 써 볼 수 있어요.'],
      gift: '🎁 방 이용권(기본 · 실용 · 프리미엄)은 선물할 수 있어요. dangolbang.kr 「선물」에서 사서 선물 번호 · 링크를 보내면, 받는 분이 열어 넣을 가게 방을 고르면 끝. 받는 분이 어려워하시면 산 분이 그 방 주소로 대신 넣거나 위브에 맡길 수 있어요. 보충권은 방 참여자 누구나 사서 그 방에 붙여 줄 수 있어요. (선물 사기는 웹에서)',
      groups: [
        { title: '방 이용권 — 1년', items: [
          { id: 'basic', icon: '🏘️', name: '기본형', price: '9,900원', unit: '방 1개 · 1년', has: ['사진 · 동영상 보관 1GB', '음성 통화 연 600분 · 영상 통화 연 60분'], for: '동네 가게 단골 모임을 처음 열 때' , giftUrl: 'https://dangolbang.kr/gift.html?sku=dangolbang_room_1y' },
          { id: 'plus', icon: '🏬', name: '실용형', price: '19,800원', unit: '방 1개 · 1년', has: ['보관 3GB', '음성 통화 연 3,600분 · 영상 통화 연 300분'], for: '주문 · 통화가 잦은 가게' , giftUrl: 'https://dangolbang.kr/gift.html?sku=dangolbang_plus_1y' },
          { id: 'premium', icon: '🏢', name: '프리미엄형', price: '33,000원', unit: '방 1개 · 1년', has: ['보관 6GB', '음성 통화 연 7,200분 · 영상 통화 연 600분'], for: '단골이 많고 영상 상담도 하는 가게' , giftUrl: 'https://dangolbang.kr/gift.html?sku=dangolbang_premium_1y' }
        ] },
        { title: '보충권 — 모자랄 때 더하기', items: [
          { id: 'voice', icon: '📞', name: '통화 +300분', price: '3,300원', has: ['그 방 이용권이 끝날 때까지'], for: '통화가 많을 때' },
          { id: 'video', icon: '🎥', name: '영상 통화 +100분', price: '3,300원', has: ['그 방 이용권이 끝날 때까지'], for: '영상 상담이 많을 때' },
          { id: 'store', icon: '💾', name: '사진 · 동영상 보관 +1GB', price: '1,100원', has: ['그 방 이용권이 끝날 때까지'], for: '공간이 가득 찼을 때' }
        ] }
      ] },

    { id: 'dantok', name: '단톡방 · 야자타임 · BOSS', en: 'DanTokBang', color: '#7C3AED', icon: '💬',
      line: '번호 없는 모임방 — 최대 300명이 대화 · 통화',
      guide: 'https://dantok.kr/help.html', site: 'https://dantok.kr',
      stores: [['단톡방 Google Play', PLAY + 'dantok'], ['단톡방 App Store', IOS + '6835738691'], ['야자타임 Google Play', PLAY + 'yajatime'], ['야자타임 App Store', IOS + '6843041684'], ['BOSS Google Play', PLAY + 'bossrepublic'], ['BOSS App Store', IOS + '6843042565']],
      buy: { web: 'https://dantok.kr/buy.html', steps: ['단톡방에 들어갑니다(앱 또는 dantok.kr).', '첫 화면의 「🎫 이용권 사기 · 방 만들기 전에 미리 사기」를 누릅니다.', '내 방마다 [1년 연장] · [+10GB] 등을 고르거나, 🆕 방 만들기 전에 미리 삽니다.'] },
      use: ['방 상품은 고른 방에 바로 붙습니다.', '미리 산 이용권은 다음에 만드는 방에 저절로 붙고, 1년은 방을 만든 날부터 셉니다.'],
      gift: '🎁 선물하기로 사면 선물 번호와 링크가 나와요. 카카오톡 · 문자로 보내면 받는 분이 열어서 「내 단톡방에 붙이기」를 누르면 끝. 받기 어려워하시는 분께는 받는 분 방의 초대 코드나 아이디로 대신 붙여 드리고, 그것도 모르시면 위브에 맡기시면 고객센터가 붙여 드려요. (선물 사기는 웹에서)',
      giftUrl: 'https://dantok.kr/gift.html?sku=',
      giftSku: { room1y: 'dantok_room_1y', room10g: 'dantok_room_10g', roomvoice: 'dantok_voice_300', roomvideo: 'dantok_video_100', gal5: 'dantok_gal_5g', gal15: 'dantok_gal_15g' },
      groups: [ { title: '방 · 갤러리 이용권', items: clone(ROOM), foot: '처음 만드는 방 하나는 7일 무료(한 사람당 한 번). 참여만 하는 사람은 늘 무료. 자동 결제 없음.' } ] },

    { id: 'baroka', name: '바로카', en: 'Baroka', color: '#2563EB', icon: '🚙',
      line: '차 번호로 차주에게 바로 연락 — 차주 번호는 보이지 않아요',
      guide: 'https://baroka.kr/baroka_guide.html', site: 'https://baroka.kr',
      gift: '🎁 선물하기로 사면 선물 번호와 링크가 나와요. 카카오톡 · 문자로 보내면 받는 분이 열어 로그인하고 「내 계정에 붙이기」를 누르면 끝. 받기 어려워하시는 분께는 받는 분 닉네임으로 대신 붙여 드리고, 그것도 모르시면 위브에 맡기시면 고객센터가 붙여 드려요. (선물 사기는 웹에서)',
      giftUrl: 'https://aliascall.com/aliascall_gift.html?sku=',
      giftSku: { car: 'baroka_reg', gal20: 'baroka_g20', gal60: 'baroka_g60' },
      stores: [['Google Play', PLAY + 'baroka'], ['App Store', IOS + '6830146038']],
      buy: { web: 'https://baroka.kr/my.html', steps: ['바로카 앱 또는 baroka.kr에서 🚗 내 차 → [처음이에요]로 가입합니다.', '[＋ 차 등록하기 · 2,500원]을 누르고 확인란에 체크합니다.', '결제하면 등록이 끝나고 QR 안내판을 인쇄할 수 있어요.'] },
      use: ['QR 안내판을 차 앞 유리에 둡니다.', '연락하는 분은 가입도 요금도 없이 차 번호로 연락합니다.'],
      groups: [ { title: '차주 상품 — 한 번 내면 끝', items: [
        { id: 'car', icon: '🚙', name: '차 등록', price: '2,500원', unit: '차 1대 · 기한 없음', has: ['월 요금 없음', '차를 바꿀 때까지'], for: '주차할 때 내 번호를 붙여 두기 싫을 때' },
        { id: 'plate', icon: '🔁', name: '번호 변경', price: '2,500원', unit: '번호판을 바꿨을 때', has: ['QR 안내판은 그대로'], for: '번호판이 바뀌었을 때. 차를 팔면 지우기는 무료' },
        { id: 'gal20', icon: '🖼️', name: '갤러리 20칸', price: '1,100원', unit: '기한 없음', has: ['등록하면 4칸 무료 → 20칸으로'], for: '차 사진 · 서류를 모아 둘 때' },
        { id: 'gal60', icon: '🗃️', name: '갤러리 60칸', price: '2,200원', unit: '기한 없음', has: ['60칸까지'], for: '사진이 많을 때' }
      ] } ] },

    { id: 'baronu', name: '바로너', en: 'Baronu', color: '#DB2777', icon: '❤️',
      line: '한 사람과 바로 통하는 핫라인 · 안심 긴급',
      guide: 'https://baronu.kr/baronu_guide.html', site: 'https://baronu.kr',
      gift: '🎁 선물하기로 사서 받는 분 @아이디로 바로 붙이거나, 선물 번호 · 링크를 카카오톡 · 문자로 보내세요. 받기 어려워하시는 분은 「🛠 받는 분이 휴대폰을 잘 못 다루세요」에 체크하면 위브가 대신 붙여 드려요. (선물 사기는 웹에서)',
      giftUrl: 'https://burum.kr/burum_gift.html?site=baronu&way=gift&sku=',
      giftSku: { line1: 'nureum_1m', line12: 'nureum_12m', sos: 'sos_1m' },
      stores: [['Google Play', PLAY + 'baronu'], ['App Store', IOS + '6830149213']],
      buy: { web: 'https://baronu.kr/nureum_plan.html', steps: ['바로너에 로그인합니다(앱 또는 baronu.kr).', '핫라인을 만든 뒤 이용권 화면에서 1개월권 · 12개월권을 고릅니다.', '결제하면 바로 연결됩니다. 상대방은 무료.'] },
      use: ['다이얼 1~5번이 내 핫라인입니다. 돌리면 그 사람에게 바로 겁니다.', '안심 긴급은 보호자 2~3명을 먼저 연결해 둡니다.'],
      groups: [ { title: '핫라인 · 안심 긴급', items: [
        { id: 'line1', icon: '❤️', name: '핫라인 1개월권', price: '1,700원', unit: '핫라인 1개 · 1개월', has: ['한 달 음성 200분 · 영상 70분 · 보관 1GB', '만든 사람만 내고 상대는 무료'], for: '부모님 · 아이 · 연인처럼 바로 통해야 하는 한 사람' },
        { id: 'line12', icon: '❤️', name: '핫라인 12개월권', price: '16,500원', unit: '12개월 (2달 덤)', has: ['1개월권과 같은 양 · 12개월'], for: '오래 쓰실 때' },
        { id: 'addon', icon: '➕', name: '추가 구입', price: '1,100원', unit: '각 · 이번 달만', has: ['음성 +300분 · 영상 +100분 · 보관 +1GB 중 하나'], for: '이번 달 양이 모자랄 때' },
        { id: 'sos', icon: '🆘', name: '안심 긴급', price: '1,100원', unit: '1개월 · 12개월 9,900원', has: ['버튼 하나로 보호자 휴대폰을 울리고 위치 알리기', '보호자는 무료'], for: '혼자 계신 부모님 · 늦게 다니는 가족', note: '구조 서비스가 아닙니다. 위급하면 112 · 119에 먼저 연락하세요.', web: 'https://baronu.kr/sos.html' }
      ] } ] },

    { id: 'kfortune', name: '한국전통운세', en: 'KoreanFortune', color: '#9F1239', icon: '☯️',
      line: '사주 · 토정비결 · 궁합 · 이사 방향 — 13개 언어',
      guide: 'https://koreanfortune.kr/intro/', site: 'https://koreanfortune.kr',
      gift: '🎁 1년 이용권 · 평생 사주 · 토정비결 · AI 역술가 상담을 선물할 수 있어요. koreanfortune.kr 「선물」에서 사서 선물 번호 · 링크를 보내면, 받는 분이 열어 이메일을 적고(사주 · 토정비결 · 상담은 누구의 것인지 생년월일도) 받으면 끝. 앱에서는 「구매 복원」에 그 이메일 + 선물 번호. 받는 분이 어려워하시면 산 분이 대신 열어 둘 수 있어요.',
      stores: [['Google Play', PLAY + 'kfortune']],
      buy: { web: 'https://koreanfortune.kr', steps: ['koreanfortune.kr 또는 앱에서 볼 사람의 생일을 넣습니다.', '보고 싶은 풀이의 「열기」를 누릅니다.', '결제하면 바로 열립니다. 해외는 PayPal(달러), 앱은 스토어 결제.'] },
      use: ['열린 풀이는 출력 · PDF로 간직하고 카카오톡 등으로 공유할 수 있어요.', '오늘 · 이번 주 운세 요약과 지난해 토정비결은 무료입니다.'],
      groups: [
        { title: '운세', items: [
          { id: 'sub', icon: '📜', name: '1년 이용권', price: '19,900원', unit: '본인 포함 4명 · 1년', has: ['모든 풀이를 1년 동안', '올해 토정비결 포함', '자동 연장 없음'], for: '가족 운세를 한 번에 보실 때' , giftUrl: 'https://koreanfortune.kr/gift.html' },
          { id: 'saju', icon: '🀄', name: '평생 사주', price: '9,900원', unit: '한 사람 · 평생', has: ['평생 사주 전체 풀이', '10년 대운'], for: '내 사주를 제대로 한 번 보고 싶을 때' , giftUrl: 'https://koreanfortune.kr/gift.html?sku=saju' },
          { id: 'toj', icon: '📖', name: '토정비결', price: '4,900원', unit: '한 사람 · 한 해', has: ['총평과 열두 달 전체'], for: '새해 한 해 흐름이 궁금할 때' , giftUrl: 'https://koreanfortune.kr/gift.html?sku=toj' },
          { id: 'move', icon: '🧭', name: '이사 방향 · 좋은 날', price: '3,000원', unit: '한 사람 · 한 해', has: ['올해 8방향과 이유', '손 없는 날 가운데 나에게 좋은 날'], for: '이사 · 개업 날을 정할 때' },
          { id: 'jdg', icon: '⚖️', name: '종합판단운세 기본형', price: '5,000원', unit: '한 사안 · 한 날짜', has: ['○ △ ✕ 답부터 분명하게', '이유와 가장 좋은 때'], for: '“이 집을 팔까요?”처럼 결정이 필요할 때' },
          { id: 'jdgx', icon: '⚖️', name: '종합판단운세 상세형', price: '7,000원', unit: '한 사안 · 한 날짜', has: ['기본형보다 자세하게'], for: '중요한 결정일 때' }
        ], foot: '모든 풀이는 생활의 지침이며 의학 · 법률 · 투자 판단을 대신하지 않습니다.' },
        { title: '🧙 AI 역술가 상담', items: clone(CONSULT).map(function (p) { p.giftUrl = 'https://koreanfortune.kr/gift.html?sku=' + p.id; return p; }) }
      ] },

    { id: 'askdosa', name: '도사님께 물어봐', en: 'Ask Dosa', color: '#4D7C0F', icon: '🧙',
      line: 'AI 역술가 10명에게 사주를 묻는 점집',
      guide: 'https://askdosa.com', site: 'https://askdosa.com',
      stores: [['Google Play', PLAY + 'askdosa']],
      buy: { web: 'https://askdosa.com', steps: ['askdosa.com 또는 앱에서 번호표를 받고 접수지(생일 · 묻고 싶은 것)를 씁니다.', '역술가와 상담 방식(글 · 목소리), 중급 · 상급을 고릅니다.', '결제하면 역술가가 사주를 미리 읽고 기다립니다.'] },
      use: ['한 번 상담에 질문 20번 · 최대 30분까지.', '모든 상담은 생활의 지침이며 의학 · 법률 · 투자 판단을 대신하지 않습니다.'],
      gift: '🎁 상담권은 선물할 수 있어요. askdosa.com 「선물」에서 사서 선물 번호 · 링크를 보내면, 받는 분이 열어 누구의 상담인지(생년월일)와 역술가를 고르고 이메일만 적으면 끝.',
      groups: [ { title: '상담권', items: clone(CONSULT).map(function (p) { p.giftUrl = 'https://askdosa.com/gift.html?sku=' + p.id; return p; }) } ] },

    { id: 'cheotsojeol', name: '첫소절', en: 'Cheotsojeol', color: '#0369A1', icon: '🎵',
      line: '작가들의 새 노래를 듣고 찾는 곳 — 청취 수익의 78%는 작가에게',
      guide: 'https://cheotsojeol.com', site: 'https://cheotsojeol.com',
      gift: '🎁 청취권은 선물할 수 있어요. cheotsojeol.com 「청취권 선물」에서 사서 선물 번호 · 링크를 보내면, 받는 분이 로그인해 「선물 받기」를 누르면 끝.',
      stores: [],
      buy: { web: 'https://cheotsojeol.com/cs_pass.html', steps: ['cheotsojeol.com에 로그인합니다.', '청취권 화면에서 7일 · 15일 · 30일 중 고릅니다.', '확인란을 읽고 결제합니다.'] },
      use: ['기간 동안 모든 곡 전체 듣기 · 가사 보기.', '7일 안에 한 곡도 재생하지 않으면 전액 환불됩니다.'],
      groups: [ { title: '청취권', items: [
        { id: 'p7', icon: '🎧', name: '전체 자유청취 7일', price: '1,100원', unit: '7일', has: ['모든 곡 전체 듣기 · 가사 보기'], for: '짧게 곡을 찾을 때' , giftUrl: 'https://cheotsojeol.com/cs_gift.html' },
        { id: 'p15', icon: '🎧', name: '전체 자유청취 15일', price: '2,200원', unit: '15일', has: ['모든 곡 전체 듣기 · 가사 보기', '관심곡 모아 두기'], for: '2주 동안 여유 있게' , giftUrl: 'https://cheotsojeol.com/cs_gift.html' },
        { id: 'p30', icon: '🎧', name: '전체 자유청취 30일', price: '3,300원', unit: '30일', best: '추천', has: ['하루 110원꼴', '관심곡 모아 두기 · 협상 요청 무제한'], for: '곡을 꾸준히 찾는 분' , giftUrl: 'https://cheotsojeol.com/cs_gift.html' },
        { id: 'dl', icon: '⬇️', name: '검토용 다운로드', price: '550원', unit: '곡 1개', has: ['듣고 검토하는 개인적 이용만'], for: '곡을 받아 두고 검토할 때' }
      ] } ] }
  ];
  return { APPS: APPS };
})();
