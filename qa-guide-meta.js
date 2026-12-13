/**
 * ご利用ガイドの表示用メタデータ（グループ・補足・要点・UI文言）
 * 項目を追加するときは QA_MASTER.sections に追加し、ここの groups.items に id を足してください。
 * groups に入っていない項目は自動的に最後のグループ「その他」に表示されます。
 */
var QA_GUIDE_META = {
  groups: [
    { id: 'appUse', icon: 'phone', items: ['app', 'crowd', 'onlineLesson'],
      label: { ja: 'アプリの使い方', en: 'Using the App', 'zh-CN': 'APP 使用方法', 'zh-TW': 'APP 使用方法', ko: '앱 사용 방법' } },
    { id: 'contract', icon: 'card', items: ['card', 'option', 'unpaid'],
      label: { ja: '契約・お支払いの手続き', en: 'Contract & Payments', 'zh-CN': '合约・付款手续', 'zh-TW': '合約・付款手續', ko: '계약・결제 절차' } },
    { id: 'join', icon: 'gift', items: ['corporate', 'rejoin', 'campaign'],
      label: { ja: '入会・特典', en: 'Joining & Perks', 'zh-CN': '入会・优惠', 'zh-TW': '入會・優惠', ko: '입회・특전' } },
    { id: 'service', icon: 'store', items: ['pt', 'dokodemoJoy'],
      label: { ja: '店舗サービス・他店舗の利用', en: 'Store Services & Other Stores', 'zh-CN': '门店服务・其他门店利用', 'zh-TW': '門市服務・其他門市利用', ko: '매장 서비스・타 매장 이용' } }
  ],
  otherGroupLabel: { ja: 'その他', en: 'Other', 'zh-CN': '其他', 'zh-TW': '其他', ko: '기타' },

  sections: {
    app: { icon: 'phone',
      summary: { ja: '初回登録・会員連携の手順', en: 'First-time setup & member link', 'zh-CN': '首次注册・会员关联步骤', 'zh-TW': '首次註冊・會員連結步驟', ko: '첫 등록・회원 연동 절차' },
      points: {
        ja: ['「APPログイン設定」で、アプリ入会時と同じお名前・生年月日・電話番号を入力します。', '水色の「アプリアクティベート」をタップすると登録完了です。', '登録後は、位置情報・カメラの使用を許可してください。'],
        en: ['In "App Login Setup", enter the same name, date of birth and phone number you used when joining via the app.', 'Tap the light-blue "App Activate" button to complete registration.', 'After registering, please allow location and camera access.'],
        'zh-CN': ['在「APP 登录设置」中，输入与 APP 入会时相同的姓名、出生日期和电话号码。', '点击浅蓝色的「应用激活」即可完成注册。', '注册后请允许使用位置信息和相机。'],
        'zh-TW': ['在「APP 登入設定」中，輸入與 APP 入會時相同的姓名、出生日期和電話號碼。', '點選淺藍色的「應用程式啟用」即可完成註冊。', '註冊後請允許使用位置資訊和相機。'],
        ko: ['「APP 로그인 설정」에서 앱 입회 시와 같은 이름・생년월일・전화번호를 입력합니다.', '하늘색 「앱 활성화」를 탭하면 등록이 완료됩니다.', '등록 후에는 위치 정보・카메라 사용을 허용해 주세요.']
      } },
    crowd: { icon: 'people',
      summary: { ja: '経堂店の来館人数をチェック', en: 'Check visitor numbers at Kyodo', 'zh-CN': '查看经堂店到店人数', 'zh-TW': '查看經堂店到店人數', ko: '교도점 방문 인원 확인' },
      points: {
        ja: ['「お気に入り店舗」に経堂店を追加すると、来館人数で混雑状況を確認できます。', '店舗は「東京23区」の「経堂」から追加します。'],
        en: ['Add Kyodo to "Favorite Stores" to check crowd levels by visitor count.', 'Find the store under "Tokyo 23 wards" → "Kyodo".'],
        'zh-CN': ['将经堂店添加到「收藏门店」，即可通过到店人数查看拥挤状况。', '在「东京23区」中找到「经堂」进行添加。'],
        'zh-TW': ['將經堂店加入「收藏門市」，即可透過到店人數查看擁擠狀況。', '在「東京23區」中找到「經堂」進行新增。'],
        ko: ['「즐겨찾기 매장」에 교도점을 추가하면 방문 인원으로 혼잡도를 확인할 수 있습니다.', '매장은 「도쿄 23구」의 「교도」에서 추가합니다.']
      } },
    onlineLesson: { icon: 'play',
      summary: { ja: '登録方法と動画の見方', en: 'Sign-up and watching videos', 'zh-CN': '注册方法与观看视频', 'zh-TW': '註冊方法與觀看影片', ko: '등록 방법과 영상 시청' },
      useIntro: true,
      points: {
        ja: ['オプション料金は月額1,100円（税込）です。'],
        en: ['The option fee is 1,100 yen/month (tax incl.).'],
        'zh-CN': ['选项费用为每月1,100日元（含税）。'],
        'zh-TW': ['選項費用為每月1,100日圓（含稅）。'],
        ko: ['옵션 요금은 월 1,100엔（세금 포함）입니다.']
      } },
    card: { icon: 'card',
      summary: { ja: 'カード変更・休会の手続きと料金', en: 'Card change & hold: steps and fees', 'zh-CN': '换卡・休会手续与费用', 'zh-TW': '換卡・休會手續與費用', ko: '카드 변경・휴회 절차와 요금' },
      route: 'various',
      points: {
        ja: ['クレジットカードの変更は、次回のご請求分から適用されます。', '休会費は月額2,200円（税込）で、1〜3ヶ月（最大3ヶ月）から選べます。', '休会中の月に退会することはできません。'],
        en: ['Credit card changes take effect from the next billing cycle.', 'Membership hold costs 2,200 yen/month (tax incl.); choose 1 to 3 months (maximum 3 months).', 'You cannot cancel your membership during a hold month.'],
        'zh-CN': ['信用卡变更从下次扣款起生效。', '休会费为每月2,200日元（含税），可选择1〜3个月（最多3个月）。', '休会期间的月份无法退会。'],
        'zh-TW': ['信用卡變更自下次請款起生效。', '休會費為每月2,200日圓（含稅），可選擇1〜3個月（最多3個月）。', '休會期間的月份無法退會。'],
        ko: ['신용카드 변경은 다음 청구분부터 적용됩니다.', '휴회비는 월 2,200엔（세금 포함）이며 1〜3개월（최대 3개월）중에서 선택할 수 있습니다.', '휴회 중인 달에는 탈퇴할 수 없습니다.']
      } },
    option: { icon: 'plus',
      summary: { ja: '追加・解約の方法と料金一覧', en: 'Add or cancel, plus fee list', 'zh-CN': '添加・解约方法与费用一览', 'zh-TW': '新增・解約方法與費用一覽', ko: '추가・해지 방법과 요금표' },
      route: 'appOnly',
      points: {
        ja: ['オプションは当月末での解約となり、解約後も月末までご利用いただけます。', '料金はページ下部の「オプション料金一覧表」をご確認ください。'],
        en: ['Options are canceled at the end of the current month, and you can keep using them until then.', 'See the "Option fee list" further down this page for prices.'],
        'zh-CN': ['选项于当月月底解约，解约后至月底仍可使用。', '费用请查看本页下方的「选项费用一览表」。'],
        'zh-TW': ['選項於當月月底解約，解約後至月底仍可使用。', '費用請查看本頁下方的「選項費用一覽表」。'],
        ko: ['옵션은 당월 말에 해지되며, 해지 후에도 월말까지 이용하실 수 있습니다.', '요금은 페이지 하단의 「옵션 요금표」를 확인해 주세요.']
      } },
    unpaid: { icon: 'alert',
      summary: { ja: '未納金の支払い方法とルール', en: 'How to pay and the rules', 'zh-CN': '未付款的支付方法与规定', 'zh-TW': '未付款的支付方法與規定', ko: '미납금 결제 방법과 규칙' },
      route: 'appOnly', useIntro: true,
      points: {
        ja: ['お支払い後もクレジットカード情報は更新されないため、別途再登録が必要です。'],
        en: ['Your credit card details are not updated by paying, so please register your card again separately.'],
        'zh-CN': ['付款后信用卡信息不会更新，需另行重新登记。'],
        'zh-TW': ['付款後信用卡資訊不會更新，需另行重新登記。'],
        ko: ['결제 후에도 신용카드 정보는 갱신되지 않으므로 별도로 다시 등록해야 합니다.']
      } },
    corporate: { icon: 'building', skipNotice: true,
      summary: { ja: 'プロモーションコードでの入会', en: 'Joining with a promotion code', 'zh-CN': '使用促销码入会', 'zh-TW': '使用促銷碼入會', ko: '프로모션 코드로 입회' },
      points: {
        ja: ['12桁のプロモーションコードが必須です。企業様ごとにコードが異なるため、事前にご所属の企業様へお問い合わせください。', '法人会員とキャンペーンの併用はできません。'],
        en: ['A 12-digit promotion code is required. Codes differ by company, so please ask your employer in advance.', 'Corporate membership cannot be combined with campaigns.'],
        'zh-CN': ['必须提供12位促销码。各企业的促销码不同，请事先向所属企业确认。', '法人会员不能与优惠活动同时使用。'],
        'zh-TW': ['必須提供12位促銷碼。各企業的促銷碼不同，請事先向所屬企業確認。', '法人會員不能與優惠活動同時使用。'],
        ko: ['12자리 프로모션 코드가 필요합니다. 기업마다 코드가 다르므로 미리 소속 기업에 문의해 주세요.', '법인 회원과 캠페인은 함께 이용할 수 없습니다.']
      } },
    rejoin: { icon: 'refresh',
      summary: { ja: '以前会員だった方の再入会', en: 'For former members', 'zh-CN': '曾是会员者的再入会', 'zh-TW': '曾是會員者的再入會', ko: '이전 회원의 재입회' },
      points: {
        ja: ['過去にJOYFIT会員だった方は、新規会員としてアプリから再入会いただきます（店舗での再入会手続きはできかねます）。', '以前の会員証は無料で再登録できます。お手元にない場合の再発行は1,100円（税込）です。', 'キャンペーン内容は随時変わるため、店舗HPでご確認ください。'],
        en: ['Former JOYFIT members rejoin as new members via the app (in-store rejoining is not available).', 'Your previous membership card can be re-registered free of charge; a reissue costs 1,100 yen (tax incl.).', 'Campaign details change from time to time, so please check the store website.'],
        'zh-CN': ['曾是 JOYFIT 会员者，需通过 APP 以新会员身份再入会（门店无法办理再入会）。', '以前的会员卡可免费重新登记；补办费用为1,100日元（含税）。', '优惠活动内容随时变更，请在门店官网确认。'],
        'zh-TW': ['曾是 JOYFIT 會員者，需透過 APP 以新會員身分再入會（門市無法辦理再入會）。', '以前的會員卡可免費重新登記；補發費用為1,100日圓（含稅）。', '優惠活動內容隨時變更，請至門市官網確認。'],
        ko: ['이전에 JOYFIT 회원이었던 분은 앱에서 신규 회원으로 재입회합니다（매장에서는 재입회 절차가 불가능합니다）.', '이전 회원증은 무료로 재등록할 수 있으며, 재발급은 1,100엔（세금 포함）입니다.', '캠페인 내용은 수시로 바뀌므로 매장 홈페이지에서 확인해 주세요.']
      } },
    campaign: { icon: 'gift', skipNotice: true,
      summary: { ja: '新規入会特典の申請方法', en: 'Applying for new-member perks', 'zh-CN': '新会员优惠申请方法', 'zh-TW': '新會員優惠申請方法', ko: '신규 입회 특전 신청 방법' },
      points: {
        ja: ['追加特典は新規入会者様限定です。', '入会月の月末までに必ず申請してください。', '期間外の特典付与はできかねます。'],
        en: ['Bonus perks are for new members only.', 'Please be sure to apply by the end of your enrollment month.', 'Perks cannot be granted outside this period.'],
        'zh-CN': ['追加优惠仅限新入会者。', '请务必在入会当月月底前申请。', '超出期限将无法给予优惠。'],
        'zh-TW': ['追加優惠僅限新入會者。', '請務必在入會當月月底前申請。', '超過期限將無法給予優惠。'],
        ko: ['추가 특전은 신규 입회자 한정입니다.', '입회한 달의 말일까지 반드시 신청해 주세요.', '기간 외에는 특전을 드릴 수 없습니다.']
      } },
    pt: { icon: 'dumbbell',
      summary: { ja: '料金とトレーナーへの申込方法', en: 'Fees and how to book a trainer', 'zh-CN': '费用与预约教练方法', 'zh-TW': '費用與預約教練方法', ko: '요금과 트레이너 신청 방법' },
      points: {
        ja: ['料金（税込）：30分 3,300円／60分 6,600円／90分 9,900円', 'お申し込みは、各トレーナーのLINE友だち追加から承ります。', '友だち追加後は、見逃し防止のためメッセージをお送りください。'],
        en: ['Fees (tax incl.): 30 min 3,300 yen / 60 min 6,600 yen / 90 min 9,900 yen', 'Apply by adding your trainer as a friend on LINE.', 'After adding, please send a message so it is not missed.'],
        'zh-CN': ['费用（含税）：30分钟 3,300日元／60分钟 6,600日元／90分钟 9,900日元', '请通过添加各教练的 LINE 好友进行申请。', '添加好友后，为避免遗漏，请发送消息。'],
        'zh-TW': ['費用（含稅）：30分鐘 3,300日圓／60分鐘 6,600日圓／90分鐘 9,900日圓', '請透過新增各教練的 LINE 好友進行申請。', '新增好友後，為避免遺漏，請傳送訊息。'],
        ko: ['요금（세금 포함）：30분 3,300엔／60분 6,600엔／90분 9,900엔', '각 트레이너의 LINE 친구 추가로 신청을 받습니다.', '친구 추가 후에는 놓치지 않도록 메시지를 보내 주세요.']
      } },
    dokodemoJoy: { icon: 'map', useIntro: true,
      summary: { ja: '他店舗の利用料金と条件', en: 'Fees and rules for other stores', 'zh-CN': '其他门店的费用与条件', 'zh-TW': '其他門市的費用與條件', ko: '타 매장 이용 요금과 조건' },
      points: {
        ja: ['JOYFIT／JOYFIT24同士の利用は無料です。'],
        en: ['Use between JOYFIT / JOYFIT24 stores is free.'],
        'zh-CN': ['JOYFIT／JOYFIT24之间的利用免费。'],
        'zh-TW': ['JOYFIT／JOYFIT24之間的利用免費。'],
        ko: ['JOYFIT／JOYFIT24 간 이용은 무료입니다.']
      } }
  },

  /** アプリ内の操作場所（「各種お手続き」と「アプリ専用手続き」の違い） */
  routes: {
    various: {
      path: { ja: ['サービス', '各種お手続き'], en: ['Services', 'Various Procedures'], 'zh-CN': ['服务', '各种手续'], 'zh-TW': ['服務', '各種手續'], ko: ['서비스', '각종 절차'] },
      tip: {
        ja: 'クレジットカード変更・休会は「各種お手続き」から行います。オプションの追加・解約や未納金のお支払いは「アプリ専用手続き」なので、お間違えのないようご注意ください。',
        en: 'Card changes and membership holds are under "Various Procedures". Adding/canceling options and paying unpaid balances are under "App-Only Procedures" — please don\'t mix them up.',
        'zh-CN': '信用卡变更・休会请在「各种手续」中办理。添加・解约选项及支付未付款属于「APP 专用手续」，请注意不要弄错。',
        'zh-TW': '信用卡變更・休會請在「各種手續」中辦理。新增・解約選項及支付未付款屬於「APP 專用手續」，請注意不要弄錯。',
        ko: '신용카드 변경・휴회는 「각종 절차」에서 진행합니다. 옵션 추가・해지와 미납금 결제는 「앱 전용 절차」이니 혼동하지 않도록 주의해 주세요.'
      }
    },
    appOnly: {
      path: { ja: ['サービス', 'アプリ専用手続き'], en: ['Services', 'App-Only Procedures'], 'zh-CN': ['服务', 'APP 专用手续'], 'zh-TW': ['服務', 'APP 專用手續'], ko: ['서비스', '앱 전용 절차'] },
      tip: {
        ja: 'オプションの追加・解約と未納金のお支払いは「アプリ専用手続き」から行います。クレジットカード変更・休会は「各種お手続き」なので、お間違えのないようご注意ください。',
        en: 'Adding/canceling options and paying unpaid balances are under "App-Only Procedures". Card changes and membership holds are under "Various Procedures" — please don\'t mix them up.',
        'zh-CN': '添加・解约选项及支付未付款请在「APP 专用手续」中办理。信用卡变更・休会属于「各种手续」，请注意不要弄错。',
        'zh-TW': '新增・解約選項及支付未付款請在「APP 專用手續」中辦理。信用卡變更・休會屬於「各種手續」，請注意不要弄錯。',
        ko: '옵션 추가・해지와 미납금 결제는 「앱 전용 절차」에서 진행합니다. 신용카드 변경・휴회는 「각종 절차」이니 혼동하지 않도록 주의해 주세요.'
      }
    }
  },

  /** 画面の固定文言 */
  ui: {
    ja: { eyebrow: 'KYODO', title: 'ご利用ガイド', lead: 'アプリの操作や各種お手続きの方法を、項目ごとにまとめています。知りたい項目をお選びください。', topics: '項目一覧', items: '項目', back: '項目一覧に戻る', prevTopic: '前の項目', nextTopic: '次の項目', points: 'まず確認したいポイント', steps: '操作手順', prevStep: '前の手順', nextStep: '次の手順', route: 'アプリでの操作場所', fields: '入力する項目', permission: '許可が必要です', faq: 'よくあるご質問', exTax: '税抜', links: '関連リンク', storeHp: 'JOYFIT24経堂 店舗HP', specialPlan: '追加特典の申請', swipeHint: '左右にスワイプ、または矢印ボタンで手順を切り替えられます', flowImage: 'お支払いの流れ（図解）', skip: '本文へ移動', note: '補足' },
    en: { eyebrow: 'KYODO', title: 'Member Guide', lead: 'Step-by-step guides for using the app and completing procedures. Choose a topic below.', topics: 'Topics', items: 'topics', back: 'Back to topics', prevTopic: 'Previous', nextTopic: 'Next', points: 'Key points', steps: 'Steps', prevStep: 'Previous step', nextStep: 'Next step', route: 'Where to find it in the app', fields: 'Information to enter', permission: 'Permission required', faq: 'FAQ', exTax: 'excl. tax', links: 'Related links', storeHp: 'JOYFIT24 Kyodo website', specialPlan: 'Apply for bonus perks', swipeHint: 'Swipe or use the arrow buttons to move between steps', flowImage: 'Payment flow (diagram)', skip: 'Skip to content', note: 'Note' },
    'zh-CN': { eyebrow: 'KYODO', title: '使用指南', lead: '按项目汇总了 APP 操作及各种手续的方法，请选择您想了解的项目。', topics: '项目一览', items: '项', back: '返回项目一览', prevTopic: '上一项', nextTopic: '下一项', points: '请先确认以下要点', steps: '操作步骤', prevStep: '上一步', nextStep: '下一步', route: 'APP 内的操作位置', fields: '需输入的项目', permission: '需要授权', faq: '常见问题', exTax: '不含税', links: '相关链接', storeHp: 'JOYFIT24经堂 门店官网', specialPlan: '申请追加优惠', swipeHint: '左右滑动或点击箭头按钮切换步骤', flowImage: '付款流程（图解）', skip: '跳至正文', note: '补充' },
    'zh-TW': { eyebrow: 'KYODO', title: '使用指南', lead: '依項目彙整了 APP 操作及各種手續的方法，請選擇您想了解的項目。', topics: '項目一覽', items: '項', back: '返回項目一覽', prevTopic: '上一項', nextTopic: '下一項', points: '請先確認以下重點', steps: '操作步驟', prevStep: '上一步', nextStep: '下一步', route: 'APP 內的操作位置', fields: '需輸入的項目', permission: '需要授權', faq: '常見問題', exTax: '未稅', links: '相關連結', storeHp: 'JOYFIT24經堂 門市官網', specialPlan: '申請追加優惠', swipeHint: '左右滑動或點選箭頭按鈕切換步驟', flowImage: '付款流程（圖解）', skip: '跳至正文', note: '補充' },
    ko: { eyebrow: 'KYODO', title: '이용 가이드', lead: '앱 조작과 각종 절차 방법을 항목별로 정리했습니다. 알고 싶은 항목을 선택해 주세요.', topics: '항목 목록', items: '개 항목', back: '항목 목록으로', prevTopic: '이전 항목', nextTopic: '다음 항목', points: '먼저 확인할 포인트', steps: '조작 절차', prevStep: '이전 단계', nextStep: '다음 단계', route: '앱 내 조작 위치', fields: '입력할 항목', permission: '권한 허용 필요', faq: '자주 묻는 질문', exTax: '세금 별도', links: '관련 링크', storeHp: 'JOYFIT24 교도 매장 홈페이지', specialPlan: '추가 특전 신청', swipeHint: '좌우로 스와이프하거나 화살표 버튼으로 단계를 바꿀 수 있습니다', flowImage: '결제 흐름（도해）', skip: '본문으로 이동', note: '보충' }
  }
};
