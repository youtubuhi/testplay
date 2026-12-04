// 🟢 복사하여 tests/004-new-score/test.js에 저장하세요. ID와 날짜를 변경하세요.
export default {
  // 🟢 01. 기본 정보
  id:'new-score', title:'새 테스트', subtitle:'한 줄 소개', category:'fun', published:false, createdAt:'2026-12-04', keywords:['검색어'],
  // 🟢 02. 이미지 및 디자인
  emoji:'✨', theme:'lilac', accent:'#7451c0',
  // thumbnail:'cover.png', // images 폴더에 파일을 넣은 뒤 사용
  // 🟢 03. 결과 화면 및 공유 설정
  resultHeading:'결과', descriptionHeading:'상세 설명', showScore:true, scoreLabel:'점수',
  // 🟢 04. 질문 및 선택지: [문구, 점수, 선택적 이미지 파일명]
  questions:[
    {text:'질문 1',options:[['선택지 A',0],['선택지 B',1],['선택지 C',2]]},
  ],
  // 🟢 05. 결과 유형: 모든 가능한 합계 점수를 빠짐없이 구분
  results:{
    low:{min:0,max:1,title:'낮은 점수',emoji:'🙂',description:'설명',traits:['특징']},
    high:{min:2,max:2,title:'높은 점수',emoji:'😎',description:'설명'},
  },
  // 🔒 06. 계산 설정
  scoring:{mode:'score'},
};
