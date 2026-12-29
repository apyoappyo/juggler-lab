// トップページの中身（暫定）。ここを書き換えればトップの表示が変わる

// ニュース欄：上の枠に並ぶ更新情報（新しい順）
export const UPDATES = [
  { date: '2026年12月14日', text: '設定判別の結果を円グラフで表示するようになりました。', href: '/tools/setting-analyzer' },
  { date: '2026年11月26日', text: '設定判別に「ホールの設定配分」を追加しました。自分で作った配分も2つまで保存できます。', href: '/tools/setting-analyzer' },
  { date: '2026年11月23日', text: '設定判別の確率データを、65536分母の値で全8機種分そろえました。', href: '/tools/setting-analyzer' },
  { date: '2026年11月15日', text: 'じゃぐらぼを公開しました。', href: null },
];

// ニュース欄：下のカード（画像は仮）
export const NEWS_CARDS = [
  { title: '設定判別ツールの使い方と、結果の見方', date: '準備中', tag: '使い方', href: null },
  { title: 'ホールの設定配分って何？ 判別結果はどう変わる？', date: '準備中', tag: 'コラム', href: null },
];

// ツール一覧（アイコン付きの2列グリッド）
export const TOOLS = [
  { name: '設定判別', icon: '判', color: ['#2f80ff', '#1d5fd0'], href: '/tools/setting-analyzer', keywords: '設定 判別 推測 ベイズ BB RB' },
  { name: 'ハマり確率チェッカー', icon: 'ハ', color: ['#8e5cff', '#5b34c9'], href: null, keywords: 'ハマり 確率' },
  { name: '期待値計算', icon: '¥', color: ['#22b573', '#13814f'], href: null, keywords: '期待値 収支 機械割' },
  { name: '収支管理', icon: '収', color: ['#ff9a2e', '#d66b00'], href: null, keywords: '収支 管理 記録' },
  { name: '確率シミュレーター', icon: 'Sim', color: ['#ff5a78', '#c92a4a'], href: null, keywords: 'シミュレーター シミュレーション 確率' },
  { name: '機種スペック一覧', icon: '表', color: ['#22a6e0', '#15779f'], href: null, keywords: 'スペック 確率 一覧 機種' },
];

// 機種ごとのコラム・豆知識（暫定の見出し。中身ができたら href を入れる）
const COLUMN_TEMPLATE = ['設定判別のポイント', '設定差のある要素まとめ', '知っておきたい豆知識'];
const M = (name, icon, color, keywords) => ({
  name, icon, color, keywords,
  items: COLUMN_TEMPLATE.map(t => ({ title: t, href: null })),
});
export const MACHINE_COLUMNS = [
  M('アイムジャグラーシリーズ', 'IM', ['#ff5a78', '#c92a4a'], 'アイム ネオアイム'),
  M('マイジャグラーシリーズ', 'MY', ['#2f80ff', '#1d5fd0'], 'マイジャグ マイジャグラー'),
  M('ゴーゴージャグラー3', 'GO', ['#ff9a2e', '#d66b00'], 'ゴーゴー'),
  M('ミスタージャグラー', 'MR', ['#4b5563', '#1f2937'], 'ミスター'),
  M('ファンキージャグラー2', 'FK', ['#e64fd0', '#a12a91'], 'ファンキー'),
  M('ウルトラミラクルジャグラー', 'UM', ['#22a6e0', '#15779f'], 'ウルトラミラクル ウルミラ'),
  M('ジャグラーガールズSS', 'GS', ['#ff7eb6', '#d94f8c'], 'ガールズ'),
  M('ハッピージャグラーⅤⅢ', 'HP', ['#22b573', '#13814f'], 'ハッピー'),
];
