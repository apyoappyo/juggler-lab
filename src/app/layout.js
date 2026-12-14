import './globals.css';
import SiteTabs from '@/components/SiteTabs';

export const metadata = {
  title: 'じゃぐらぼ - ジャグラー徹底攻略',
  description: 'ジャグラーシリーズの設定判別・期待値計算などの攻略ツール集',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>
        <div className="layout">
          {/* 一番上：タイトル枠（仮イラスト） */}
          <a href="/" className="hero-banner" aria-label="じゃぐらぼ トップへ">
            <div className="hero-banner-inner">
              <div className="hero-title">じゃぐらぼ</div>
              <div className="hero-sub">ジャグラー徹底攻略 — 設定判別・期待値・立ち回り</div>
            </div>
          </a>
          <SiteTabs />
          <main className="main">
            {children}
          </main>
        </div>
        <footer className="site-footer">
          <div>© 2026 じゃぐらぼ | <a href="#">運営情報</a> | <a href="#">プライバシーポリシー</a> | <a href="#">お問い合わせ</a></div>
        </footer>
      </body>
    </html>
  );
}
