'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { loadMachines } from '@/lib/loadMachines';
import HallDistribution, { DEFAULT_WEIGHTS, STEPS, S_COLORS, presetName } from './HallDistribution';
import Collapsible from './Collapsible';
import SettingPie from './SettingPie';
import { useCustomPresets } from '@/lib/customPresets';

function logFactorial(n) {
  if (n <= 1) return 0;
  let r = 0;
  for (let i = 2; i <= n; i++) r += Math.log(i);
  return r;
}

function logBinomialPMF(k, n, p) {
  if (p <= 0) return k === 0 ? 0 : -Infinity;
  if (p >= 1) return k === n ? 0 : -Infinity;
  return logFactorial(n) - logFactorial(k) - logFactorial(n - k)
    + k * Math.log(p) + (n - k) * Math.log(1 - p);
}

// 設定ごとの「この結果になるありえる度（対数）」を出して、合計100%に直す
//   1ゲームの結果を BB / RB / ぶどう / 単独チェリー / その他 に分ける（多項分布）
//   重複チェリーは「ボーナスのうち何回チェリー付きだったか」として別に数える（二重カウントしない）
//   単独・重複の確率がまだないときは、暫定で「チェリー合算」の確率を使う
//   weights＝ホールの設定配分（60分割、合計60）＝事前確率
const safeLog = (x) => (x > 0 ? Math.log(x) : -Infinity);

export function cherryMode(m) {
  if (m.pCherrySingle && m.pCherryDup) return 'split';
  if (m.pCherry) return 'total';
  return null;
}

function analyze({ totalG: n, bigCount: b, regCount: r, grape, cherrySingle, cherryDup, m, weights }) {
  const useGrape = grape != null && m.pGrape;
  const mode = (cherrySingle != null || cherryDup != null) ? cherryMode(m) : null;
  const cs = cherrySingle ?? 0, cd = cherryDup ?? 0;
  const logL = [];
  for (let s = 0; s < 6; s++) {
    const pB = m.pBig[s], pR = m.pReg[s];
    const pG = useGrape ? m.pGrape[s] : 0;
    const pCS = mode === 'split' ? m.pCherrySingle[s] : 0;
    const g = useGrape ? grape : 0;
    const c = mode === 'split' ? cs : 0;
    let ll = safeLog(weights[s] / STEPS)  // 0/60の設定は 0%
      + b * Math.log(pB) + r * Math.log(pR)
      + (useGrape ? g * Math.log(pG) : 0)
      + (mode === 'split' ? c * Math.log(pCS) : 0)
      + (n - b - r - g - c) * Math.log(1 - pB - pR - pG - pCS);
    if (mode === 'split') {
      const q = m.pCherryDup[s] / (pB + pR);      // ボーナス1回あたりチェリーが付く確率
      ll += cd * Math.log(q) + (b + r - cd) * Math.log(1 - q);
    } else if (mode === 'total') {
      const pC = m.pCherry[s], k = cs + cd;       // 暫定：単独＋重複の合計を合算確率で評価
      ll += k * Math.log(pC) + (n - k) * Math.log(1 - pC);
    }
    logL.push(ll);
  }
  const maxLL = Math.max(...logL);
  const exps = logL.map(ll => Math.exp(ll - maxLL));
  const total = exps.reduce((a, b2) => a + b2, 0);
  return exps.map(e => e / total);
}

