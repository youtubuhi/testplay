/** 🔒 시스템: 빌드가 끝날 때 이미지를 복사하고 공개 테스트별 SNS 링크 미리보기 HTML을 자동 생성합니다. */
import { readFile, mkdir, writeFile, cp, stat } from 'node:fs/promises';
import path from 'node:path';
import { ROOT, DIST, loadTests } from './load-tests.mjs';
import { SITE } from '../config/site.js';
const SITE_URL = SITE.url;
const SITE_TITLE = SITE.name;

const escapeHtml = (text) => String(text ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
function absoluteUrl(value) {
  if (!value) value = SITE.shareImage;
  if (/^https?:\/\//.test(value)) return value;
  return new URL(value.replace(/^\//, ''), SITE_URL).href;
}
function metaTag(property, content) {
  return `<meta property="${escapeHtml(property)}" content="${escapeHtml(content)}">`;
}
function twitterTag(name, content) {
  return `<meta name="${escapeHtml(name)}" content="${escapeHtml(content)}">`;
}
function withPreview(html, { title, description, image, url }) {
  const fullTitle = `${title} | ${SITE_TITLE}`;
  const tags = [
    twitterTag('description', description),
    metaTag('og:type', 'website'),
    metaTag('og:site_name', SITE_TITLE),
    metaTag('og:title', fullTitle),
    metaTag('og:description', description),
    metaTag('og:image', image),
    metaTag('og:url', url),
    twitterTag('twitter:card', 'summary_large_image'),
    twitterTag('twitter:title', fullTitle),
    twitterTag('twitter:description', description),
    twitterTag('twitter:image', image),
    `<link rel="canonical" href="${escapeHtml(url)}">`,
  ].join('\n    ');
  return html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(fullTitle)}</title>`)
    .replace('</head>', `    ${tags}\n</head>`);
}

const distHtml = await readFile(path.join(DIST, 'index.html'), 'utf8');
const homeHtml = withPreview(distHtml, {
  title: '가볍게 즐기는 별별 테스트',
  description: 'TEST PLAY에서 나에게 딱 맞는 재미있는 테스트를 찾아보세요.',
  image: absoluteUrl(SITE.shareImage),
  url: SITE_URL,
});
await writeFile(path.join(DIST, 'index.html'), homeHtml);
await writeFile(path.join(DIST, '404.html'), homeHtml); // React SPA의 예외 경로용

let generated = 0;
const urls = [SITE_URL];
for (const {folder,test} of await loadTests()) {
  // 테스트 폴더의 이미지만 배포합니다. 콘텐츠 JS 원본은 복사하지 않습니다.
  const images = path.join(ROOT,'tests',folder,'images');
  let exists = false;
  try { exists = (await stat(images)).isDirectory(); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (exists) await cp(images,path.join(DIST,'tests',folder,'images'),{recursive:true,filter:source=>path.basename(source)!=='.gitkeep'});
  if (test.published === false) continue;
  const output = path.join(DIST, 'test', test.id);
  await mkdir(output, { recursive: true });
  const url = new URL(`test/${test.id}/`, SITE_URL).href;
  const page = withPreview(distHtml, {
    title: test.shareTitle || test.title,
    description: test.shareDescription || test.subtitle || '나에게 맞는 테스트를 시작해 보세요!',
    image: absoluteUrl(test.shareImage || test.thumbnail),
    url,
  });
  await writeFile(path.join(output, 'index.html'), page);
  urls.push(url);
  generated++;
  console.log(`OG ready: ${url}`);
}
console.log(`완료: ${generated}개 공개 테스트의 미리보기 페이지 생성`);

await writeFile(path.join(DIST,'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>`<url><loc>${escapeHtml(url)}</loc></url>`).join('')+'</urlset>');
await writeFile(path.join(DIST,'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}sitemap.xml\n`);
