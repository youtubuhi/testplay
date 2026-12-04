/** 🔒 파일명만 입력한 이미지를 테스트별 경로로 변환합니다. 브라우저·빌드 공통. */
export function normalizeTest(test, folder) {
  if (!test || typeof test !== 'object') throw Error(`${folder}: test.js에 기본 데이터가 없습니다.`);
  const asset = value => {
    if (value == null || value === '') return value;
    if (typeof value !== 'string') throw Error(`${folder}: 이미지 이름은 문자열이어야 합니다.`);
    if (/^https?:\/\//.test(value) || value.startsWith('/images/')) return value;
    const file = value.replace(/^images\//, '');
    if (!file || /[\\?#]/.test(file) || file.split('/').some(part => !part || part === '.' || part === '..')) throw Error(`${folder}: 잘못된 이미지 이름 ${value}`);
    return `/tests/${folder}/images/${file}`;
  };
  const questions = (test.questions || []).map(q => ({ ...q, image: asset(q.image), options: (q.options || []).map(o => {
    if (Array.isArray(o)) return o[2] ? [o[0], o[1], asset(o[2])] : o;
    return { ...o, image: asset(o.image) };
  }) }));
  const results = Object.fromEntries(Object.entries(test.results || {}).map(([key,r])=>[key,{ ...r, image: asset(r.image) }]));
  return { ...test, thumbnail: asset(test.thumbnail), shareImage: asset(test.shareImage || test.thumbnail), questions, results };
}

export function testImages(test) {
  return [test.thumbnail, test.shareImage, ...Object.values(test.results).map(r=>r.image), ...test.questions.flatMap(q=>[q.image,...q.options.map(o=>Array.isArray(o)?o[2]:o.image)])].filter(Boolean);
}
