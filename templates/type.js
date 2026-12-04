// 🟢 복사하여 tests/004-new-type/test.js에 저장하세요. ID와 날짜를 변경하세요.
export default {
  // 🟢 01. 기본 정보
  id:'new-type', title:'새 테스트', subtitle:'한 줄 소개', category:'personality', published:false, createdAt:'2026-12-04', keywords:['검색어'],
  // 🟢 02. 이미지 및 디자인
  emoji:'✨', theme:'lilac',
  // thumbnail:'cover.png',
  // 🟢 03. 결과 화면 및 공유 설정
  resultHeading:'나의 유형', descriptionHeading:'상세 설명',
  // 🟢 04. 질문 및 선택지: scores에 결과 ID와 점수 입력
  questions:[
    {text:'질문 1',options:[{text:'선택지 A',scores:{a:1}},{text:'선택지 B',scores:{b:1}}]},
  ],
  // 🟢 05. 결과 유형
  results:{
    a:{title:'A 유형',emoji:'🙂',description:'설명'},
    b:{title:'B 유형',emoji:'😎',description:'설명'},
  },
  // 🔒 06. 계산 설정
  scoring:{mode:'type'},
};
