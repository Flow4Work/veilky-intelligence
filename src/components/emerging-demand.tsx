'use client';

import type { CSSProperties } from 'react';
import { useApp } from './context';
import overview from './home-profit-style.module.css';
import styles from './emerging-demand.module.css';
import trends from '../../public/data/developer-trends.json';

type DemandField = { id: string; query: string; ko: string; prev: number; last: number; growth: number };
type Localized = { en: string; ko: string };
type Priority = {
 id: string;
 label: Localized;
 action: Localized;
 search?: { prior: number; recent: number; month: string; url: string };
};
type DemandPanel = {
 fields: DemandField[];
 source?: string;
 sourceUrl?: string;
 window?: { prev: string[]; last: string[] };
 title?: Localized;
 priorities?: Priority[];
};

const { fields, source, sourceUrl, window: period, title, priorities }: DemandPanel = trends;
const maxValue = Math.max(1, ...fields.flatMap(({ prev, last }) => [prev, last]));

function formatGrowth(growth: number) {
 return `+${Math.round(growth)}%`;
}

export function EmergingDemand() {
 const { lang } = useApp();
 const ko = lang === 'ko';
 const chartReady = fields.length === 5 && source && sourceUrl && title && period?.last[1] &&
  fields.every(({ prev, last, growth }) => [prev, last, growth].every(Number.isFinite) && prev > 0 && last > prev && growth >= 50);
 if (!chartReady) {
  if (!title || priorities?.length !== 5) return null;
  return (
   <section className={`${overview.card} ${styles.card}`} data-emerging-demand data-market-priorities>
    <header className={`${overview.head} ${styles.heading}`}>
     <h2 id="emerging-demand-heading">{title[lang]}</h2>
    </header>
    <ul className={styles.priorityList} aria-labelledby="emerging-demand-heading">
     {priorities.map(({ id, label, action, search }) => (
      <li key={id}>
       <div className={styles.priorityHeading}>
        <strong>{label[lang]}</strong>
        {search && search.prior > 0 && search.recent > search.prior && (
         <a className={styles.change} href={search.url} target="_blank" rel="noreferrer"
          aria-label={`${label[lang]} · ${search.month} · Google Trends ${formatGrowth((search.recent / search.prior - 1) * 100)}`}>
          {formatGrowth((search.recent / search.prior - 1) * 100)}
         </a>
        )}
       </div>
       <span>{action[lang]}</span>
      </li>
     ))}
    </ul>
   </section>
  );
 }
 const earlier = ko ? '직전 30일' : 'Previous 30 days';
 const recent = ko ? '최근 30일' : 'Last 30 days';

 return (
  <section className={`${overview.card} ${styles.card}`} data-emerging-demand data-growth-summary>
   <header className={styles.header}>
    <div className={`${overview.head} ${styles.heading}`}>
     <h2 id="emerging-demand-heading">{ko ? title.ko : title.en}</h2>
    </div>
    <div className={`${overview.summaryMeta} ${styles.source}`}>
     <a className={overview.summarySource} href={sourceUrl} target="_blank" rel="noreferrer">{source}</a>
     <time className={overview.period} dateTime={period.last[1].slice(0, 7)}>{period.last[1].slice(0, 7).replace('-', '.')}</time>
    </div>
    <div className={styles.legend}>
     <span className={styles.earlier}>{ko ? earlier : 'Prior 30d'}</span>
     <span className={styles.recent}>{ko ? recent : 'Last 30d'}</span>
    </div>
   </header>
   <figure className={styles.chart} aria-labelledby="emerging-demand-heading" style={{ '--chart-columns': fields.length } as CSSProperties}>
    <div className={styles.plot} aria-hidden="true">
     {fields.map(field => (
      <div className={styles.pair} key={field.id}>
       {([
        { value: field.prev, color: styles.earlier, label: earlier },
        { value: field.last, color: styles.recent, label: recent },
       ]).map(({ value, color, label }) => (
        <div
         key={label}
         className={`${styles.bar} ${color}`}
         title={`${ko ? field.ko : field.query} · ${label}: ${value}`}
         style={{ height: `max(2px, ${value / maxValue * 100}%)` }}
        >
         <span>{value}</span>
        </div>
       ))}
      </div>
     ))}
    </div>
    <ul className={styles.labels} role="list">
     {fields.map(field => {
      const growth = formatGrowth(field.growth);
      const name = ko ? field.ko : field.query;

      return (
       <li key={field.id} aria-label={`${name}, ${earlier}: ${field.prev}, ${recent}: ${field.last}, ${growth}`}>
        <span className={styles.category}>{name}</span>
        <span className={styles.change}>{growth}</span>
       </li>
      );
     })}
    </ul>
   </figure>
  </section>
 );
}
