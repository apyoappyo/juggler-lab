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

// ツール一覧（アイコン付きのグリッド）。作ったら href にページのURLを入れる
const C = {
  blue: ['#2f80ff', '#1d5fd0'], purple: ['#8e5cff', '#5b34c9'], pink: ['#ff5a78', '#c92a4a'],
  orange: ['#ff9a2e', '#d66b00'], green: ['#22b573', '#13814f'], cyan: ['#22a6e0', '#15779f'],
  magenta: ['#e64fd0', '#a12a91'], gray: ['#4b5563', '#1f2937'], gold: ['#e0b000', '#a37f00'],
};
export const TOOLS = [
  { name: '設定判別', sub: 'BB・RBから設定を推測', icon: '判', color: C.blue, href: '/tools/setting-analyzer', keywords: '設定 判別 推測 ベイズ BB RB' },
  { name: 'ブドウシミュレーター', sub: '差枚から逆算', icon: '葡', color: C.purple, href: null, keywords: 'ブドウ ぶどう 葡萄 差枚 逆算' },
  { name: '実機シミュレーター', sub: '実戦を再現', icon: 'Sim', color: C.pink, href: null, keywords: '実機 シミュレーター シミュレーション 実戦' },
  { name: 'ハマり確率チェッカー', sub: 'そのハマりの珍しさ', icon: 'ハ', color: C.orange, href: null, keywords: 'ハマり 確率 レア 珍しさ' },
  { name: 'RB先行台チェッカー', sub: 'RB先行・不発台の設定割合', icon: 'RB', color: C.magenta, href: null, keywords: 'レギュラー RB 先行 当たってない 設定 割合' },
  { name: '機種スペック表', sub: '全機種の確率一覧', icon: '表', color: C.cyan, href: null, keywords: 'スペック 確率 一覧 機種' },
  { name: '統計シミュレーション表', sub: '長期収支の分布', icon: '統', color: C.green, href: null, keywords: '統計 シミュレーション 収支 分布' },
  { name: 'ハマり確率表', sub: '50%・下位1/4・下位1/8ライン', icon: '線', color: C.gold, href: null, keywords: 'ハマり 確率 ライン 下位' },
  { name: 'ハマりG数別確率表', sub: '100G刻み・機種×設定', icon: '100', color: C.orange, href: null, keywords: 'ハマり 100G ゲーム数 確率 設定' },
  { name: '完全攻略ガイド', sub: '機種別のやり方一覧', icon: '完', color: C.gray, href: null, keywords: '完全攻略 やり方 技術介入 ビタ押し' },
  { name: '1000円勝率表', sub: '少額投資で勝てる確率', icon: '¥', color: C.green, href: null, keywords: '1000円 勝率 投資 勝てる 確率' },
  { name: '収支管理', sub: '日々の収支を記録', icon: '収', color: C.blue, href: null, keywords: '収支 管理 記録' },
  { name: '期待値計算', sub: '設定と時間から期待値', icon: 'EV', color: C.purple, href: null, keywords: '期待値 機械割 時給' },
];

// コラム・豆知識（全機種共通）。中身ができたら href を入れる
export const COLUMNS = [
  { title: '台の見分け方', tag: '初心者向け', href: null, keywords: '台 見分け方 高設定 立ち回り' },
  { title: 'リプレイ確率はなぜ全機種同じ？', tag: '初心者向け', href: null, keywords: 'リプレイ 確率 全機種' },
  { title: 'チェリー狙いのやり方とコツ', href: null, keywords: 'チェリー 狙い コツ 技術介入' },
  { title: '完全攻略とは？やり方まとめ', href: null, keywords: '完全攻略 やり方 技術介入' },
  { title: 'レアチェリーとは？', href: null, keywords: 'レアチェリー 中段チェリー' },
  { title: '1枚役とは？', href: null, keywords: '1枚役 一枚役 小役' },
  { title: 'RB確率で見分けやすい機種ランキング', tag: 'ランキング', href: null, keywords: 'レギュラー RB 見分け 機種 ランキング' },
  { title: '低設定でも勝ちやすい機種ランキング', tag: 'ランキング', href: null, keywords: '低設定 勝ちやすい 機種 ランキング 機械割' },
  { title: '設定どおりの数値が出やすい機種ランキング', tag: 'ランキング', href: null, keywords: '設定 数値通り 確率 収束 機種 ランキング' },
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
