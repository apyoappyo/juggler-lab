import './globals.css';

export const metadata = {
  title: 'じゃぐらぼ - ジャグラー徹底攻略',
  description: 'ジャグラーシリーズの設定判別・期待値計算などの攻略ツール集',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>
        {/* ヘッダー（仮のタイトル。画像ができたら差し替える） */}
        <header className="site-hero">
          <a href="/" className="hero-banner" aria-label="じゃぐらぼ トップへ">
            <div className="hero-banner-inner">
              <div className="hero-title">じゃぐらぼ</div>
              <div className="hero-sub">ジャグラー徹底攻略 — 設定判別・期待値・立ち回り</div>
            </div>
          </a>
        </header>
        <main className="site-main">{children}</main>
        {/* PCの左右の空きスペース用の広告枠（画面が広いときだけ表示） */}
        <aside className="side-ad side-ad-left" aria-label="スポンサーリンク">広告枠<br />160×600</aside>
        <aside className="side-ad side-ad-right" aria-label="スポンサーリンク">広告枠<br />160×600</aside>
        <footer className="site-footer">
          <div>© 2026 じゃぐらぼ | <a href="#">運営情報</a> | <a href="#">プライバシーポリシー</a> | <a href="#">お問い合わせ</a></div>
        </footer>
      </body>
    </html>
  );
}
