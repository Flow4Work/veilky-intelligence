'use client';
import {useEffect,useRef,useState} from 'react';
import {X} from 'lucide-react';
import {useApp} from './context';
import shared from './home-dashboard.module.css';
import s from './home-profit-style.module.css';
import {EmergingDemand} from './emerging-demand';
import {HomeSearchDemand} from './home-search-demand';
import {HomeProductBenchmark} from './home-product-benchmark';
import {HomeSearchInterest} from './home-search-interest';
import {HomeReviewList} from './reviews';
import {HomeCompetitorBenchmark} from './home-competitor-benchmark';
import {HomeGrowthChat} from './home-growth-chat';
import snapshot from '../../public/data/growth-performance.json';
export {Activity} from './home-activity';
/* Overview cards (user, 2026-12-26 — same cards as 6125 / 6127): Google Trends demand (top-left), top search terms (top-middle),
   product benchmark + search-demand trends (top-right). The Growth KPI carousel is replaced by the benchmark card. */
export function Home(){
 const {lang,records}=useApp();const ko=lang==='ko',t=(en:string,kr:string)=>ko?kr:en;
 const [d,setD]=useState(snapshot);
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{let live=true;fetch('/data/growth-performance.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(v=>{if(live&&v?.months?.length&&v?.channels?.length)setD(v)}).catch(()=>{});return()=>{live=false}},[]);
 const channels=(d.channels as [string,string,number][]).filter(c=>typeof c[2]==='number'&&Number.isFinite(c[2])&&c[2]>0).sort((a,b)=>Number(b[2])-Number(a[2]));
 const search=Number(channels.find(c=>c[0]==='Search')?.[2]??0);
 const bounce=typeof d.engagement?.bounceRate==='number'&&Number.isFinite(d.engagement?.bounceRate)&&d.engagement.bounceRate>0?d.engagement.bounceRate:null;
 return <div className={shared.home+' '+s.home} data-overview-shell>
 <header className={s.heading}><h1>{t('Growth overview','성장 개요')}</h1></header>
 <div className={s.top} data-overview-grid>
  <EmergingDemand/>
  <HomeSearchDemand ko={ko}/>
  <HomeProductBenchmark ko={ko}/>
 </div>
 <div className={s.bottom}><HomeReviewList/><section className={s.roadmapSlot}><HomeCompetitorBenchmark ko={ko}/></section><HomeGrowthChat search={search} bounce={bounce}/></div>
 <dialog ref={dialog} className={s.dialog} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}><div className={s.dialogHead}><strong>{t('Performance details','성장 실적 상세')}</strong><button aria-label={t('Close','닫기')} onClick={()=>dialog.current?.close()}><X size={19}/></button></div><HomeSearchInterest records={records} lang={lang}/></dialog>
 </div>;
}
