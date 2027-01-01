'use client';

import { useId } from 'react';
import competition from '../../public/data/pm-competition.json';

type BenchmarkStatus = 'yes' | 'partial' | 'no';
type Benchmark = { columns: { id: string; name: string; own?: boolean; short?: boolean }[]; rows: { id: string; label: string; labelKo: string; statuses: BenchmarkStatus[] }[] };
import styles from './home-product-benchmark.module.css';
import shared from './home-profit-style.module.css';

// Overview top-right card (PM and Growth factories alike): the 6127 Product Benchmark slide only —
// "what larger direct competitors offer on top of this company", one glance. No pager, no second slide.
// User 2026-12-30 (6149 HUD): the 2 / 2 demand-bars slide repeated the top-middle Emerging Demand card
// keyword for keyword ("지금 중앙 영역과 우측 상단의 2번째꺼가 동일합니다. 우측 상단은 1번만 하게 하고 없앱니다.").
// The benchmark card is ONE slide everywhere; never re-add a demand slide here.
// Same mapping as the 6127 lib: a cell is yes / partial when the evidence says so, anything else reads as "no".
const benchmarkData: Benchmark = {
  columns: competition.benchmark.columns,
  rows: competition.benchmark.rows.map(({ id, label, labelKo, cells }) => {
    const rowCells: Record<string, { v: string }> = cells;
    return { id, label, labelKo, statuses: competition.benchmark.columns.map((column): BenchmarkStatus => {
      const value = rowCells[column.id]?.v;
      return value === 'yes' || value === 'partial' ? value : 'no';
    }) };
  }),
};

const marks: Record<BenchmarkStatus, { symbol: string; en: string; ko: string }> = {
  yes: { symbol: '✓', en: 'Supported', ko: '지원' },
  partial: { symbol: '◐', en: 'Partial', ko: '일부 지원' },
  no: { symbol: '–', en: 'Unavailable', ko: '미지원' },
};

function BenchmarkMatrix({ ko, data, titleId }: { ko: boolean; data: Benchmark; titleId: string }) {
  return (
    <div className={styles.benchmark} data-pm-benchmark>
      <table className={styles.table} aria-labelledby={titleId}>
        <colgroup>
          <col className={styles.featureColumn} />
          {data.columns.map(column => <col key={column.id} className={column.short ? styles.shortColumn : undefined} />)}
        </colgroup>
        <thead>
          <tr>
            <th scope="col" className={styles.feature}><span className="sr-only">{ko ? '기능' : 'Feature'}</span></th>
            {data.columns.map(column => (
              <th scope="col" key={column.id} data-own={column.own || undefined}>
                {column.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map(row => (
            <tr key={row.id}>
              <th scope="row" className={styles.feature}>{ko ? row.labelKo : row.label}</th>
              {data.columns.map((column, index) => {
                const status = row.statuses[index];
                const mark = marks[status];
                return (
                  <td key={column.id} data-own={column.own || undefined}>
                    <span className={styles.mark} data-status={status} aria-hidden="true">{mark.symbol}</span>
                    <span className="sr-only">{ko ? mark.ko : mark.en}</span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className={styles.legend}>
        {Object.entries(marks).map(([status, mark]) => (
          <li key={status}>
            <span className={styles.mark} data-status={status} aria-hidden="true">{mark.symbol}</span>
            {ko ? mark.ko : mark.en}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HomeProductBenchmark({ ko }: { ko: boolean }) {
  const titleId = useId();
  const title = ko ? competition.title.benchmark.ko : competition.title.benchmark.en;

  return (
    <section className={shared.pattern + ' ' + shared.kpiGoal} data-pm-competition aria-label={ko ? '경쟁 포지션' : 'Competitive position'}>
      <header className={shared.patternHead}>
        <h2 id={titleId}>{title}</h2>
      </header>
      <div className={styles.panels}>
        <div className={styles.panel}>
          <BenchmarkMatrix ko={ko} data={benchmarkData} titleId={titleId} />
        </div>
      </div>
    </section>
  );
}
