/**
 * アプリ登録・操作 図解ガイド
 * 赤枠は画像側に描き込み済み（CSSオーバーレイなし）
 *
 * images/app-guide/
 *   01-home.png                 … ホーム（サービス案内・各種手続き用）
 *   01-home-top.png             … 登録完了後のトップ画面（赤枠なし）
 *   02-service-list.png         … サービス一覧（各種お手続き）
 *   02-service-list-app-only.png … サービス一覧（アプリ専用手続き・オプション用）
 *   03-procedures-menu.png      … 各種関連手続き（PT予約3番）
 *   04-procedures-top.png       … ご予約について（PT予約4番）
 *   05-contract-entry.png       … 各種お手続き→ご契約変更について
 *   05-credit-card-change.png   … クレジットカード変更・休会
 *   06-program-reservation.png  … PT予約5番
 *   07-member-search.png        … APPログイン設定
 *   08-app-link-qr.png          … QR・アプリアクティベート
 *   09-option-menu.png          … オプション追加・解約（アプリ専用手続き）
 *   10-crowd-favorite-tab.png   … お気に入り店舗タブ
 *   10-crowd-favorite-add.png   … 追加ボタン
 *   10-crowd-store-search.png    … 店舗検索（経堂）
 *   10-crowd-status-kyodo.png   … 来館人数表示
 *   11-corporate-app-top.png      … 法人入会・アプリで入会
 *   11-corporate-promo-code.png   … プロモーションコード入力
 *   11-reopen-app-settings.png    … 再入会・サービス一覧→アプリ設定
 *   11-reopen-unregister.png      … 再入会・アプリの登録を解除
 *   11-rejoin-app-top.png         … 再入会・アプリで入会（11-corporate-app-top 複製）
 *   12-unpaid-flowchart.png       … 未納金支払いフロー（全体図）
 *   12-unpaid-app-only.png        … アプリ専用手続き・未納金のお支払い
 *   13-online-lesson-service-list.png … オンラインレッスン・サービス一覧
 *   13-online-lesson-login.png        … オンラインレッスン・ログイン
 *   13-online-lesson-email.png        … オンラインレッスン・メール認証
 *   13-online-lesson-top.png          … オンラインレッスン・トップ
 *   13-online-lesson-genre.png        … オンラインレッスン・ジャンル選択
 *   13-online-lesson-watch.png        … オンラインレッスン・視聴する
 *
 * images/dokodemo-joy/  … （テキスト版に移行済み・画像は未使用）
 *
 * images/trainers/
 *   kusaka.png    … 日下トレーナー写真（背景透過）
 *   ishida.png    … 石田トレーナー写真（背景透過）
 *   qr-kusaka.png … 日下トレーナー LINE QR（参照用・サイトではURLリンク）
 *   qr-ishida.png … 石田トレーナー LINE QR（参照用・サイトではURLリンク）
 */
var APP_REGISTRATION_GUIDE = {
  registrationSteps: [
    {
      num: '1',
      title: 'APPログイン設定',
      linkKey: 'memberSearch',
      linkLabel: 'APPログイン設定へ',
      instructionBox: {
        lead: 'アプリ入会時と同じ情報を入力',
        fields: ['お名前', '生年月日', '電話番号'],
        action: '検索'
      },
      cardStyle: true,
      image: 'images/app-guide/07-member-search.webp'
    },
    {
      num: '2',
      title: 'アプリアクティベートで登録完了',
      textHtml: '水色の<span class="guide-cyan-btn">アプリアクティベート</span>をタップ',
      cardStyle: true,
      image: 'images/app-guide/08-app-link-qr.webp'
    },
    {
      num: '3',
      title: 'トップ画面へ移動',
      text: 'アプリが起動します',
      closing: '位置情報・カメラの使用を許可してください',
      closingPermission: ['location', 'camera'],
      cardStyle: true,
      image: 'images/app-guide/01-home-top.webp'
    }
  ]
};

