'use client';
import { useState } from 'react';
import AppIcon from './AppIcon';
import { UPDATES, NEWS_CARDS, TOOLS, MACHINE_COLUMNS } from '@/data/home';

const norm = (s) => s.toLowerCase().replace(/\s+/g, '');

export default function HomeSections() {
  const [q, setQ] = useState('');
  const [scope, setScope] = useState('all'); // 'all' | 'machine'
  const query = norm(q);
  const hit = (...texts) => !query || texts.some(t => norm(t).includes(query));

  const tools = scope === 'machine' ? [] : TOOLS.filter(t => hit(t.name, t.keywords));
  const machines = MACHINE_COLUMNS
    .map(m => {
      const machineHit = hit(m.name, m.keywords);
      return { ...m, items: machineHit ? m.items : m.items.filter(it => hit(it.title)) };
    })
    .filter(m => m.items.length > 0);
  const nothing = query && tools.length === 0 && machines.length === 0;

  return (
    <>
      {/* ニュース欄（暫定） */}
      <section className="home-news">
        <div className="band-inner">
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
          </div>
          <div className="news-more"><span>ニュースをもっと見る ▶</span></div>
        </div>
      </section>

      {/* 広告スペース */}
      <section className="ad-band" aria-label="スポンサーリンク">
        <div className="ad-band-label">スポンサーリンク</div>
        <div className="ad-slot">広告枠（300×250）</div>
      </section>

      {/* 検索バー */}
      <section className="home-search">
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
      </section>

      {nothing && <div className="band-inner search-empty">「{q}」に一致するものは見つかりませんでした</div>}

      {/* ツール一覧 */}
      {tools.length > 0 && (
        <section className="home-tools">
          <div className="band-inner">
            <ul className="tool-icons">
              {tools.map(t => {
                const inner = (
                  <>
                    <AppIcon text={t.icon} color={t.color} />
                    <span className="tool-icons-name">
                      {t.name}
                      {!t.href && <span className="soon">準備中</span>}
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

      {/* 機種ごとのコラム・豆知識 */}
      {machines.map(m => (
        <section key={m.name} className="home-columns">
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
    </>
  );
}
