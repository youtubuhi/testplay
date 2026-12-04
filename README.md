# TEST PLAY — 테스트 관리 안내

**평소에는 `tests` 폴더만 수정하면 됩니다.** 사이트 설정은 `config/site.js`, 디자인·계산·공유·배포는 `src`, `scripts`, `.github`에서 공통으로 관리합니다.

## 1. 폴더 구조

```text
tests/                        🟢 테스트별 관리
  001-emoji-me/
    test.js                   제목, 질문, 결과, 공개 여부
    images/cover.png          테스트 전용 이미지
  002-devil-score/
    test.js
    images/cover.png, result-01.png ~ result-06.png
  003-yin-yang/
    test.js
    images/                    이미지 제작 전에는 이모지 사용
config/site.js                🟢 사이트명, 인스타그램, 카테고리, 광고 설정
public/images/site-share.png  사이트 전체 공유 이미지
templates/                    새 테스트 양식 (score, type, dimension, saju)
src/                          🔒 공통 화면, 스타일, 계산, 이미지 생성
scripts/                      🔒 검사 및 이미지·SNS 페이지 배포
.github/workflows/deploy.yml  🔒 GitHub Pages 자동 배포
index.html                    🔒 기존 GA4 연결 포함
package.json, vite.config.js  🔒 실행·배포 설정
```

## 2. 테스트 추가 / 삭제

- 추가: `tests/004-새이름/test.js`를 만들고 `templates`의 원하는 양식을 복사하거나 기존 테스트를 복사합니다. 이미지가 있으면 같은 폴더의 `images/`에 업로드합니다. 번호는 `001`, `002`, `003` 순으로 사용하며 다른 테스트의 번호는 바꾸지 않습니다. `test.js`가 있는 폴더만 자동 등록됩니다.
- `id`는 영문 소문자, 숫자, 하이픈만 사용하고 중복되지 않게 설정합니다. 공개 이후에는 링크와 방문 통계를 보존하기 위해 `id`를 바꾸지 않습니다. 폴더 번호는 관리용입니다.
- `published: false`로 작성하면 배포 검사에는 포함되지만 사이트에는 보이지 않습니다. 공개할 때 `true`로 변경합니다. 현재 음양 테스트는 비공개 상태를 유지합니다.
- 삭제: 해당 테스트 폴더 전체만 삭제합니다. 예를 들어 `tests/002-devil-score/`를 삭제하면 악마 테스트와 이미지가 다음 배포에서 빠집니다. 다른 코드를 수정할 필요가 없습니다. 비공개로만 전환하려면 `published: false`를 사용하세요.
- 기존 배포 URL: `https://youtubuhi.github.io/testplay/test/emoji-me/`처럼 `id`를 사용합니다. 이미지 주소는 새 구조에 맞게 변경되므로 이전 SNS 미리보기 캐시가 남아 있을 수 있습니다.

## 3. test.js 작성 순서

각 테스트 파일은 동일한 순서를 사용합니다.

1. **기본 정보:** `title`, `subtitle`, `category`, `published`, `createdAt`, `keywords`. 등록 날짜는 NEW 표시(14일) 및 메인 정렬 기준입니다.
2. **이미지 및 디자인:** `thumbnail`, `emoji`, `theme`, `accent`. 테마는 `lilac`, `peach`, `mint`, `sky`, `lemon`을 지원합니다.
3. **화면 및 공유:** `resultHeading`, `descriptionHeading`, `showScore`, `scoreLabel`, `shareTitle`, `shareDescription`, `shareImage`, `showResultImage`, `recommendations`, `featured` 등. 선택 사항은 생략해도 됩니다. `shareImage`가 없으면 표지를 사용합니다.
4. **질문 및 선택지:** 질문별 `text`, `options`를 작성합니다. 사주 방식은 `questions: []`로 둡니다.
5. **결과 유형:** 결과마다 `title`, `subtitle`, `image` 또는 `emoji`, `color`, `description`, `traits`를 작성합니다. `compatibility`는 필요한 테스트에서만 사용합니다.
6. **계산 설정:** `scoring`과 연결 규칙은 결과 로직을 변경할 때만 수정합니다. 점수형은 `min`~`max` 구간이 겹치거나 빠지지 않도록 합니다.

## 4. 이미지 교체

`tests/003-yin-yang/images/cover.png`를 올렸다면 같은 `test.js`에서 `thumbnail: 'cover.png',`만 추가하면 됩니다. `/images/003-...` 같은 전체 경로는 입력하지 않습니다.

```js
thumbnail: 'cover.png',
// shareImage: 'share.png', // 별도의 SNS 이미지가 있을 때만 지정
```

결과 객체 안에 `image: 'female-yin100.png',`처럼 파일명을 추가합니다. 이미지가 없으면 `emoji`로 표시됩니다. 실제 파일이 없는 경로를 적으면 배포 검사에서 오류가 발생합니다. 표지는 정사각형, SNS 전용 이미지는 1200×630, 결과 이미지는 투명 PNG 또는 정사각형을 권장합니다.

