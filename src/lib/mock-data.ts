import type { Badge, Quest, UserProfile } from './types';

export const MOCK_QUESTS: Quest[] = [
  {
    id: 'q-hakodate-1',
    title: '函館B級グルメ制覇クエスト',
    shortDescription:
      '地元大学生イチ推し！塩ラーメンからザンギまで、観光客が知らない函館の「本物の味」を5店舗制覇せよ',
    description:
      '函館といえばイカ刺しや海鮮丼…だけじゃない！地元の人が「そこだよ、そこ！」と指差す、ひっそり営業するB級グルメの名店たちを巡るクエスト。ラッキーピエロでは頼むべきメニューが決まっています。函館朝市横丁の「あの一杯」は並んでも食べる価値あり。地元の高校生が放課後に集まる屋台まで、全5箇所を制覇してください。',
    difficulty: 'easy',
    category: 'food',
    estimatedTime: '約4〜5時間',
    distance: '3.2km',
    points: 320,
    thumbnailUrl:
      'https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=800',
    coverImageUrl:
      'https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=1200',
    completions: 187,
    rating: 4.9,
    reviewCount: 63,
    isNew: true,
    isFeatured: true,
    createdBy: '函館在住・松浦（地元5年目）',
    createdAt: '2024-06-15',
    tags: ['グルメ', '函館', 'B級', '塩ラーメン', 'ザンギ', 'ラッキーピエロ', '朝市', '学生街'],
    aiInsight:
      'レビュー分析によると「ラッキーピエロのチャイニーズチキンバーガー」が最も話題に登場。また朝市訪問は開場直後（6:00〜8:00）の満足度が特に高く、ランチ以降は混雑でスキップするユーザーが多い傾向にあります。週末は全店15〜30分待ちを想定しておくと安心です。',
    spots: [
      {
        id: 'sh1',
        title: '函館朝市 どんぶり横丁・隠れ塩ラーメン「あじさい別館」',
        description:
          '朝市の喧騒から一本入った路地にある、地元民御用達の塩ラーメン専門店。透き通ったスープが命で、観光客向けの店とは一線を画すあっさり深みのある一杯。開店直後に行かないと売り切れる日もある。',
        category: 'food',
        location: {
          lat: 41.7736,
          lng: 140.7264,
          address: '北海道函館市若松町9',
          area: '函館朝市周辺',
        },
        imageUrl:
          'https://images.pexels.com/photos/884600/pexels-photo-884600.jpeg?auto=compress&cs=tinysrgb&w=800',
        registeredBy: '松浦',
        registeredAt: '2024-06-15',
        tags: ['塩ラーメン', '朝市', '路地裏'],
        bestTime: '6:00〜10:00（売り切れ次第終了）',
        seasonalNote: '冬期（12月〜2月）は早期売り切れになりやすい',
      },
      {
        id: 'sh2',
        title: 'ラッキーピエロ ベイエリア本店',
        description:
          '函館限定のご当地バーガーチェーン。全国展開せず函館だけに店舗を持つ。店内は無国籍なカオスデコレーションで有名。チャイニーズチキンバーガー（通称チャイチキ）が絶対に頼むべき一品。',
        category: 'food',
        location: {
          lat: 41.7748,
          lng: 140.718,
          address: '北海道函館市末広町23-18',
          area: '函館ベイエリア',
        },
        imageUrl:
          'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800',
        registeredBy: '松浦',
        registeredAt: '2024-06-15',
        tags: ['バーガー', 'ご当地', 'ラッキーピエロ', '函館限定'],
        bestTime: '平日13:00〜15:00（比較的空いている）',
      },
      {
        id: 'sh3',
        title: 'ハセガワストア 湯川店（ハセスト）',
        description:
          'コンビニに見えて実はコンビニじゃない。函館ローカルの「ハセスト」こと長谷川ストア。名物は店内で焼いてくれる「やきとり弁当」。タレか塩かを選び、店員さんが串を抜いてご飯に乗せてくれるスタイルが函館流。',
        category: 'food',
        location: {
          lat: 41.8009,
          lng: 140.7665,
          address: '北海道函館市湯川町2-19-11',
          area: '湯川温泉周辺',
        },
        imageUrl:
          'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
        registeredBy: '松浦',
        registeredAt: '2024-06-15',
        tags: ['やきとり弁当', 'ハセスト', '函館名物', 'テイクアウト'],
        bestTime: '11:00〜14:00',
      },
      {
        id: 'sh4',
        title: '函館駅前・屋台村「大門横丁」',
        description:
          '函館駅から徒歩5分、地元民が夜に集う屋台横丁。20軒以上の小さな店が肩を並べ、ザンギ（北海道流唐揚げ）、海鮮焼き、おでんなどを一度に楽しめる。観光客はほぼゼロ、地元感満載の雰囲気が最高。',
        category: 'food',
        location: { lat: 41.772, lng: 140.726, address: '北海道函館市松風町7', area: '函館駅前' },
        imageUrl:
          'https://images.pexels.com/photos/1581554/pexels-photo-1581554.jpeg?auto=compress&cs=tinysrgb&w=800',
        registeredBy: '松浦',
        registeredAt: '2024-06-15',
        tags: ['屋台', 'ザンギ', '夜', '地元民', '横丁'],
        bestTime: '18:00〜22:00',
        seasonalNote: '夏（7〜8月）は外席も出て特に賑わう',
      },
      {
        id: 'sh5',
        title: '五稜郭タワー近く「ゴリョーカク焼きそば・山椒堂」',
        description:
          '地元の学生と地元民しか知らない焼きそば専門店。メニューは焼きそば一本のみ。玉ねぎとキャベツたっぷりの太麺ソース焼きそば。持ち帰りも可。外見は民家そのもので、看板も小さく見逃し注意。',
        category: 'food',
        location: {
          lat: 41.7972,
          lng: 140.7567,
          address: '北海道函館市五稜郭町25',
          area: '五稜郭',
        },
        imageUrl:
          'https://images.pexels.com/photos/1251198/pexels-photo-1251198.jpeg?auto=compress&cs=tinysrgb&w=800',
        registeredBy: '松浦',
        registeredAt: '2024-06-15',
        tags: ['焼きそば', '五稜郭', '穴場', '学生'],
        bestTime: '11:30〜14:00（午後売り切れることあり）',
      },
    ],
    missions: [
      {
        id: 'mh1',
        order: 1,
        title: '朝市横丁の「路地裏一杯」をクリア',
        description:
          '函館朝市のどんぶり横丁に入り、正面の賑やかなエリアではなく「ひとつ奥の路地」を進め。塩ラーメンの暖簾を見つけたら、一杯食べてその感想を記録しよう。注文は「塩ラーメン」一択でOK。',
        hint: '朝市の正面入口から入り、右手の路地をまっすぐ進んだ突き当たり付近。提灯が目印。',
        imageRequired: true,
      },
      {
        id: 'mh2',
        order: 2,
        title: 'ラッキーピエロで「チャイチキ」を注文',
        description:
          'ベイエリアのラッキーピエロ本店へ。店内の内装を観察しながら、必ず「チャイニーズチキンバーガー（チャイチキ）」を注文すること。他のメニューでは不正解！バーガーの写真を撮ってチェックイン。',
        hint: '壁一面の飾りつけに圧倒されるけど、まず注文カウンターを探そう。行列は早めに並ぶのが吉。',
        imageRequired: true,
      },
      {
        id: 'mh3',
        order: 3,
        title: 'ハセストでやきとり弁当を買う',
        description:
          '湯川のハセガワストアへ。レジ横のグリルコーナーで「やきとり弁当」を注文。タレか塩かの選択を迫られる（どちらでもOK）。弁当の箱に書かれた文字をよく見ておこう。',
        hint: 'コンビニのような外観だが、入ったら香ばしい匂いがすれば正解。',
        imageRequired: true,
      },
      {
        id: 'mh4',
        order: 4,
        title: '大門横丁でザンギを食す',
        description:
          '函館駅前の屋台横丁「大門横丁」へ。どの店でもいいので「ザンギ」を注文し、1串または1皿を食べきること。地元の人に「おすすめはどこですか？」と聞いてみるのも歓迎。',
        hint: '最初の一軒目に入りがち。でも少し奥まで歩いてみると、ちょっとユニークな店がある。',
        imageRequired: false,
      },
      {
        id: 'mh5',
        order: 5,
        title: '山椒堂の焼きそばでフィニッシュ',
        description:
          '五稜郭タワー近くの焼きそば専門店を探し当てよう。看板が小さく地図が頼りにならない難所。見つけたら「焼きそば」をひとつ注文し、完食すればクエスト達成！',
        hint: '民家の壁に小さな木の看板がある。近くの商店街の人に聞くのが最短ルート。',
        imageRequired: true,
      },
    ],
    reviews: [
      {
        id: 'rh1',
        userId: 'uh1',
        userName: '旅人コウジ（札幌から日帰り）',
        rating: 5,
        comment:
          '全5店舗を1日で制覇しました！朝6時に朝市スタートが正解。チャイチキは思ってた3倍うまかった。ハセストのやきとり弁当はタレで正解（地元のおじさんに教えてもらった）。大門横丁のザンギは3軒食べ比べしてしまいました。山椒堂は本当に見つけにくくて30分さまよいました笑',
        createdAt: '2024-06-22',
        aiSummary:
          '全体的な満足度が非常に高い。山椒堂のナビ難易度が高評価・低評価の両方に影響しているため、ヒントの強化を推奨。',
      },
      {
        id: 'rh2',
        userId: 'uh2',
        userName: '函館在住・ミキ',
        rating: 5,
        comment:
          'これ作ったの松浦さんですか？！地元民として「よく知ってるな」って感動しました。ハセストはわかるとして、山椒堂まで入れてるのはガチ勢すぎる。観光客の友達に送ります！',
        createdAt: '2024-06-20',
      },
      {
        id: 'rh3',
        userId: 'uh3',
        userName: 'バックパッカーのアン',
        rating: 4,
        comment:
          'すごくよかった！ただ大門横丁は夜限定なので、日帰りだと時間配分が難しかった。ランチ〜夕方プランと、朝から夜までプランを分けてくれるとなお嬉しい。',
        createdAt: '2024-06-18',
        aiSummary:
          '時間帯の問題が複数レビューで指摘されている。営業時間ガイドを各ミッションに追加すると離脱率が下がる可能性あり。',
      },
    ],
  },
  {
    id: 'q1',
    title: '夕暮れの絶景スポット巡り',
    shortDescription: '地元だけが知る、夕焼けが美しい3つの秘密スポットを巡ろう',
    description:
      '観光ガイドには載っていない、地元の人だけが知る夕暮れスポットを巡るクエスト。夕方17時〜19時の間に挑戦することで、息をのむような景色に出会えます。カメラを持って出発しましょう！',
    difficulty: 'easy',
    category: 'nature',
    estimatedTime: '約2時間',
    distance: '3.5km',
    points: 150,
    thumbnailUrl:
      'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=800',
    coverImageUrl:
      'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=1200',
    completions: 342,
    rating: 4.8,
    reviewCount: 89,
    isNew: false,
    isFeatured: true,
    createdBy: '地元探検家・田中',
    createdAt: '2024-03-15',
    tags: ['夕焼け', '写真スポット', '散歩', '無料'],
    aiInsight:
      'レビュー分析によると、週末の日没30分前に訪問したユーザーの満足度が最も高い傾向があります。',
    spots: [
      {
        id: 's1',
        title: '河川敷の夕焼けデッキ',
        description:
          '誰も知らない河川敷の小高い場所。西側が開けており、オレンジ色に染まる空が一面に広がります。',
        category: 'nature',
        location: { lat: 35.6762, lng: 139.6503, address: '東京都世田谷区', area: '世田谷' },
        imageUrl:
          'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=800',
        registeredBy: '田中さん',
        registeredAt: '2024-03-15',
        tags: ['夕焼け', '河川'],
        bestTime: '日没30分前〜日没後15分',
      },
      {
        id: 's2',
        title: '隠れ桜並木',
        description:
          '住宅街に忽然と現れる短い桜並木。夕日に照らされた桜が幻想的な雰囲気を醸し出します。',
        category: 'nature',
        location: { lat: 35.6774, lng: 139.6512, address: '東京都世田谷区', area: '世田谷' },
        imageUrl:
          'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800',
        registeredBy: '田中さん',
        registeredAt: '2024-03-15',
        tags: ['桜', '散歩道'],
        bestTime: '17:00〜19:00',
        seasonalNote: '春（3月下旬〜4月上旬）が特におすすめ',
      },
    ],
    missions: [
      {
        id: 'm1',
        order: 1,
        title: 'スタート地点に集合',
        description:
          '河川敷入口の看板を見つけてスタートしよう。看板の前で写真を撮ってチェックイン！',
        imageRequired: true,
      },
      {
        id: 'm2',
        order: 2,
        title: '夕焼けデッキを発見',
        description:
          '堤防沿いを北に歩き、小高い丘のようになっているスポットを探せ。ヒント：ベンチが2つ並んでいます。',
        hint: '正規ルートから少し外れた遊歩道の分岐を探してみて！',
        imageRequired: true,
      },
      {
        id: 'm3',
        order: 3,
        title: '夕焼け写真を撮影',
        description: '日没の瞬間を逃さず、最高の一枚を撮影しよう！',
        imageRequired: true,
      },
    ],
    reviews: [
      {
        id: 'r1',
        userId: 'u1',
        userName: '旅人アヤ',
        rating: 5,
        comment:
          '本当に最高の夕焼けでした！地図通りに行ったら迷子になりかけたけど、ヒントのおかげで見つけられました。また来たい！',
        createdAt: '2024-05-20',
        aiSummary: 'ナビゲーションの改善余地あり。景観への満足度は非常に高い。',
      },
      {
        id: 'r2',
        userId: 'u2',
        userName: 'カメラマン鈴木',
        rating: 5,
        comment: '写真家として、この光の加減は格別です。PLフィルター持参をおすすめします。',
        createdAt: '2024-05-18',
      },
    ],
  },
  {
    id: 'q2',
    title: '昭和レトロ商店街の宝探し',
    shortDescription: '時が止まったような商店街で、昭和の面影を探すノスタルジーの旅',
    description:
      'チェーン店が立ち並ぶ現代の街並みの中に、時が止まったかのような昭和レトロな商店街が残っています。老舗の名店を訪ね歩きながら、隠された「宝」を探しましょう。',
    difficulty: 'easy',
    category: 'history',
    estimatedTime: '約3時間',
    distance: '2km',
    points: 200,
    thumbnailUrl:
      'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=800',
    coverImageUrl:
      'https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg?auto=compress&cs=tinysrgb&w=1200',
    completions: 215,
    rating: 4.6,
    reviewCount: 54,
    isNew: true,
    isFeatured: false,
    createdBy: '歴史研究家・佐藤',
    createdAt: '2024-06-01',
    tags: ['昭和', '食べ歩き', '写真', '穴場'],
    aiInsight:
      'フード系のミッションで満足度が急上昇。飲食スポットを増やすことでクエストの人気がさらに上がる可能性があります。',
    spots: [],
    missions: [
      {
        id: 'm1',
        order: 1,
        title: '昭和の看板を3つ見つけよう',
        description: '商店街を歩き、手書きや昔ながらのデザインの看板を3つ見つけて写真に収めよう。',
        imageRequired: true,
      },
      {
        id: 'm2',
        order: 2,
        title: '創業50年以上の老舗を発見',
        description: '看板や店先の案内から、創業年を見つけて50年以上の歴史を持つお店を探せ！',
        imageRequired: false,
      },
    ],
    reviews: [
      {
        id: 'r1',
        userId: 'u3',
        userName: '散歩好きケン',
        rating: 4,
        comment: '懐かしい雰囲気で癒されました。コロッケが絶品でした！',
        createdAt: '2024-06-10',
      },
    ],
  },
  {
    id: 'q3',
    title: '深夜の光アート散歩',
    shortDescription: '夜だけに現れる幻想的な光のアートを求めて街を歩く夜間限定クエスト',
    description:
      '日が暮れた後、街の至る所に隠された光のアートが輝き始めます。街灯の反射、ネオンの断片、自然光が作り出す偶然の芸術。夜のまちを探偵のように歩きましょう。',
    difficulty: 'medium',
    category: 'art',
    estimatedTime: '約2.5時間',
    distance: '4km',
    points: 300,
    thumbnailUrl:
      'https://images.pexels.com/photos/1486222/pexels-photo-1486222.jpeg?auto=compress&cs=tinysrgb&w=800',
    coverImageUrl:
      'https://images.pexels.com/photos/1486222/pexels-photo-1486222.jpeg?auto=compress&cs=tinysrgb&w=1200',
    completions: 128,
    rating: 4.9,
    reviewCount: 41,
    isNew: true,
    isFeatured: true,
    createdBy: '写真家・山本',
    createdAt: '2024-06-10',
    tags: ['夜景', 'アート', '写真', '大人向け'],
    spots: [],
    missions: [],
    reviews: [],
  },
  {
    id: 'q4',
    title: '学生街のB級グルメ制覇',
    shortDescription: '地元大学生が通う激安・激うまグルメスポットを5店舗制覇せよ！',
    description:
      '観光客には知られていない、地元大学生たちが愛する本当においしい店を巡ります。インスタ映えより本物の味。学生街のソウルフードを堪能しよう！',
    difficulty: 'easy',
    category: 'food',
    estimatedTime: '約4時間',
    distance: '1.5km',
    points: 250,
    thumbnailUrl:
      'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=800',
    coverImageUrl:
      'https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=1200',
    completions: 489,
    rating: 4.7,
    reviewCount: 132,
    isNew: false,
    isFeatured: true,
    createdBy: '大学生グルメ部',
    createdAt: '2024-02-20',
    tags: ['グルメ', '安い', '学生街', 'ランチ'],
    spots: [],
    missions: [],
    reviews: [],
  },
  {
    id: 'q5',
    title: '山岳見晴らし台チャレンジ',
    shortDescription: '体力自慢向け！登った先に広がる絶景パノラマを目指す本格ハイキングクエスト',
    description:
      '片道2時間のハイキングコース。途中には複数の隠されたチェックポイントが存在します。頂上からの360度パノラマは、努力した者だけに与えられる報酬です。',
    difficulty: 'hard',
    category: 'nature',
    estimatedTime: '約5時間',
    distance: '12km',
    points: 500,
    thumbnailUrl:
      'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=800',
    coverImageUrl:
      'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=1200',
    completions: 76,
    rating: 4.9,
    reviewCount: 28,
    isNew: false,
    isFeatured: false,
    createdBy: '山岳ガイド・伊藤',
    createdAt: '2024-01-10',
    tags: ['ハイキング', '絶景', '運動', '上級者'],
    spots: [],
    missions: [],
    reviews: [],
  },
  {
    id: 'q6',
    title: '春限定・秘密の桜トンネル',
    shortDescription: '地元の人しか知らない、圧巻の桜トンネルへ続く隠し道を探せ',
    description:
      '毎年3月末〜4月初旬だけ現れる奇跡の桜トンネル。住宅街の路地を抜けた先に突然広がるこの絶景は、SNSにもほとんど載っていない純粋な穴場です。',
    difficulty: 'medium',
    category: 'seasonal',
    estimatedTime: '約1.5時間',
    distance: '2.5km',
    points: 350,
    thumbnailUrl:
      'https://images.pexels.com/photos/2070975/pexels-photo-2070975.jpeg?auto=compress&cs=tinysrgb&w=800',
    coverImageUrl:
      'https://images.pexels.com/photos/2070975/pexels-photo-2070975.jpeg?auto=compress&cs=tinysrgb&w=1200',
    completions: 203,
    rating: 5.0,
    reviewCount: 67,
    isNew: false,
    isFeatured: false,
    createdBy: '地元住民・木村',
    createdAt: '2024-03-01',
    tags: ['桜', '季節限定', '写真', '穴場'],
    spots: [],
    missions: [],
    reviews: [],
  },
];

