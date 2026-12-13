/**
 * 表示用メタデータ（アイコン・操作場所の補足・画面の固定文言）
 * 項目を追加するときは qa-content.js の sections に追加し、必要ならここに icon を足してください。
 */
var QA_GUIDE_META = {
  sections: {
    app: { icon: 'phone' },
    crowd: { icon: 'people' },
    pt: { icon: 'dumbbell' },
    card: { icon: 'card', route: 'various' },
    option: { icon: 'plus', route: 'appOnly' },
    optionRefund: { icon: 'shield' },
    corporate: { icon: 'building' },
    rejoin: { icon: 'refresh' },
    campaign: { icon: 'gift' },
    unpaid: { icon: 'alert', route: 'appOnly' },
    onlineLesson: { icon: 'play' },
    dokodemoJoy: { icon: 'map' }
  },

  /** アプリ内の操作場所（「各種お手続き」と「アプリ専用手続き」の違い） */
  routes: {
    various: {
      path: { ja: ['サービス', '各種お手続き'], en: ['Services', 'Various Procedures'], 'zh-CN': ['服务', '各种手续'], 'zh-TW': ['服務', '各種手續'], ko: ['서비스', '각종 절차'] },
      tip: {
        ja: 'オプションの追加・解約と未納金のお支払いは「アプリ専用手続き」です。',
        en: 'Adding/canceling options and paying unpaid balances are under "App-Only Procedures".',
        'zh-CN': '添加・解约选项及支付未付款请在「APP 专用手续」中办理。',
        'zh-TW': '新增・解約選項及支付未付款請在「APP 專用手續」中辦理。',
        ko: '옵션 추가・해지와 미납금 결제는 「앱 전용 절차」입니다.'
      }
    },
    appOnly: {
      path: { ja: ['サービス', 'アプリ専用手続き'], en: ['Services', 'App-Only Procedures'], 'zh-CN': ['服务', 'APP 专用手续'], 'zh-TW': ['服務', 'APP 專用手續'], ko: ['서비스', '앱 전용 절차'] },
      tip: {
        ja: 'クレジットカード変更・休会は「各種お手続き」です。',
        en: 'Card changes and membership holds are under "Various Procedures".',
        'zh-CN': '信用卡变更・休会请在「各种手续」中办理。',
        'zh-TW': '信用卡變更・休會請在「各種手續」中辦理。',
        ko: '신용카드 변경・휴회는 「각종 절차」입니다.'
      }
    }
  },

  ui: {
    ja: { title: 'JOYFIT24経堂Q&A', back: '戻る', prevTopic: '前へ', nextTopic: '次へ', prevStep: '前の手順', nextStep: '次の手順', fields: '入力する項目', permission: '許可が必要です', faq: 'よくあるご質問', exTax: '税抜', swipeHint: '左右にスワイプで手順を切り替え', flowImage: 'お支払いの流れ', skip: '本文へ移動' },
    en: { title: 'JOYFIT24 Kyodo Q&A', back: 'Back', prevTopic: 'Previous', nextTopic: 'Next', prevStep: 'Previous step', nextStep: 'Next step', fields: 'Enter', permission: 'Permission required', faq: 'FAQ', exTax: 'excl. tax', swipeHint: 'Swipe to change steps', flowImage: 'Payment flow', skip: 'Skip to content' },
    'zh-CN': { title: 'JOYFIT24经堂 Q&A', back: '返回', prevTopic: '上一项', nextTopic: '下一项', prevStep: '上一步', nextStep: '下一步', fields: '需输入', permission: '需要授权', faq: '常见问题', exTax: '不含税', swipeHint: '左右滑动切换步骤', flowImage: '付款流程', skip: '跳至正文' },
    'zh-TW': { title: 'JOYFIT24經堂 Q&A', back: '返回', prevTopic: '上一項', nextTopic: '下一項', prevStep: '上一步', nextStep: '下一步', fields: '需輸入', permission: '需要授權', faq: '常見問題', exTax: '未稅', swipeHint: '左右滑動切換步驟', flowImage: '付款流程', skip: '跳至正文' },
    ko: { title: 'JOYFIT24 교도 Q&A', back: '뒤로', prevTopic: '이전', nextTopic: '다음', prevStep: '이전 단계', nextStep: '다음 단계', fields: '입력 항목', permission: '권한 허용 필요', faq: '자주 묻는 질문', exTax: '세금 별도', swipeHint: '좌우로 스와이프하여 단계 전환', flowImage: '결제 흐름', skip: '본문으로 이동' }
  }
};