var APP_PT_LINE_GUIDE = {
  hero: {
    eyebrow: 'PERSONAL TRAINER',
    brand: 'JOYFIT24 経堂',
    lead: 'お申し込みはLINEの友だち追加から'
  },
  prices: [
    { duration: '30分', amount: '3,300円' },
    { duration: '60分', amount: '6,600円' },
    { duration: '90分', amount: '9,900円' }
  ],
  notice: '友だち追加後、メッセージをお送りください。\n（友だち追加だけでは気づけない場合があります）',
  trainers: [
    {
      photoSide: 'right',
      nameSei: '日下',
      nameMei: '竜太',
      kana: 'クサカ リュウタ',
      photo: 'images/trainers/kusaka.webp',
      lineKey: 'lineKusaka',
      highlightTitle: '現在の最高記録',
      highlights: [
        { label: 'スクワット', value: '230', unit: 'kg' },
        { label: 'ベンチプレス', value: '180', unit: 'kg' },
        { label: 'デッドリフト', value: '280', unit: 'kg' }
      ],
      reco: [
        'BIG3の重量を伸ばしたい',
        'フリーウエイトの使い方が知りたい',
        '筋肉量を増やしたい'
      ]
    },
    {
      photoSide: 'left',
      nameSei: '石田',
      nameMei: '美絵',
      kana: 'イシダ ミエ',
      photo: 'images/trainers/ishida.webp',
      lineKey: 'lineIshida',
      highlightTitle: '取得資格',
      highlights: [
        { label: 'YOGA RYT200' },
        { label: 'Core Functional Yoga' },
        { label: '美しい骨盤' }
      ],
      recoTags: ['FWエリアを使ってみたい', 'ダンベルトレーニングをしてみたい'],
      reco: [
        '二の腕引き締め',
        'ヒップアップ',
        '姿勢改善'
      ]
    }
  ],
  footnote: '入会後、店舗で直接お声がけいただいても大丈夫です。'
};

var APP_CREDIT_CARD_GUIDE = {
  stepsAnchorId: 'guide-card-steps',
  infoPanels: [
    {
      anchorId: 'guide-card-credit',
      title: 'クレジットカード変更について',
      bullets: [
        '次回のご請求分から適用されます。'
      ]
    },
    {
      anchorId: 'guide-card-kyukai',
      title: '休会について',
      bullets: [
        '休会費は月額2,000円（税込2,200円）です。',
        '休会は1〜3ヶ月（最大3ヶ月）です。'
      ],
      cautionNotice: {
        headline: '休会月に退会することはできません',
        exampleTitle: '例）3月に休会していた場合',
        timeline: [
          { month: '3月', label: '休会中', status: '退会不可', statusTone: 'no' },
          { month: '4月', label: '通常会員に復帰', status: '復帰月', statusTone: 'mid' },
          { month: '4月', label: '4月中に退会手続き', status: '退会可能', statusTone: 'yes' }
        ],
        summary: '最短で退会できるのは4月末日です。'
      },
      feeGroups: [
        {
          badge: '休会中も全額負担',
          badgeTone: 'full',
          items: [
            { label: '契約ロッカー', exTax: '1,500円', incTax: '1,650円' },
            { label: 'ヨガマットロッカー', exTax: '1,000円', incTax: '1,100円' }
          ]
        },
        {
          badge: '半額負担',
          badgeTone: 'half',
          items: [
            { label: '安心サポート', exTax: '500円', incTax: '550円' },
            { label: '安心サポートVIP', exTax: '750円', incTax: '825円' }
          ]
        }
      ],
      footnote: 'その他のオプションサービスの料金は発生しません。',
      feeExample: {
        title: '負担金額の参考例',
        subtitle: '安心サポートVIP＋ヨガマットロッカーを契約中の場合',
        lines: [
          { label: '休会費用', amount: '2,200円' },
          { label: '安心サポートVIP（半額）', amount: '412円' },
          { label: 'ヨガマットロッカー（全額）', amount: '1,100円' }
        ],
        total: '3,712円',
        note: '契約中のオプションによって金額は異なります。'
      }
    }
  ],
  steps: [
    {
      num: '1',
      title: '右上の「サービス」をタップ',
      image: 'images/app-guide/01-home.webp'
    },
    {
      num: '2',
      title: '「各種お手続き」をタップ',
      image: 'images/app-guide/02-service-list.webp'
    },
    {
      num: '3',
      title: '「ご契約変更について」をタップ',
      image: 'images/app-guide/05-contract-entry.webp'
    },
    {
      num: '4',
      title: '「クレジットカード変更」「休会」をタップ',
      image: 'images/app-guide/05-credit-card-change.webp',
      stepId: 'guide-card-step-4'
    }
  ]
};

var GUIDE_CAMERA_PERMISSION = {
  closing: '顔写真の撮影時は、カメラの権限を許可してください。',
  closingHtml: '顔写真の撮影時は、<span class="guide-perm-em">カメラの権限を許可</span>してください。',
  closingPermission: ['camera']
};