export default function SettingAnalyzer({ showSpecTable = true }) {
  const [machines, setMachines] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [machine, setMachine] = useState('');
  const [totalG, setTotalG] = useState('');
  const [bigCount, setBigCount] = useState('');
  const [regCount, setRegCount] = useState('');
  const [grape, setGrape] = useState('');
  const [cherrySingle, setCherrySingle] = useState('');
  const [cherryDup, setCherryDup] = useState('');
  const [results, setResults] = useState(null);
  const [weights, setWeights] = useState(DEFAULT_WEIGHTS);
  const [customPresets, saveCustomPreset] = useCustomPresets();

  useEffect(() => {
    loadMachines()
      .then(list => { setMachines(list); setMachine(list[0].key); })
      .catch(e => setLoadError(e.message));
  }, []);

  const current = machines?.find(m => m.key === machine);

  const runAnalysis = useCallback(() => {
    const g = parseInt(totalG) || 0;
    const b = parseInt(bigCount) || 0;
    const r = parseInt(regCount) || 0;
    if (g < 100 || b + r === 0) {
      alert('総ゲーム数とボーナス回数を入力してください');
      return;
    }
    if (b + r > g) {
      alert('ボーナス回数が総ゲーム数を超えています');
      return;
    }
    if (!current) return;
    // 任意入力：空欄なら使わない
    const opt = (v) => (String(v).trim() === '' ? null : Math.max(0, parseInt(v) || 0));
    const gr = current.pGrape ? opt(grape) : null;
    const cs = cherryMode(current) ? opt(cherrySingle) : null;
    const cd = cherryMode(current) ? opt(cherryDup) : null;
    if ((gr ?? 0) + (cs ?? 0) + b + r > g) {
      alert('ボーナス・ぶどう・チェリーの合計が総ゲーム数を超えています');
      return;
    }
    if (cd != null && cd > b + r) {
      alert('重複チェリーの回数がボーナス回数（BB＋RB）を超えています');
      return;
    }
    setResults({ totalG: g, bigCount: b, regCount: r, grape: gr, cherrySingle: cs, cherryDup: cd, m: current });
  }, [totalG, bigCount, regCount, grape, cherrySingle, cherryDup, current]);

  // 配分を動かしたら、表示中の結果もその場で計算し直す
  const shown = results && { ...results, posteriors: analyze({ ...results, weights }) };
  const distName = presetName(weights, customPresets);
  const cherryFlat = !!current && cherryMode(current) === 'total' && current.pCherry.every(p => p === current.pCherry[0]);
  const optCount = (distName !== '設定均等' ? 1 : 0)
    + (current?.pGrape && grape !== '' ? 1 : 0)
    + (current && cherryMode(current) && (cherrySingle !== '' || cherryDup !== '') ? 1 : 0);

  const numProps = { type: 'number', inputMode: 'numeric', pattern: '[0-9]*', min: '0' };
  // Enterで次の入力欄へ。最後（総ゲーム数）でEnterを押したら判定する
  const bbRef = useRef(null), rbRef = useRef(null), gRef = useRef(null);
  const enterTo = (next) => (e) => {
    if (e.key !== 'Enter' || e.nativeEvent.isComposing) return;
    e.preventDefault();
    if (next) { next.current?.focus(); next.current?.select(); }
    else { e.currentTarget.blur(); runAnalysis(); }
  };
  const fmtRate = (p) => `1/${(1 / p).toFixed(1)}`;

  if (loadError) {
    return <div className="form-section load-msg error">機種データの読み込みに失敗しました：{loadError}</div>;
  }
  if (!machines) {
    return <div className="form-section load-msg">機種データを読み込み中…</div>;
  }

  return (
    <>
      <div className="form-section">
        <label className="form-label" htmlFor="machine-select">機種</label>
        <select
          id="machine-select"
          className="machine-dropdown"
          value={machine}
          onChange={e => { setMachine(e.target.value); setResults(null); }}
        >
          {machines.map(m => (
            <option key={m.key} value={m.key}>{m.name}</option>
          ))}
        </select>
      </div>

      <div className="form-section">
        <div className="form-label">データ入力</div>
        <div className="input-row">
          <div className="input-group">
            <label>BB回数</label>
            <input {...numProps} ref={bbRef} enterKeyHint="next" onKeyDown={enterTo(rbRef)} placeholder="10" value={bigCount} onChange={e => setBigCount(e.target.value)} />
          </div>
          <div className="input-group">
            <label>RB回数</label>
            <input {...numProps} ref={rbRef} enterKeyHint="next" onKeyDown={enterTo(gRef)} placeholder="8" value={regCount} onChange={e => setRegCount(e.target.value)} />
          </div>
          <div className="input-group input-total">
            <label>総ゲーム数</label>
            <input {...numProps} ref={gRef} enterKeyHint="go" onKeyDown={enterTo(null)} placeholder="3000" value={totalG} onChange={e => setTotalG(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="form-section optional-section">
        <Collapsible title="任意入力" badge={optCount ? `${optCount}件使用中` : '未使用'} badgeActive={optCount > 0} className="opt-outer">
          <div className="opt-inner">
            <Collapsible title="① ホールの設定配分" badge={distName} badgeActive={distName !== '設定均等'}>
              <HallDistribution weights={weights} onChange={setWeights} custom={customPresets} onSaveCustom={saveCustomPreset} />
            </Collapsible>

            <Collapsible title="② ぶどう" badge={!current?.pGrape ? 'データなし' : grape !== '' ? `${grape}回` : '未入力'} badgeActive={!!current?.pGrape && grape !== ''}>
              {current?.pGrape ? (
                <>
                  <div className="input-group opt-input">
                    <label>ぶどう回数</label>
                    <input {...numProps} enterKeyHint="done" placeholder="空欄なら使いません" value={grape} onChange={e => setGrape(e.target.value)} />
                  </div>
                  <p className="opt-hint">取りこぼしなく数えた回数を入れてください。数え漏れがあると低設定寄りに出ます。</p>
                </>
              ) : (
                <p className="opt-hint">この機種は設定ごとのぶどう確率がそろっていないため、まだ使えません。</p>
              )}
            </Collapsible>

            <Collapsible title="③ チェリー（単独・重複）" badge={!cherryMode(current || {}) ? 'データなし' : (cherrySingle !== '' || cherryDup !== '') ? '入力中' : '未入力'} badgeActive={!!cherryMode(current || {}) && (cherrySingle !== '' || cherryDup !== '')}>
              {cherryMode(current || {}) ? (
                <>
                  <div className="input-row">
                    <div className="input-group">
                      <label>単独チェリー</label>
                      <input {...numProps} enterKeyHint="next" placeholder="空欄なら使いません" value={cherrySingle} onChange={e => setCherrySingle(e.target.value)} />
                    </div>
                    <div className="input-group">
                      <label>重複チェリー</label>
                      <input {...numProps} enterKeyHint="done" placeholder="BB・RBと同時" value={cherryDup} onChange={e => setCherryDup(e.target.value)} />
                    </div>
                  </div>
                  <p className="opt-hint">
                    ※ チェリーの確率データは暫定です。
                    {cherryMode(current) === 'total' && '今は単独と重複の合計で計算しています。'}
                    {cherryFlat && 'この機種はチェリーに設定差がない（または未調査の）ため、判定結果は変わりません。'}
                  </p>
                </>
              ) : (
                <p className="opt-hint">この機種はチェリーの確率データがないため、まだ使えません。</p>
              )}
            </Collapsible>
          </div>
        </Collapsible>
      </div>

      <div className="form-section" style={{ borderBottom: 'none' }}>
        <button className="btn-primary" onClick={runAnalysis}>判 定 開 始</button>
      </div>

      {shown && (() => {
        const results = shown;
        const m = results.m;
        const { posteriors } = results;
        const maxProb = Math.max(...posteriors);
        const maxIdx = posteriors.indexOf(maxProb);
        return (
          <div className="result-section" style={{ borderTop: '1px solid var(--border-light)' }}>
            <div className="result-header">
              <div className="result-title">判定結果</div>
              <div className="result-stats">{results.totalG.toLocaleString()}G</div>
            </div>

            {/* 実戦値：BB・RB・合成 */}
            <div className="rate-cards">
              {[
                ['BB', results.bigCount, `${results.bigCount}回`],
                ['RB', results.regCount, `${results.regCount}回`],
                ['合成', results.bigCount + results.regCount, `${results.bigCount + results.regCount}回`],
              ].map(([label, cnt, sub]) => (
                <div key={label} className="rate-card">
                  <div className="rate-label">{label}</div>
                  <div className="rate-value">{cnt ? <><span className="rate-one">1/</span>{(results.totalG / cnt).toFixed(1)}</> : '—'}</div>
                  <div className="rate-sub">{sub}</div>
                </div>
              ))}
            </div>

            <SettingPie posteriors={posteriors} colors={S_COLORS} />

            {/* 判定のひとこと */}
            <div className="verdict-box verdict-simple">
              <div className="verdict-lead">あなたの台は</div>
              <div className="verdict-setting" style={{ color: S_COLORS[maxIdx] }}>設定{maxIdx + 1}</div>
              <div className="verdict-tail">{maxProb >= 0.35 ? 'の可能性が高いです！' : 'の可能性が一番高いです'}</div>
              {(results.totalG < 2000 || maxProb < 0.35) && (
                <div className="verdict-note">
                  {results.totalG < 2000 ? '※ ゲーム数が少ないため、設定推測の信頼度は低いです' : '※ まだ他の設定との差が小さいので、もう少し回すとはっきりします'}
                </div>
              )}
              {(() => {
                const used = [
                  distName !== '設定均等' && `設定配分「${distName}」`,
                  results.grape != null && 'ぶどう',
                  (results.cherrySingle != null || results.cherryDup != null) && 'チェリー',
                ].filter(Boolean);
                return used.length > 0 && <div className="verdict-note">{used.join('・')}も反映しています</div>;
              })()}
            </div>

            {showSpecTable && (
              <table className="spec-table">
                <thead>
                  <tr><th>設定</th><th>BB</th><th>RB</th><th>合成</th></tr>
                </thead>
                <tbody>
                  {[0, 1, 2, 3, 4, 5].map(i => (
                    <tr key={i} className={i === maxIdx ? 'top' : ''}>
                      <td style={{ fontWeight: 700, color: S_COLORS[i] }}>設定{i + 1}</td>
                      <td>{fmtRate(m.pBig[i])}</td>
                      <td>{fmtRate(m.pReg[i])}</td>
                      <td style={{ fontWeight: 700 }}>{fmtRate(m.pBig[i] + m.pReg[i])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        );
      })()}
      {/* 注意書き */}
      <div className="analyzer-disclaimer">
        <p>※このツールの解析結果は正確に設定を解析するものではなく、設定・利益を保証するものではありません。</p>
        <p>※このツールを使用したことによる損失、損害、不利益、その他トラブル等について、当サイトでは一切の責任を負いません。</p>
      </div>
    </>
  );
}
