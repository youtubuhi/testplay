/** 🔒 출생 정보 검증 및 사주 계산. 테스트별 유형 분류는 각 test.js에 작성합니다. */
export const koreaToday = () => new Date(Date.now()+9*3600000).toISOString().slice(0,10);
const dateKey = ({year,month,day}) => [year,String(month).padStart(2,'0'),String(day).padStart(2,'0')].join('-');
const inRange = (n,min,max) => Number.isInteger(n) && n>=min && n<=max;

export async function birthPillars(input) {
  const { gender, isLunar=false, isLeapMonth=false, unknownTime=false } = input;
  const year=Number(input.year), month=Number(input.month), day=Number(input.day);
  const hour=unknownTime?12:Number(input.hour), minute=unknownTime?0:Number(input.minute ?? 0);
  if (!['female','male'].includes(gender)) throw Error('성별을 선택해 주세요.');
  if (!inRange(year,1900,Math.min(2100,Number(koreaToday().slice(0,4)))) || !inRange(month,1,12) || !inRange(day,1,isLunar?30:31) || !inRange(hour,0,23) || !inRange(minute,0,59)) throw Error('생년월일과 시간을 확인해 주세요.');
  const { calculateFourPillars, lunarToSolar, solarToLunar } = await import('manseryeok');
  const birth = {year,month,day};
  const solar = isLunar ? lunarToSolar(year,month,day,isLeapMonth) : birth;
  const date = new Date(Date.UTC(solar.year,solar.month-1,solar.day));
  if (date.getUTCFullYear()!==solar.year || date.getUTCMonth()+1!==solar.month || date.getUTCDate()!==solar.day) throw Error('존재하지 않는 날짜입니다.');
  if (isLunar) {
    const lunar = solarToLunar(solar.year,solar.month,solar.day);
    if (lunar.year!==year || lunar.month!==month || lunar.day!==day || Boolean(lunar.isLeapMonth)!==isLeapMonth) throw Error('음력 날짜와 윤달 여부를 확인해 주세요.');
  }
  if (dateKey(solar)>koreaToday()) throw Error('미래 날짜는 입력할 수 없어요.');
  const saju = calculateFourPillars({...solar,hour,minute,dayBoundary:'midnight'}).toObject();
  return [saju.year,saju.month,saju.day,...(unknownTime?[]:[saju.hour])];
}

export function pillarYinYang(pillars) {
  const yinChars=['을정기신계','축묘사미유해'], yangChars=['갑병무경임','자인진오신술'];
  let yin=0, yang=0;
  for (const pillar of pillars) {
    if (typeof pillar!=='string' || pillar.length!==2) throw Error('사주 계산 형식 오류');
    for (const [i,char] of [...pillar].entries()) {
      if (yinChars[i].includes(char)) yin++;
      else if (yangChars[i].includes(char)) yang++;
      else throw Error('음양 계산 형식 오류');
    }
  }
  if (!yin&&!yang) throw Error('음양 계산 결과 없음');
  const yinPercent=Math.round(yin/(yin+yang)*1000)/10, yangPercent=Math.round((100-yinPercent)*10)/10;
  return {yin,yang,yinPercent,yangPercent};
}
export async function countYinYang(input) { return pillarYinYang(await birthPillars(input)); }