var APP_CORPORATE_SECTION = {
  noticeHtml: '<span class="guide-notice-u">12桁のプロモーションコードが必須です。</span><br>コードは企業ごとに異なります。事前にご所属の企業へお問い合わせください。',
  noticeProminent: true,
  blocks: [
    {
      blockTitle: 'JOYFIT Appインストール',
      actionBanner: {
        linkKey: 'appJoin',
        label: 'アプリをインストール'
      },
      steps: [
        {
          num: '1',
          title: '「アプリで入会」をタップ',
          image: 'images/app-guide/11-corporate-app-top.webp',
          cardStyle: true
        },
        {
          num: '2',
          title: 'プロモーションコードを入力',
          textHtml: '12桁のコードを入力して「次へ」をタップ',
          closing: GUIDE_CAMERA_PERMISSION.closing,
          closingHtml: GUIDE_CAMERA_PERMISSION.closingHtml,
          closingPermission: GUIDE_CAMERA_PERMISSION.closingPermission,
          afterClosing: {
            panelLink: {
              panel: 'app',
              label: 'アプリ登録の手順へ',
              bannerStyle: 'action'
            }
          },
          image: 'images/app-guide/11-corporate-promo-code.webp',
          cardStyle: true
        }
      ]
    }
  ]
};

var APP_REJOIN_SECTION = {
  blocks: [
    {
      leadPanel: {
        panelStyle: 'unified',
        introHtml: '<span class="guide-notice-u">過去にJOYFIT会員だった方</span>は、新規会員として再入会いただきます。<br>店舗での再入会手続きはできかねます。',
        campaignNote: 'キャンペーン内容は店舗HPでご確認ください。',
        bannerCaption: 'バナーをタップしてご確認ください',
        linkKey: 'storeHp',
        linkStyle: 'campaign-banner',
        campaignBanner: {
          main: 'キャンペーン実施中！',
          sub: 'こちらをチェック！'
        }
      },
      steps: [
        {
          num: '1',
          title: '右上の「サービス」をタップ',
          image: 'images/app-guide/01-home.webp'
        },
        {
          num: '2',
          title: '「アプリ設定」をタップ',
          image: 'images/app-guide/11-reopen-app-settings.webp'
        },
        {
          num: '3',
          title: '「アプリの登録を解除」をタップ',
          image: 'images/app-guide/11-reopen-unregister.webp'
        },
        {
          num: '4',
          title: '「アプリで入会」をタップ',
          image: 'images/app-guide/11-rejoin-app-top.webp'
        }
      ],
      afterSteps: {
        promoNoteHtml: 'プロモーションコードは法人会員様のみ入力します。該当しない場合はスキップしてください。',
        closing: GUIDE_CAMERA_PERMISSION.closing,
        closingHtml: GUIDE_CAMERA_PERMISSION.closingHtml,
        closingPermission: GUIDE_CAMERA_PERMISSION.closingPermission
      },
      icCardPanel: {
        title: '会員証（ICカード）について',
        bodyHtml: '以前の会員証をお持ちの方は<span class="guide-iccard-free">無料</span>で再登録できます。<br>お持ちでない場合の再発行は1,000円（税込1,100円）です。<br>詳しくは店舗スタッフへお尋ねください。'
      }
    }
  ]
};

