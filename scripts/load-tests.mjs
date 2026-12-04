/** 🔒 Node 검사·배포에서 공통으로 사용하는 테스트 검색 기능 */
import { readdir, stat } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { normalizeTest, testImages } from '../src/core/registry.js';
import { validateTest } from '../src/core/engine.js';

export const ROOT = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
export const DIST = path.join(ROOT,'dist');
export async function loadTests() {
  const dir = path.join(ROOT,'tests');
  const entries = (await readdir(dir,{ withFileTypes:true })).filter(e=>e.isDirectory()).sort((a,b)=>a.name.localeCompare(b.name));
  const tests = [], ids = new Set();
  for (const {name:folder} of entries) {
    const file = path.join(dir,folder,'test.js');
    try { await stat(file); } catch (error) { if (error.code === 'ENOENT') continue; throw error; }
    if (!/^\d{3,}-[a-z0-9-]+$/.test(folder)) throw Error(`${folder}: 폴더 이름은 004-love 형식으로 작성하세요.`);
    const {default:raw} = await import(pathToFileURL(file).href);
    validateTest(raw);
    const test = normalizeTest(raw,folder);
    if (ids.has(test.id)) throw Error(`${folder}: 테스트 ID 중복 ${test.id}`);
    ids.add(test.id);
    for (const image of new Set(testImages(test))) {
      if (/^https?:\/\//.test(image)) continue;
      const source = path.resolve(ROOT,image.startsWith('/tests/') ? `.${image}` : `public${image}`);
      if (!source.startsWith(ROOT+path.sep)) throw Error(`${folder}: 잘못된 이미지 경로 ${image}`);
      try { if (!(await stat(source)).isFile()) throw Error(); } catch { throw Error(`${folder}: 이미지 파일 없음 ${image}`); }
    }
    tests.push({folder,test});
  }
  return tests;
}
