// 🟢 복사하여 tests/004-new-saju/test.js에 저장하세요. ID와 날짜를 변경하세요.
import { countYinYang } from '../../src/core/saju.js';
export default {
  // 🟢 01. 기본 정보
  id:'new-saju', title:'새 출생 정보 테스트', subtitle:'한 줄 소개', category:'fun', published:false, createdAt:'2026-12-04', keywords:['검색어'],
  // 🟢 02. 이미지 및 디자인
  emoji:'☯️', theme:'lilac',
  // thumbnail:'cover.png',
  // 🟢 03. 결과 화면 및 공유 설정
  resultHeading:'나의 유형', descriptionHeading:'상세 설명',
  // 🟢 04. 질문 및 선택지: 출생 정보 입력형은 비워 둠
  questions:[],
  // 🟢 05. 결과 유형
  results:{
    yin:{title:'음이 많은 유형',emoji:'🌙'}, balanced:{title:'균형형',emoji:'☯️'}, yang:{title:'양이 많은 유형',emoji:'☀️'},
  },
  // 🔒 06. 계산 설정
  scoring:{mode:'saju',calculate},
};
async function calculate(input) {
  const {yinPercent,yangPercent}=await countYinYang(input);
  return {resultId:yinPercent>50?'yin':yinPercent<50?'yang':'balanced',subtitle:`음 ${yinPercent}% · 양 ${yangPercent}%`};
}
