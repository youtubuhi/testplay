/** 🔒 존재하는 테스트만 검사합니다. 새 테스트 추가·삭제 시 수정하지 않습니다. */
import assert from 'node:assert/strict';
import { loadTests } from './load-tests.mjs';
import { calculateResult, scoreSummary } from '../src/core/engine.js';
import { pillarYinYang } from '../src/core/saju.js';

// 천간과 지지의 '신'은 서로 음양이 다르므로 위치별로 검사합니다.
const stems='갑을병정무기경신임계', branches='자축인묘진사오미신유술해';
for(let i=0;i<60;i++) assert.equal(pillarYinYang([stems[i%10]+branches[i%12]]).yinPercent,i%2?100:0);
assert.deepEqual(pillarYinYang(['임신','경술','계유','을묘']),{yin:4,yang:4,yinPercent:50,yangPercent:50});
assert.equal(pillarYinYang(['임신','경술','계유']).yinPercent,33.3);
console.log('60갑자 음양 분류 검사 통과');

const skipCalendar = process.argv.includes('--without-calendar');
for(const {folder,test:t} of await loadTests()) {
  const mode=t.scoring?.mode;
  if(mode==='saju') {
    if(skipCalendar){console.log(`${folder}: 실제 달력 검사 생략 (의존성 미설치 모드)`);continue;}
    for(const {input,expected,reject} of t.scoring.examples || []) {
      if(reject) await assert.rejects(()=>t.scoring.calculate(input));
      else { const result=await t.scoring.calculate(input);assert.deepEqual(result,expected);assert.ok(Object.hasOwn(t.results,result.resultId)); }
    }
    console.log(`${folder}: 출생 정보 계산 예제 ${t.scoring.examples?.length || 0}개 검사 완료`);continue;
  }
  const a=[], count=t.questions.reduce((n,q)=>n*q.options.length,1);
  let checked=0;
  function check() {
    const key=calculateResult(t,a);assert.ok(Object.hasOwn(t.results,key),`${folder}: 결과 없음`);
    if(mode==='score') {
      const total=a.reduce((s,i,j)=>s+t.questions[j].options[i][1],0);
      const expected=Object.entries(t.results).find(([,r])=>total>=r.min&&total<=r.max)?.[0];
      assert.equal(key,expected,folder);assert.equal(scoreSummary(t,a).total,total,folder);
    } else if(t.scoring?.dimensions) {
      const combo=t.scoring.dimensions.map(d=>a.reduce((s,i,j)=>s+({a:1,b:-1}[t.questions[j].options[i].signals?.[d]] || 0),0)>=0?'a':'b').join('-');
      assert.equal(key,t.scoring.outcomeMap[combo],folder);
    } else {
      const scores=Object.fromEntries(Object.keys(t.results).map(k=>[k,0]));
      a.forEach((i,j)=>Object.entries(t.questions[j].options[i].scores || {}).forEach(([k,v])=>{scores[k]+=v;}));
      assert.equal(key,Object.keys(scores).sort((x,y)=>scores[y]-scores[x])[0],folder);
    }
    checked++;
  }
  function walk(i) { if(i===t.questions.length){check();return;}for(let j=0;j<t.questions[i].options.length;j++){a[i]=j;walk(i+1);} }
  if(count<=2_000_000) walk(0);
  else { a.push(...t.questions.map(()=>0));check();t.questions.forEach((q,i)=>{for(let j=1;j<q.options.length;j++){a[i]=j;check();}a[i]=0;});a.splice(0,a.length,...t.questions.map(q=>q.options.length-1));check(); }
  console.log(`${folder}: ${checked.toLocaleString('en-US')}개 답변 조합 통과${count>2_000_000?' (일부 조합)':''}`);
}
