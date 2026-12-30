'use client';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import {ArrowUp,Check,LoaderCircle} from 'lucide-react';
import {useApp} from './context';
import s from './home-growth-chat.module.css';
type Turn={question:string;displayQuestion?:string;answer?:string;error?:boolean};
export function HomeGrowthChat({search}:{search:number;bounce?:number|null}){
 const {lang}=useApp(),t=(en:string,kr:string)=>lang==='ko'?kr:en;
 const [draft,setDraft]=useState(''),[turns,setTurns]=useState<Turn[]>([]),[busy,setBusy]=useState(false),[selected,setSelected]=useState<string|null>(null),[daily,setDaily]=useState<{en:string;kr:string}|null>(null);
 const scroll=useRef<HTMLDivElement>(null),input=useRef<HTMLInputElement>(null),lock=useRef(false);
 const summaryTitle=t("Leo, here's today's summary.",'Leo, 이건 오늘의 요약입니다.');
 const summaryFallback=t("Leo, I see two product opportunities today.\nVeilky has no traffic history yet (domain registered Oct 2026, Vaneform shows no estimate), while Parakeet AI leads the category at 958.2K monthly visits.\nCandidate-side searches are cooling (ai interview assistant -28.5%, interview copilot -9.1%, ai mock interview -61.2% over 30 days), reviewers say copilot answers repeat the same text whatever résumé they upload, and every plan still requires the user's own OpenAI API key.\nWhich one should we start with today?","Leo, 오늘은 두 가지 제품 기회가 보여요.\nVeilky는 아직 트래픽 이력이 없고(2026년 10월 도메인 등록, Vaneform 추정치 없음), 경쟁 카테고리 선두 Parakeet AI는 월 958.2K 방문이에요.\n지원자 쪽 검색 관심도가 최근 30일 동안 내려갔고(ai interview assistant -28.5%, interview copilot -9.1%, ai mock interview -61.2%), 리뷰어들은 어떤 이력서를 올려도 코파일럿 답변이 같은 말만 반복한다고 해요. 모든 요금제는 여전히 사용자 본인 OpenAI API 키를 요구해요.\n오늘은 어떤 부분부터 개선해 볼까요?");
const summary=daily?t(daily.en,daily.kr):summaryFallback;
 const choices=[{id:'A',title:t('A. Make answers use your own notes','A. 내 경험을 담은 맞춤 답변'),body:t('Reviewers say copilot answers repeat the same text whatever résumé they upload. Match each answer to saved notes and show the source lines.','어떤 이력서를 올려도 코파일럿 답변이 같은 말만 반복한다는 리뷰가 있어요. 저장한 메모로 답하고 근거가 된 줄을 보여 주게 해요.')},{id:'B',title:t('B. Ease the first-run paywall and BYO API key','B. 첫 실행 결제 장벽과 API 키 부담 완화'),body:t('Show the OpenAI API key cost before checkout.','결제 전 OpenAI API 키 비용 안내')}];
async function send(q:string,pick?:string,displayQuestion?:string){q=q.trim();if(!q||lock.current)return;lock.current=true;setBusy(true);if(pick)setSelected(pick);setDraft('');
 const seed={question:t('What should we work on today?','오늘 무엇을 해야 할까요?'),answer:['Search traffic estimate: '+(search>0?search.toFixed(1)+'%':'No data yet'),summaryTitle,...choices.map(v=>v.title+' '+v.body)].join('\n')};
 const history=[seed,...turns.filter(v=>v.answer).map(v=>({question:v.question,answer:v.answer!}))].slice(-3);
 setTurns(v=>[...v,{question:q,displayQuestion}]);try{const r=await fetch('/api/growth-agent-chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,lang,history}),signal:AbortSignal.timeout(35000)});const j=await r.json();if(!r.ok||typeof j.answer!=='string'||!j.answer.trim())throw Error();setTurns(v=>v.map((x,i)=>i===v.length-1?{...x,answer:j.answer}:x));}catch{setTurns(v=>v.map((x,i)=>i===v.length-1?{...x,error:true}:x));}finally{lock.current=false;setBusy(false);}}
 function submit(e:FormEvent){e.preventDefault();void send(draft);}
 useEffect(()=>{if(turns.length&&scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight;},[turns,busy]);
 useEffect(()=>{let on=true;fetch('/api/growth-daily-summary',{signal:AbortSignal.timeout(30000)}).then(r=>r.ok?r.json():null).then(j=>{if(on&&j&&typeof j.en==='string'&&typeof j.kr==='string'&&j.en.trim()&&j.kr.trim())setDaily({en:j.en,kr:j.kr})}).catch(()=>{});return()=>{on=false}},[]);
 return <section className={s.panel} data-home-growth-chat aria-label="Growth Agent">
 <header className={s.header}><img className={s.avatar} src="/brand/agent-mochi.webp" alt=""/><div className={s.identity}><h2>Leo</h2><span>{t("Here's today's summary.",'이건 오늘의 요약입니다.')}</span></div></header>
 <div className={s.thread} ref={scroll} role="log" aria-live="polite" aria-label={t('Conversation','대화')}>
 
 <div className={s.agent+' '+s.greeting}><div>{summary}</div>
 <div className={s.choices} role="group" aria-label={t('Choose a starting point','시작할 항목 선택')}>{choices.map(v=><button key={v.id} type="button" aria-pressed={selected===v.id} disabled={busy} onClick={()=>void send('I choose '+v.title+'. What should I do first, and why? Answer briefly.',v.id,v.title)}><span className={s.choiceLetter}>{v.id}</span><span className={s.choiceCopy}>{v.title.slice(3)}<small>{v.body}</small></span>{selected===v.id&&<Check aria-hidden="true" size={14} className={s.choiceCheck}/>}</button>)}</div></div>
 {turns.map((v,i)=><div key={i} className={s.turn}><div className={s.user}>{v.displayQuestion??v.question}</div>{v.answer?<div className={s.agent}>{v.answer}</div>:v.error?<div className={s.failure} role="alert">{t('AI connection unavailable.','AI 연결이 원활하지 않습니다.')} <button type="button" disabled={busy} onClick={()=>void send(v.question,undefined,v.displayQuestion)}>{t('Retry','다시 시도')}</button></div>:<div className={s.agent}><LoaderCircle size={13} className={s.spin}/> {t('Preparing reply…','답변 작성 중…')}</div>}</div>)}
 </div><form className={s.composer} onSubmit={submit}><input ref={input} aria-label={t('Message Growth Agent','Growth Agent에게 메시지')} placeholder={t('Message Growth Agent…','메시지 입력…')} value={draft} maxLength={1500} onChange={e=>setDraft(e.target.value)}/><button type="submit" disabled={!draft.trim()||busy} aria-label={t('Send message','메시지 보내기')}><ArrowUp size={17}/></button></form></section>;
}