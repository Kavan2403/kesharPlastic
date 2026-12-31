import test from 'node:test';
import assert from 'node:assert/strict';
import { inches, metricSizes, pvcClasses } from '../site/buyer-guides.mjs';
import { stat } from 'node:fs/promises';
import { images } from '../site/catalogue.mjs';
import { pages } from '../site/pages.mjs';

const body = file => pages.find(page => page.file === file).body;

test('size chart uses exact mm to inch conversion', () => {
  assert.equal(inches(110), '4.33');
  assert.equal(inches(63), '2.48');
  for (const file of ['hdpe-pipes-ahmedabad.html', 'pipe-size-guide.html']) {
    for (const mm of metricSizes) assert.ok(body(file).includes(`<th scope="row">${mm} mm</th><td>${inches(mm)} in</td>`), `${file} ${mm}`);
  }
});

test('PVC classes follow IS 4985 working pressures', () => {
  assert.deepEqual(pvcClasses, [[1, '2.5'], [2, '4'], [3, '6'], [4, '8'], [5, '10'], [6, '12.5']]);
});

test('supplied pipes are never described as manufactured by us and no price is invented', () => {
  assert.match(body('hdpe-pipes-ahmedabad.html'), /No\. Shree Keshar Plastic is a dealer and supplier of HDPE pipes/);
  assert.match(body('pvc-pipes-ahmedabad.html'), /PVC pipes are traded and supplied by us/);
  for (const page of pages) assert.doesNotMatch(page.body, /₹|Rs\.? ?\d/);
});

test('each section heading appears once per page', () => {
  for (const page of pages) {
    const headings = [...page.body.matchAll(/<h2>(.*?)<\/h2>/gs)].map(match => match[1]);
    assert.equal(new Set(headings).size, headings.length, page.file);
  }
});

test('paper core buyers get an honest comparison for every application', () => {
  const cores = body('paper-tube-replacement-pipes.html');
  assert.equal((cores.match(/Why plastic instead of a paper core\?/g) || []).length, 4);
  assert.equal((cores.match(/Paper is still fine for/g) || []).length, 4);
  assert.match(cores, /No\. We do not make paper cores or paper tubes/);
  assert.match(cores, /<th scope="row">3 inch<\/th><td>76\.2 mm<\/td>/);
});

test('owner-confirmed core facts are stated the same way everywhere', () => {
  const cores = body('paper-tube-replacement-pipes.html');
  assert.equal((cores.match(/8 to 12 months/g) || []).length, 3);
  assert.equal((cores.match(/semi-HDPE and recycled plastic/g) || []).length, 2);
  assert.match(cores, /We make cores for film, tape and label rolls/);
});

test('real core photos stay light and are shown without customer names', async () => {
  const cores = body('paper-tube-replacement-pipes.html');
  for (const key of ['paperCoreRoll', 'plasticCoreRoll']) {
    assert.ok(cores.includes(images[key].src));
    for (const file of [images[key].src, images[key].small]) assert.ok((await stat(new URL('../' + file, import.meta.url))).size < 100_000);
  }
  for (const page of pages) assert.doesNotMatch(page.body, /golden bird/i);
  assert.match(cores, /We make plastic cores from 3 inch to 8 inch outside diameter/);
  for (const page of pages) assert.doesNotMatch(page.body, /8 inch inside diameter/);
});
