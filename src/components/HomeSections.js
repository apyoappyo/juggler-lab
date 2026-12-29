'use client';
import { useState } from 'react';
import AppIcon from './AppIcon';
import SettingAnalyzer from './SettingAnalyzer';
import { UPDATES, NEWS_CARDS, TOOLS, COLUMNS, MACHINE_COLUMNS } from '@/data/home';

const norm = (s) => s.toLowerCase().replace(/\s+/g, '');
const slug = (i) => `machine-${i + 1}`;

// 並び順はCSSのグリッドで切り替える
//   スマホ：検索 → 設定判別 → ツール → ニュース → カード → 広告 → 機種コラム
//   PC   ：[設定判別｜検索＋ニュース] → ツール → カード → 広告 → 機種一覧 → 機種コラム
export default function HomeSections() {
  const [q, setQ] = useState('');
  const [scope, setScope] = useState('all'); // 'all' | 'machine'
  const query = norm(q);
  const hit = (...texts) => !query || texts.some(t => norm(t).includes(query));

  const tools = scope === 'machine' ? [] : TOOLS.filter(t => hit(t.name, t.sub || '', t.keywords));
  const machines = MACHINE_COLUMNS
    .map((m, i) => {
      const machineHit = hit(m.name, m.keywords);
      return { ...m, id: slug(i), items: machineHit ? m.items : m.items.filter(it => hit(it.title)) };
    })
    .filter(m => m.items.length > 0);
  const columns = scope === 'machine' ? [] : COLUMNS.filter(c => hit(c.title, c.tag || '', c.keywords));
  const nothing = query && tools.length === 0 && columns.length === 0 && machines.length === 0;

  return (
    <div className="home-grid">
      {/* ニュース（更新情報） */}
      <section className="hg-updates">
        <div className="band-inner">
          <h2 className="sec-head pc-only">お知らせ</h2>
          <div className="news-box">
            <ul className="news-updates">
              {UPDATES.map((u, i) => (
                <li key={i}>
                  <div className="news-updates-date">{u.date}{i === 0 && <span className="new-badge">NEW</span>}</div>
                  <div className="news-updates-text">{u.href ? <a href={u.href}>{u.text}</a> : u.text}</div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ニュース（記事カード） */}
      <section className="hg-cards">
        <div className="band-inner">
          <h2 className="sec-head pc-only">最新ニュース</h2>
          <div className="news-cards">
            {NEWS_CARDS.map((c, i) => {
              const Tag = c.href ? 'a' : 'div';
              return (
                <Tag key={i} className={`news-card ${c.href ? '' : 'disabled'}`} {...(c.href ? { href: c.href } : {})}>
                  <div className="news-card-thumb"><span>{c.tag}</span></div>
                  <div className="news-card-body">
                    <div className="news-card-title">{c.title}</div>
                    <div className="news-card-date">{c.date}</div>
                  </div>
                </Tag>
              );
            })}
            <div className="news-card news-card-more pc-only"><span>ニュースを<br />もっと見る</span></div>
          </div>
          <div className="news-more sp-only"><span>ニュースをもっと見る ▶</span></div>
        </div>
      </section>

      {/* 広告スペース */}
      <section className="hg-ad ad-band" aria-label="スポンサーリンク">
        <div className="ad-band-label">スポンサーリンク</div>
        <div className="ad-slot"><span className="sp-only">広告枠（300×250）</span><span className="pc-only">広告枠（728×90）</span></div>
      </section>

      {/* 検索バー */}
      <section className="hg-search home-search">
        <div className="band-inner home-search-inner">
          <label className="search-field">
            <span className="search-icon" aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder={scope === 'machine' ? '機種名で検索' : 'ツールや機種名で検索'}
              aria-label="サイト内検索"
            />
          </label>
          <button type="button" className={`search-btn ${scope === 'machine' ? 'active' : ''}`} onClick={() => setScope('machine')}>機種</button>
          <button type="button" className={`search-btn ${scope === 'all' ? 'active' : ''}`} onClick={() => setScope('all')}>すべて</button>
        </div>
        {nothing && <div className="band-inner search-empty">「{q}」に一致するものは見つかりませんでした</div>}
      </section>

      {/* 設定判別（トップに常設） */}
      <section className="hg-analyzer">
        <div className="band-inner">
          <div className="main-box featured">
            <div className="main-title">設定判別ツール</div>
            <SettingAnalyzer showSpecTable={false} />
          </div>
        </div>
      </section>

      {/* ツール一覧 */}
      {tools.length > 0 && (
        <section className="hg-tools home-tools">
          <div className="band-inner">
            <h2 className="sec-head pc-only">ツール一覧</h2>
            <ul className="tool-icons">
              {tools.map(t => {
                const inner = (
                  <>
                    <AppIcon text={t.icon} color={t.color} />
                    <span className="tool-icons-name">
                      {t.name}
                      {!t.href && <span className="soon">準備中</span>}
                      {t.sub && <span className="tool-icons-sub">{t.sub}</span>}
                    </span>
                  </>
                );
                return (
                  <li key={t.name}>
                    {t.href
                      ? <a className="tool-icons-item" href={t.href}>{inner}</a>
                      : <div className="tool-icons-item disabled">{inner}</div>}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* コラム・豆知識（全機種共通） */}
      {columns.length > 0 && (
        <section className="hg-columns home-columns">
          <div className="band-inner">
            <h2 className="columns-head">
              <AppIcon text="豆" color={['#22a6e0', '#15779f']} size={44} />
              <span>コラム・豆知識</span>
            </h2>
          </div>
          <ul className="columns-list">
            {columns.map(c => (
              <li key={c.title}>
                {(() => {
                  const body = (
                    <span className="columns-title">
                      {c.tag && <span className={`col-tag ${c.tag === '初心者向け' ? 'beginner' : ''}`}>{c.tag}</span>}
                      {c.title}
                    </span>
                  );
                  return c.href
                    ? <a className="columns-row" href={c.href}>{body}<span className="chev" aria-hidden="true" /></a>
                    : <div className="columns-row disabled">{body}<span className="soon">準備中</span></div>;
                })()}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 機種一覧（PCだけ。ポケ徹の「ソフト別 攻略ページ」にあたる） */}
      {machines.length > 0 && (
        <section className="hg-index pc-only">
          <div className="band-inner">
            <h2 className="sec-head">機種別 コラム・豆知識</h2>
            <ul className="machine-index">
              {machines.map(m => (
                <li key={m.id}>
                  <a className="machine-index-item" href={`#${m.id}`}>
                    <AppIcon text={m.icon} color={m.color} size={44} />
                    <span>{m.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 機種ごとのコラム・豆知識 */}
      <div className="hg-machines">
        {machines.map(m => (
          <section key={m.id} id={m.id} className="home-columns">
            <div className="band-inner">
              <h2 className="columns-head">
                <AppIcon text={m.icon} color={m.color} size={44} />
                <span>{m.name}</span>
              </h2>
            </div>
            <ul className="columns-list">
              {m.items.map(it => (
                <li key={it.title}>
                  {it.href
                    ? <a className="columns-row" href={it.href}><span className="columns-title">{it.title}</span><span className="chev" aria-hidden="true" /></a>
                    : <div className="columns-row disabled"><span className="columns-title">{it.title}</span><span className="soon">準備中</span></div>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