export const MOCK_BADGES: Badge[] = [
  {
    id: 'b1',
    name: '初めての一歩',
    description: '最初のクエストを完了した',
    icon: 'footprints',
    rarity: 'common',
    earnedAt: '2024-04-01',
  },
  {
    id: 'b2',
    name: '夕焼けハンター',
    description: '夕暮れ系クエストを3つ完了した',
    icon: 'sunset',
    rarity: 'rare',
    earnedAt: '2024-05-15',
  },
  {
    id: 'b3',
    name: 'グルメ探偵',
    description: '食べ物系クエストを5つ完了した',
    icon: 'utensils',
    rarity: 'rare',
    earnedAt: '2024-06-01',
  },
  {
    id: 'b4',
    name: '地域の語り部',
    description: '自分でスポットを3つ登録した',
    icon: 'map-pin',
    rarity: 'epic',
    earnedAt: '2024-06-10',
  },
  {
    id: 'b5',
    name: '冒険王',
    description: 'すべての難易度のクエストを制覇',
    icon: 'crown',
    rarity: 'legendary',
    progress: 2,
    maxProgress: 3,
  },
  {
    id: 'b6',
    name: '桜の守り人',
    description: '季節限定クエストを完了した',
    icon: 'flower',
    rarity: 'rare',
    progress: 0,
    maxProgress: 1,
  },
];