var APP_OPTION_GUIDE = {
  stepsAnchorId: 'guide-option-steps',
  steps: [
    {
      num: '1',
      title: '右上の「サービス」をタップ',
      image: 'images/app-guide/01-home.webp'
    },
    {
      num: '2',
      title: '「アプリ専用手続き」をタップ',
      image: 'images/app-guide/02-service-list-app-only.webp'
    },
    {
      num: '3',
      title: '「ご契約変更について」をタップ',
      image: 'images/app-guide/05-contract-entry.webp'
    },
    {
      num: '4',
      title: '「オプション追加」または「オプションの解約」をタップ',
      titleHtml: '「オプション追加」または<br>「オプションの解約」をタップ',
      image: 'images/app-guide/09-option-menu.webp'
    }
  ],
  infoPanels: [
    {
      anchorId: 'guide-option-cancel',
      title: 'オプションの解約について',
      noteHtml: '解約は当月末付けです。月末までご利用いただけます。'
    }
  ],
  panelLink: { panel: 'optionRefund', label: '解約・返金のルールを見る' },
  optionPricing: {
    anchorId: 'guide-option-pricing',
    title: 'オプション料金一覧表',
    items: [
      { label: 'ピラティスリフォーマー', exTax: '3,000円', incTax: '3,300円', image: 'images/options/pilates-reformer.webp' },
      { label: '体組成計', exTax: '500円', incTax: '550円', image: 'images/options/body-composition.webp' },
      { label: 'JOYFITオンラインレッスン', exTax: '1,000円', incTax: '1,100円', image: 'images/options/online-lesson.webp', panelLink: { panel: 'onlineLesson', label: 'オンラインレッスンの詳細はこちら' } },
      { label: '安心サポートVIP', exTax: '750円', incTax: '825円', linkKey: 'anshinSupport', linkLabel: '安心サポートの詳細はこちら', image: 'images/options/anshin-support-vip.webp' },
      { label: '安心サポート', exTax: '500円', incTax: '550円', image: 'images/options/anshin-support-vip.webp' },
      { label: 'ホットスタジオ', exTax: '1,000円', incTax: '1,100円', image: 'images/options/hot-studio.webp' },
      { label: '水素水', exTax: '1,000円', incTax: '1,080円', image: 'images/options/hydrogen-water.webp' },
      { label: 'プライベートロッカー', exTax: '1,500円', incTax: '1,650円', image: 'images/options/private-locker.webp' },
      { label: 'ヨガマットロッカー', exTax: '1,000円', incTax: '1,100円', image: 'images/options/yoga-mat-locker.webp' },
      { label: 'タンニング', exTax: '5,000円', incTax: '5,500円', tag: '男性会員様限定', image: 'images/options/tanning.webp' },
      { label: 'セルフエステ', exTax: '3,000円', incTax: '3,300円', tag: '女性会員様限定', image: 'images/options/self-esthe.webp' },
      { label: 'レンタルタオル', exTax: '1,500円', incTax: '1,650円', image: 'images/options/rental-towel.webp' },
      { label: 'レンタルマット', exTax: '1,000円', incTax: '1,100円', image: 'images/options/rental-mat.webp' },
      { label: '水素水&プロテイン', exTax: '3,000円', incTax: '3,240円', note: '1日6杯', image: 'images/options/hydrogen-water.webp' }
    ]
  }
};

var APP_OPTION_REFUND_GUIDE = {
  noticeHtml: '<strong>オプション料金は原則として返金できません。</strong><br>解約を忘れた場合も返金はできません。',
  introBullets: [
    '解約はアプリから、当月末日まで手続きできます。',
    '解約後も月末までご利用いただけます。',
    'キャンペーンで自動契約されたオプションも、不要な場合は期限までに解約が必要です。'
  ],
  sections: [
    {
      title: '例）12月1日に解約した場合',
      flowItems: [
        { title: '12月', detail: '料金がかかります（12月末までご利用いただけます）' },
        { title: '1月以降', detail: '料金はかかりません（ご利用いただけません）' }
      ]
    }
  ],
  panelLinkAfter: { panel: 'option', label: '解約の手順を見る' }
};

var APP_CROWD_STATUS_GUIDE = {
  steps: [
    {
      num: '1',
      title: '「お気に入り店舗」をタップ',
      image: 'images/app-guide/10-crowd-favorite-tab.webp'
    },
    {
      num: '2',
      title: '「追加」をタップ',
      image: 'images/app-guide/10-crowd-favorite-add.webp'
    },
    {
      num: '3',
      title: '「東京23区」の「経堂」の「＋」をタップ',
      image: 'images/app-guide/10-crowd-store-search.webp'
    },
    {
      num: '4',
      title: '来館人数で混雑状況を確認',
      image: 'images/app-guide/10-crowd-status-kyodo.webp'
    }
  ]
};

