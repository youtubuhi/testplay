// 🟢 제목·문구·이미지는 이 파일에서 수정하세요. id는 공개 후 변경하지 마세요.
import { countYinYang } from '../../src/core/saju.js';

export default {
  // 🟢 01. 기본 정보
  id: 'yin-yang',
  title: '나는 음의 인간일까, 양의 인간일까?',
  subtitle: '태어날 때부터 정해진 나의 음양 기운! 사주로 가볍게 즐기는 재미용 테스트',
  category: ['personality', 'fun'],
  published: false,
  createdAt: '2026-12-04',
  keywords: ['음양', '사주', '음의 여자', '양의 여자', '테토', '에겐'],

  // 🟢 02. 이미지 및 디자인
  emoji: '☯️',
  theme: 'lilac',
  // thumbnail: 'cover.png', // images 폴더에 업로드한 뒤 주석 해제

  // 🟢 03. 결과 화면 및 공유 설정
  resultHeading: '나의 타고난 음양 기운',
  descriptionHeading: '나의 특징',

  // 🟢 04. 질문 및 선택지
  questions: [],

  // 🟢 05. 결과 유형 (각 결과에 image: 'female-yin100.png' 형식으로 추가)
  results: {
    female_yin100: {
      emoji: '🌑', color: '#D8D3E5',
      title: '극음의 여자',
      description: '인간 형태를 하고 있는 심해',
      traits: [
        '사람을 싫어하는 건 아닌데 굳이 만나고 싶지도 않음.',
        '손절할 때 상대방은 손절당한 줄도 모름.',
        '기싸움에 참여하지 않고 상대를 인생에서 삭제함.',
        '혼자 있는 게 외로운 게 아니라 드디어 평화로운 것임.',
        '인스타 스토리 하나 올리는 데도 자아 검열 30번 함.',
        '남들이 생각하는 나와 실제 나는 거의 다른 인물임.',
      ],
    },
    female_yin75: {
      emoji: '🌙', color: '#E7DEF0',
      title: '음의 여자',
      description: '은은하게 자기 세계가 확고한 여자',
      traits: [
        '약속이 취소되면 아쉬운 척하는 데 능숙함.',
        '낯가리는데 친해지면 갑자기 시끄러워짐.',
        '상대방의 말투가 0.1도 달라진 것도 알아챔.',
        '좋아하는 사람 앞에서 오히려 무심한 척함.',
        '혼자 카페 가서 감성에 젖는 거 좋아함.',
        '여리여리해 보이지만 은근히 고집이 황소임.',
      ],
    },
    female_balanced: {
      emoji: '🌓', color: '#E8E4DD',
      title: '중립의 여자',
      description: '본인도 본인의 캐릭터를 모르겠음',
      traits: [
        '친구마다 나의 MBTI를 다르게 예상함.',
        '집에 있으면 나가고 싶고 나가면 집에 가고 싶음.',
        '남의 연애 상담은 이성적으로, 본인 연애는 감성적으로 함.',
        '주도하는 것도 좋고 남이 알아서 해 주는 것도 좋음.',
        '추구미가 일주일에 한 번씩 바뀜.',
        '음의 여자와 양의 여자 릴스에 모두 공감함.',
      ],
    },
    female_yang75: {
      emoji: '🌤️', color: '#FFE1CD',
      title: '양의 여자',
      description: '인생을 직접 운전하는 여자',
      traits: [
        '좋아하는 사람이 생기면 일단 가능성부터 확인함.',
        '답답하게 구는 사람 보면 대신 해 주고 싶음.',
        '메뉴 못 고르는 사람들 사이에서 자연스럽게 대표가 됨.',
        '예쁜 쓰레기보다 쓸모 있는 물건을 좋아함.',
        '기분 나쁜 일이 생기면 해결해야 잠이 옴.',
        '연애는 하고 싶지만 내 인생에 간섭하는 건 싫음.',
      ],
    },
    female_yang100: {
      emoji: '☀️', color: '#FAE5BD',
      title: '극양의 여자',
      description: '전생에 장군이었을 가능성 농후',
      traits: [
        '기싸움을 할 바엔 그냥 싸우는 게 나음.',
        '남자가 나를 지켜 준다고 하면 뭘로부터? 싶음.',
        '플러팅인지 아닌지 고민하다가 직접 물어봄.',
        '누가 못 한다고 하면 오히려 하고 싶어짐.',
        '자존심 때문에 무거운 짐도 혼자 들고 감.',
        '인생에서 조연을 맡을 생각이 전혀 없음.',
        '공주 대접보다는 왕 대접이 어울림.',
      ],
    },

    // 남성 결과
    male_yin100: {
      emoji: '🌑', color: '#D8D3E5',
      title: '극음의 남자',
      description: '감성에 자아를 의탁한 남자',
      traits: [
        '새벽 두 시에 갑자기 인생에 대해 생각함.',
        '플레이리스트 제목에 계절과 감정이 들어감.',
        '상대방의 카톡 마침표 하나에도 서사가 생김.',
        '싸우면 화내기보다 상처받음.',
        '좋아하는 사람의 취향을 은밀하게 전부 파악함.',
        '꽃을 받으면 사진 찍고 말려서 보관할 가능성 높음.',
        '연애 시작 전부터 혼자 서사 16부작 완성함.',
      ],
    },
    male_yin75: {
      emoji: '🌙', color: '#E7DEF0',
      title: '음의 남자',
      description: '은은한 에겐력의 소유자',
      traits: [
        '여자친구가 머리 자른 거 바로 알아봄.',
        '싸울 때 논리보다 말투에 더 상처받음.',
        '맛집보다 분위기 좋은 카페에 관심 많음.',
        '좋아하는 사람이 했던 사소한 말을 기억함.',
        '은근히 질투 많은데 쿨한 척함.',
        '귀여운 거 좋아하면서 아닌 척함.',
        '잘 자라는 말에 하트가 없으면 신경 쓰임.',
      ],
    },
    male_balanced: {
      emoji: '🌓', color: '#E8E4DD',
      title: '중립의 남자',
      description: '테토와 에겐 사이에서 갈팡질팡',
      traits: [
        '운동 끝나고 감성 카페 감.',
        '친구들 앞에서는 상남자, 연인 앞에서는 강아지.',
        '연애 상담할 때 현실적인 조언을 해 주고 본인은 못 지킴.',
        '기념일은 챙기지만 꽃다발 고르는 건 어려움.',
        '공감도 해 주고 해결책도 제시하다가 둘 다 잘못함.',
        '본인이 테토남인지 에겐남인지 아직도 고민 중임.',
      ],
    },
    male_yang75: {
      emoji: '🌤️', color: '#FFE1CD',
      title: '양의 남자',
      description: '행동으로 모든 것을 해결하려는 남자',
      traits: [
        '보고 싶다는 말 대신 지금 갈까?라고 함.',
        '고민 상담을 들으면 해결책부터 떠오름.',
        '여행 계획은 대충이지만 운전은 책임짐.',
        '좋아하는 사람이 생기면 주변 친구들이 먼저 알아챔.',
        '옷이 마음에 들면 색깔별로 구매함.',
        '말로 표현하는 것보다 행동으로 보여 주는 게 편함.',
      ],
    },
    male_yang100: {
      emoji: '☀️', color: '#FAE5BD',
      title: '극양의 남자',
      description: '인생에 브레이크가 없는 남자',
      traits: [
        '일단 출발하고 목적지는 가면서 정함.',
        '친구가 힘들다고 하면 일단 나오라고 함.',
        '옷장이 검정, 회색, 흰색으로 구성되어 있음.',
        '맛있는 음식의 기준이 맛과 양으로 끝남.',
        '플러팅에 밀당이라는 개념이 없음.',
        '어제 싸웠는데 오늘 아무렇지도 않게 밥 먹자고 함.',
        '인생의 웬만한 문제는 밥, 운동, 잠으로 해결하려 함.',
      ],
    },
  },

  // 🔒 06. 계산 설정
  scoring: { mode: 'saju', calculate, examples: [
    // manseryeok 공식 예제: 양력 1992-10-24 = 음력 1992-09-29
    { input:{gender:'female',year:1992,month:10,day:24,hour:5,minute:30}, expected:{resultId:'female_balanced',subtitle:'음 50% · 양 50%'} },
    { input:{gender:'male',year:1992,month:9,day:29,hour:5,minute:30,isLunar:true}, expected:{resultId:'male_balanced',subtitle:'음 50% · 양 50%'} },
    { input:{gender:'female',year:1992,month:10,day:24,unknownTime:true}, expected:{resultId:'female_yang75',subtitle:'음 33.3% · 양 66.7% (시간 제외)'} },
    { input:{gender:'male',year:1992,month:2,day:30,hour:5}, reject:true },
  ] },
};

// 🔒 음양 테스트 전용 분류 규칙 (결과 화면은 기존 공통 기능 사용)
async function calculate(input) {
  const { yinPercent, yangPercent } = await countYinYang(input);
  const type = yinPercent === 100 ? 'yin100' : yinPercent > 50 ? 'yin75' : yinPercent === 50 ? 'balanced' : yinPercent > 0 ? 'yang75' : 'yang100';
  return { resultId: `${input.gender}_${type}`, subtitle: `음 ${yinPercent}% · 양 ${yangPercent}%${input.unknownTime ? ' (시간 제외)' : ''}` };
}
