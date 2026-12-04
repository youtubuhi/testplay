/**
 * 🔒 시스템 영역
 * 생년월일을 기반으로 음양 비율을 계산합니다.
 *
 * GPT 및 외부 API를 사용하지 않습니다.
 * 결과 문구는 content/tests 폴더에서 수정합니다.
 */

import { calculateFourPillars } from 'manseryeok';

// 천간과 지지의 음양 구분
const YIN_STEMS = '을정기신계';
const YANG_STEMS = '갑병무경임';

const YIN_BRANCHES = '축묘사미유해';
const YANG_BRANCHES = '자인진오신술';

// 음양 비율에 따른 결과 유형
function getYinYangType(yinRatio) {
  if (yinRatio === 1) return 'yin100';
  if (yinRatio > 0.5) return 'yin75';
  if (yinRatio === 0.5) return 'balanced';
  if (yinRatio > 0) return 'yang75';
  return 'yang100';
}

// 음양 테스트 계산
export function calculateYinYang({
  gender,
  year,
  month,
  day,
  hour,
  minute = 0,
  isLunar = false,
  isLeapMonth = false,
  unknownTime = false,
}) {
  if (!['female', 'male'].includes(gender)) {
    throw new Error('성별을 선택해 주세요.');
  }

  // 생년월일시로 사주 계산
  const saju = calculateFourPillars({
    year: Number(year),
    month: Number(month),
    day: Number(day),
    hour: unknownTime ? 12 : Number(hour),
    minute: unknownTime ? 0 : Number(minute),
    isLunar,
    isLeapMonth: isLunar && isLeapMonth,
    dayBoundary: 'midnight',
  }).toObject();

  // 태어난 시간을 모르면 시주 제외
  const pillars = [
    saju.year,
    saju.month,
    saju.day,
  ];

  if (!unknownTime) {
    pillars.push(saju.hour);
  }

  let yin = 0;
  let yang = 0;

  // 천간과 지지의 음양 개수 계산
  for (const pillar of pillars) {
    const [stem, branch] = pillar;

    if (YIN_STEMS.includes(stem)) {
      yin++;
    } else if (YANG_STEMS.includes(stem)) {
      yang++;
    } else {
      throw new Error('음양 계산 오류');
    }

    if (YIN_BRANCHES.includes(branch)) {
      yin++;
    } else if (YANG_BRANCHES.includes(branch)) {
      yang++;
    } else {
      throw new Error('음양 계산 오류');
    }
  }

  const total = yin + yang;
  const yinRatio = yin / total;

  const yinPercent =
    Math.round(yinRatio * 1000) / 10;

  const yangPercent =
    Math.round((100 - yinPercent) * 10) / 10;

  const type = getYinYangType(yinRatio);

  return {
    resultId: `${gender}_${type}`,
    gender,
    type,
    yin,
    yang,
    yinPercent,
    yangPercent,
    unknownTime,
  };
}