질문 이미지는 `image: 'question-01.png'`, 점수형 선택지 이미지는 `['선택지 문구', 2, 'option-01.png']`, 유형/성향형 선택지 이미지는 `{text:'선택지', image:'option-01.png', scores:{a:1}}`처럼 사용합니다. 공통 사이트 이미지는 `/images/site-share.png`로 유지합니다. 외부 이미지의 결과 복사에는 해당 서버의 CORS 허용이 필요합니다.

## 5. 계산 방식

| 방식 | 양식 | 설명 |
|---|---|---|
| score | score.js | 합계 점수 범위로 결과 결정 |
| type | type.js | 결과 유형별 점수 합계 (동점은 작성 순서) |
| dimension | dimension.js | 성향별 a/b 선택 조합 (동점은 a) |
| saju | saju.js | 출생 정보로 계산한 결과 ID 반환 |

음양 테스트의 분류 규칙은 해당 `test.js` 하단에만 있습니다. 공통 사주 기능은 `src/core/saju.js`에서 제공하며, 입력 화면과 결과 화면은 재사용합니다. `manseryeok` 2.0.0을 사용하고, 한국 표준시·자정 기준으로 계산합니다. 출생지 진태양시 보정은 적용하지 않습니다. 시간이 없으면 정오 기준 연·월·일주 6글자를 계산하므로 절기 전환일에 결과가 달라질 수 있습니다. 사주팔자 및 생년월일은 결과 화면에 표시하지 않으며, 입력값은 앱에서 저장하거나 전송하지 않습니다. 결과 설명은 재미용입니다.

## 6. GitHub 적용 / 배포

이번 버전은 폴더 구조가 바뀌었으므로 기존 저장소에 단순 덮어쓰기만 하면 이전 파일이 남습니다. 원본 ZIP을 보관하고, **기존 저장소의 `.git`은 유지한 채 작업 파일을 새 ZIP 내용으로 교체**하세요. 같은 저장소와 `main` 브랜치를 유지해야 주소가 변경되지 않습니다. 새 폴더만 추가된 상태로 중간 배포하지 말고 최종 변경을 한 번에 커밋하는 것을 권장합니다. (GitHub Desktop 사용 시 File → Clone repository로 기존 저장소를 내려받고, Repository → Show in Explorer로 로컬 폴더를 엽니다. 기존 파일·폴더를 지울 때 `.git`은 반드시 남기고, 새 ZIP의 testplay 폴더 **안쪽 내용**을 복사합니다. 변경 목록을 확인한 뒤 Commit to main → Push origin을 누르세요.)

로컬 확인이 필요하면 Node.js 22 기준으로 `npm install`, `npm run check`, `npm run dev`를 실행하세요. `npm run build`는 이미지와 테스트별 OG HTML, 사이트맵, robots.txt를 자동으로 생성합니다. GitHub Actions는 검사에 통과한 뒤 새 버전을 배포합니다. Repository Settings → Pages → Build and deployment는 기존처럼 GitHub Actions로 둡니다.

기존 사이트의 GA4 ID, 테스트 링크, 인스타그램 링크, 공유 동작은 유지합니다. GA4에는 기존 방문/시작/질문 진행/완료 유형/공유/복사/추천 클릭 이벤트를 전달하며 출생 정보는 전달하지 않습니다. 광고는 기존 설정 영역만 유지합니다.

## 7. 이번 구조 변경 사항과 검증 범위

- 운영 테스트 3개 및 기존 이미지 유지. 기존 비공개 예제 3개와 예제 이미지는 승인된 정리 방향에 따라 제거(원본 ZIP에 보존).
- 모바일 800px 미디어 쿼리 복구, 입력 화면 공통화 및 줄바꿈 정리, 결과 10종만 관리하도록 수정.
- 실제 날짜 비율은 공통 결과의 subtitle에 전달하므로 기존 결과 디자인·PNG 복사 및 공유 시스템은 변경하지 않음.
- 이모지 512개 및 악마 1,048,576개 답변 조합, 이미지 경로·콘텐츠 검사, 60갑자 음양 구분 검사 통과. 각 테스트 폴더 개별 삭제 및 새 유형 테스트 추가 검사 통과. Vite 빌드 대신 임시 HTML을 사용한 OG 페이지·이미지 복사 검사 통과. npm 의존성 설치가 제한된 환경에서 제작했으므로 실제 `manseryeok` 실행 및 Vite 빌드·브라우저/모바일 공유 동작은 미검증. GitHub Actions의 `npm run check`는 실제 사주 계산 예제를 포함하며, 공개 전 배포와 입력 화면을 확인하세요.
- 확인 예제(라이브러리 공식 문서): 양력 1992-10-24 05:30 또는 음력 1992-09-29 05:30은 음 50% · 양 50%. 같은 양력 날짜에서 시간 모름은 음 33.3% · 양 66.7%. 공식 문서: https://github.com/yhj1024/manseryeok
