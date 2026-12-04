// 🟢 복사하여 tests/004-new-dimension/test.js에 저장하세요. ID와 날짜를 변경하세요.
export default {
  // 🟢 01. 기본 정보
  id:'new-dimension', title:'새 테스트', subtitle:'한 줄 소개', category:'personality', published:false, createdAt:'2026-12-04', keywords:['검색어'],
  // 🟢 02. 이미지 및 디자인
  emoji:'✨', theme:'lilac',
  // thumbnail:'cover.png',
  // 🟢 03. 결과 화면 및 공유 설정
  resultHeading:'나의 유형', descriptionHeading:'상세 설명',
  // 🟢 04. 질문 및 선택지: 각 성향 x, y의 a/b 선택
  questions:[
    {text:'첫 성향 질문',options:[{text:'A',signals:{x:'a'}},{text:'B',signals:{x:'b'}}]},
    {text:'둘째 성향 질문',options:[{text:'A',signals:{y:'a'}},{text:'B',signals:{y:'b'}}]},
  ],
  // 🟢 05. 결과 유형
  results:{
    aa:{title:'AA',emoji:'🙂'}, ab:{title:'AB',emoji:'😎'},
    ba:{title:'BA',emoji:'😺'}, bb:{title:'BB',emoji:'✨'},
  },
  // 🔒 06. 계산 설정: 동점은 a, 모든 성향 조합을 연결
  scoring:{mode:'dimension',dimensions:['x','y'],outcomeMap:{'a-a':'aa','a-b':'ab','b-a':'ba','b-b':'bb'}},
};
