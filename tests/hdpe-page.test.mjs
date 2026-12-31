import test from 'node:test';
import assert from 'node:assert/strict';
import { stat } from 'node:fs/promises';
import { images, products } from '../site/catalogue.mjs';
import { pages } from '../site/pages.mjs';

const hdpe = pages.find(page => page.file === 'hdpe-pipes-ahmedabad.html');

test('HDPE pictures exist, appear on the page and never claim we manufacture HDPE', async () => {
  assert.equal(products.find(product => product.id === 'hdpe').image, 'hdpe');
  for (const key of ['hdpe', 'hdpeCoil', 'hdpeStack']) {
    assert.match(images[key].caption, /supplied, not manufactured by us/);
    assert.ok(hdpe.body.includes(images[key].src));
    for (const file of [images[key].src, images[key].small]) assert.ok((await stat(new URL('../' + file, import.meta.url))).size < 100_000);
  }
  assert.ok((await stat(new URL('../' + images.hdpeShare.src, import.meta.url))).size > 0);
});

test('HDPE page states the full range and stays a supplier page', () => {
  assert.match(hdpe.body, /HDPE pipes in all sizes and lengths/);
  assert.match(hdpe.title, /Supplier/);
  assert.doesNotMatch(hdpe.title + hdpe.description, /manufactur/i);
});
