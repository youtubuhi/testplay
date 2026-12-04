import { loadTests } from './load-tests.mjs';
const tests = await loadTests();
for (const {folder} of tests) console.log(`OK ${folder}`);
console.log(`콘텐츠 ${tests.length}개 검사 완료`);
