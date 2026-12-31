import test from 'node:test';
import assert from 'node:assert/strict';
import { stat } from 'node:fs/promises';
import { images, products } from '../site/catalogue.mjs';
import { pages } from '../site/pages.mjs';

test('PVC picture exists, appears on the page and never claims we manufacture PVC', async () => {
  const pvc = pages.find(page => page.file === 'pvc-pipes-ahmedabad.html');
  assert.equal(products.find(product => product.id === 'pvc').image, 'pvc');
  assert.match(images.pvc.caption, /supplied, not manufactured by us/);
  assert.ok(pvc.body.includes(images.pvc.src));
  for (const file of [images.pvc.src, images.pvc.small]) assert.ok((await stat(new URL('../' + file, import.meta.url))).size < 100_000);
  assert.ok((await stat(new URL('../' + images.pvcShare.src, import.meta.url))).size > 0);
});
