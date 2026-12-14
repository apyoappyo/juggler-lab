'use client';
import { usePathname } from 'next/navigation';

const TABS = [
  { href: '/', label: 'トップ', match: p => p === '/' },
  { href: '/tools/setting-analyzer', label: '設定判別', match: p => p.startsWith('/tools/setting-analyzer') },
  { href: '/machines', label: '機種情報', match: p => p.startsWith('/machines') },
  { href: '/guide', label: <>攻略記事・<wbr />コラム</>, match: p => p.startsWith('/guide') },
];

export default function SiteTabs() {
  const path = usePathname() || '/';
  return (
    <nav className="site-tabs" aria-label="サイト内メニュー">
      {TABS.map(t => {
        const active = t.match(path);
        return (
          <a key={t.href} href={t.href} className={`site-tab ${active ? 'active' : ''}`} aria-current={active ? 'page' : undefined}>
            {t.label}
          </a>
        );
      })}
    </nav>
  );
}