var APP_UNPAID_GUIDE = {
  introPanelStyle: 'featured',
  introBullets: [
    '未納金がある間は、施設をご利用いただけません。',
    '月会費を2ヶ月滞納されると、規約により退会となります。',
    'アプリでお支払い後は、再び施設をご利用いただけます。'
  ],
  cardUpdateNote: 'お支払い後もカード情報は更新されません。別途、再登録が必要です。',
  cardUpdateLink: {
    panel: 'card',
    stepId: 'guide-card-step-4',
    label: 'クレジットカード変更の手順',
    bannerStyle: 'action'
  },
  flowchart: 'images/app-guide/12-unpaid-flowchart.webp',
  flowTitle: 'JOYFITアプリお支払い手順',
  flowItems: [
    { title: 'JOYFITアプリのプッシュ通知をタップ' },
    { title: 'アプリに表示される未納バナーをタップ' },
    { title: 'お支払い内容を確認し「次へ」をタップ' },
    { title: 'カード情報を入力し「確認」をタップ' }
  ],
  altPath: {
    blockTitle: '通知やバナーが見当たらない場合',
    steps: [
      {
        num: '1',
        title: '右上の「サービス」をタップ',
        image: 'images/app-guide/01-home.webp'
      },
      {
        num: '2',
        title: '「アプリ専用手続き」をタップ',
        image: 'images/app-guide/02-service-list-app-only.webp'
      },
      {
        num: '3',
        title: '「未納金のお支払い」をタップ',
        image: 'images/app-guide/12-unpaid-app-only.webp'
      }
    ]
  }
};

var APP_CAMPAIGN_APPLY_GUIDE = {
  notice: '追加特典は新規入会者様限定です。\n入会月の月末までに申請してください。\n期間外の付与はできかねます。',
  noticeProminent: true,
  linkKey: 'specialPlan',
  applyLabel: '申請する'
};

var APP_ONLINE_LESSON_GUIDE = {
  introPanelStyle: 'featured',
  introBullets: [
    'ご利用にはオプション契約とアプリ登録が必要です。',
  ],
  steps: [
    {
      num: '1',
      title: '右上の「サービス」をタップ',
      image: 'images/app-guide/01-home.webp',
      cardStyle: true
    },
    {
      num: '2',
      title: '「オンラインレッスン」をタップ',
      image: 'images/app-guide/13-online-lesson-service-list.webp',
      cardStyle: true
    },
    {
      num: '3',
      title: 'メールアドレス・パスワードでログイン',
      text: '初回は「新規登録」から',
      image: 'images/app-guide/13-online-lesson-login.webp',
      cardStyle: true
    },
    {
      num: '4',
      title: 'メール内URLにアクセスして登録完了',
      text: '【JOYFIT Online Lesson】から確認メールが届きます',
      image: 'images/app-guide/13-online-lesson-email.webp',
      cardStyle: true
    },
    {
      num: '5',
      title: 'オンラインレッスンの登録完了',
      text: '「動画レッスン」がおすすめ',
      image: 'images/app-guide/13-online-lesson-top.webp',
      cardStyle: true
    },
    {
      num: '6',
      title: '好きなジャンルを選択',
      text: 'アーカイブ動画を見られます',
      image: 'images/app-guide/13-online-lesson-genre.webp',
      cardStyle: true
    },
    {
      num: '7',
      title: '「視聴する」をタップ',
      
      image: 'images/app-guide/13-online-lesson-watch.webp',
      cardStyle: true
    }
  ]
};

var APP_DOKODEMO_JOY_GUIDE = {
  introPanelStyle: 'featured',
  introBullets: [
    '全国のJOYFIT系列店舗を相互利用できます。',
    '登録店舗での手続き（無料）が必要です。',
    'タイム会員・ジムLITE会員の方は対象外です。'
  ],
  sections: [
    {
      title: '他店舗の利用料金',
      flowItems: [
        { title: 'JOYFIT / JOYFIT24同士', detail: '無料' },
        { title: 'JOYFIT YOGAの利用', detail: '税込3,300円/日（女性限定）※YOGA会員同士は無料' },
        { title: 'JOYFIT+の利用', detail: '原則不可（登録店舗へご確認ください）' }
      ],
      note: '一部の店舗は利用不可、または別途料金がかかります。事前に店舗へご確認ください。'
    },
    {
      title: '有料エリア',
      flowItems: [
        { title: '女性専用エリア・ホットスタジオ', detail: '税込550円/日' },
        { title: 'JOYFIT YOGA・特別有料エリア', detail: '税込3,300円/日' }
      ],
      note: 'ICタッチで都度課金されます（翌月引き落とし）。対象は「有料エリアOK」と表示された施設です。'
    },
    {
      title: '移籍の条件',
      lead: '他店舗の利用が多いと、登録店舗が移籍されることがあります（入会6ヶ月未満は対象外）。',
      flowItems: [
        { title: 'いちばん多く利用している店舗が登録店舗以外' },
        { title: 'その他店の利用が月5回以上' },
        { title: 'その他店の利用時間が全体の51%以上' }
      ],
      note: '3つすべてに該当すると移籍対象です。あんしんサポート以外のオプションは自動で解除されます。'
    }
  ]
};

