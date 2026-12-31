import test from 'node:test';
import assert from 'node:assert/strict';
import { inches, metricSizes, pvcClasses } from '../site/buyer-guides.mjs';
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
