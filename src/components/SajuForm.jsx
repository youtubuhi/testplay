import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { koreaToday } from '../core/saju.js';

/** 🔒 공통 출생 정보 입력 화면: 테스트별 계산은 calculate로 전달받습니다. */
const range = (start,end) => Array.from({length:end-start+1},(_,i)=>start+i);
function NumberSelect({label,value,onChange,values,unit,placeholder,disabled=false}) {
  return <select aria-label={label} value={value} onChange={e=>onChange(e.target.value)} disabled={disabled} required={!disabled}>
    {placeholder && <option value="">{placeholder}</option>}
    {values.map(n=><option key={n} value={n}>{n}{unit}</option>)}
  </select>;
}
function Toggle({choices,value,onChange}) {
  return <div className="saju-toggle">{choices.map(([key,label])=><button key={String(key)} type="button" aria-pressed={value===key} onClick={()=>onChange(key)}>{label}</button>)}</div>;
}
function Check({checked,onChange,children}) {
  return <label className="saju-check"><input type="checkbox" checked={checked} onChange={e=>onChange(e.target.checked)}/>{children}</label>;
}

export default function SajuForm({onComplete,onBack,calculate}) {
  const [birth,setBirth] = useState({gender:'',isLunar:false,isLeapMonth:false,year:'',month:'',day:'',hour:'',minute:'0',unknownTime:false});
  const [error,setError] = useState(''), [busy,setBusy] = useState(false);
  const active=useRef(true);
  useEffect(()=>{active.current=true;return()=>{active.current=false;};},[]);
  const update=(key,value)=>setBirth(b=>({...b,[key]:value}));
  const currentYear=Math.min(2100,Number(koreaToday().slice(0,4)));
  const days=birth.isLunar?30:birth.year&&birth.month?new Date(Date.UTC(Number(birth.year),Number(birth.month),0)).getUTCDate():31;
  const select=(key,label,values,unit,placeholder,disabled=false)=><NumberSelect {...{label,values,unit,placeholder,disabled}} value={birth[key]} onChange={value=>setBirth(b=>({...b,[key]:value,...(['year','month'].includes(key)?{day:''}:{})}))}/>;
  async function submit(e) {
    e.preventDefault(); if(busy)return; setError('');
    if(!birth.gender){setError('성별을 선택해 주세요.');return;}
    if(!birth.year||!birth.month||!birth.day||(!birth.unknownTime&&birth.hour==='')){setError('생년월일과 시간을 확인해 주세요.');return;}
    setBusy(true);
    try { const result=await calculate(birth); if(active.current)onComplete(result); }
    catch { if(active.current)setError('계산할 수 없어요. 생년월일과 윤달 여부를 확인해 주세요. 문제가 계속되면 새로고침해 주세요.'); }
    finally { if(active.current)setBusy(false); }
  }
  return <section className="panel saju-panel">
    <h1>당신은 언제 태어났나요?</h1><p className="saju-intro">생년월일과 태어난 시간을 입력해 주세요.</p>
    <form className="saju-form" onSubmit={submit}>
      <div className="saju-field"><strong>성별</strong><Toggle choices={ [['female','여성'],['male','남성']] } value={birth.gender} onChange={v=>update('gender',v)}/></div>
      <div className="saju-field"><strong>생년월일</strong>
        <Toggle choices={ [[false,'양력'],[true,'음력']] } value={birth.isLunar} onChange={v=>setBirth(b=>({...b,isLunar:v,isLeapMonth:false,day:''}))}/>
        <div className="saju-date">{select('year','출생 연도',range(1900,currentYear).reverse(),'년','출생 연도')}{select('month','출생 월',range(1,12),'월','월')}{select('day','출생 일',range(1,days),'일','일')}</div>
        {birth.isLunar && <Check checked={birth.isLeapMonth} onChange={v=>update('isLeapMonth',v)}>윤달에 태어났어요</Check>}
      </div>
      <div className="saju-field"><strong>태어난 시간</strong>
        <div className="saju-time">{select('hour','출생 시간',range(0,23),'시','시',birth.unknownTime)}{select('minute','출생 분',range(0,59),'분',null,birth.unknownTime)}</div>
        <Check checked={birth.unknownTime} onChange={v=>update('unknownTime',v)}>태어난 시간을 몰라요</Check>
      </div>
      {error && <p className="saju-error" role="alert">{error}</p>}
      <button type="submit" className="primary-btn" disabled={busy}>{busy?'계산 중...':'결과 확인하기'}<ArrowRight size={19}/></button>
      <p className="saju-notice">한국 표준시 기준으로 계산합니다. 출생 시간 미입력 시 정오 기준으로 6글자를 계산해요. 입력 정보는 저장하거나 전송하지 않으며 재미로 즐기는 콘텐츠입니다.</p>
      <button type="button" className="ghost-btn prev" onClick={onBack}><ArrowLeft size={16}/> 이전으로</button>
    </form>
  </section>;
}