export const MOCK_USER: UserProfile = {
  id: 'user_demo',
  name: 'アドベンチャー太郎',
  bio: '週末は必ず新しいスポットを探しています。グルメと写真が大好き！',
  level: 12,
  xp: 2340,
  nextLevelXp: 3000,
  totalPoints: 4250,
  completedQuests: 8,
  registeredSpots: 3,
  badges: MOCK_BADGES,
  recentActivity: [
    {
      id: 'a1',
      type: 'completed',
      title: '夕暮れの絶景スポット巡り',
      subtitle: '150ポイント獲得',
      timestamp: '2時間前',
      iconType: 'nature',
    },
    {
      id: 'a2',
      type: 'badge',
      title: 'バッジ「夕焼けハンター」を獲得！',
      subtitle: 'レアバッジ',
      timestamp: '2時間前',
      iconType: 'badge',
    },
    {
      id: 'a3',
      type: 'registered',
      title: '新スポット「秘密の展望台」を登録',
      subtitle: 'コミュニティに貢献',
      timestamp: '昨日',
      iconType: 'nature',
    },
    {
      id: 'a4',
      type: 'completed',
      title: '学生街のB級グルメ制覇',
      subtitle: '250ポイント獲得',
      timestamp: '3日前',
      iconType: 'food',
    },
    {
      id: 'a5',
      type: 'reviewed',
      title: '「昭和レトロ商店街の宝探し」をレビュー',
      subtitle: '★4.0',
      timestamp: '5日前',
      iconType: 'review',
    },
  ],
};

export const CATEGORY_LABELS: Record<string, string> = {
  all: 'すべて',
  nature: '自然・景色',
  food: 'グルメ',
  history: '歴史・文化',
  art: 'アート',
  nightscape: '夜景',
  seasonal: '季節限定',
  urban: '都市探検',
};

export const DIFFICULTY_LABELS: Record<string, string> = {
  all: 'すべて',
  easy: 'かんたん',
  medium: 'ふつう',
  hard: 'むずかしい',
};

export const AREA_OPTIONS = [
  'すべて',
  '新宿',
  '渋谷',
  '世田谷',
  '中野',
  '杉並',
  '練馬',
  '豊島',
  '文京',
  '台東',
];
