import test from 'node:test';
import assert from 'node:assert/strict';
import { menuImageSrcSet } from '../src/menuImages.ts';

test('catalog cards request responsive WebP variants while retaining the full image', () => {
  const url = '/menu-images/bahloul/catalog-20261214/bahloul-menu-16.webp';
  assert.equal(menuImageSrcSet(url), '/menu-images/bahloul/catalog-20261214/bahloul-menu-16-480.webp 480w, /menu-images/bahloul/catalog-20261214/bahloul-menu-16-768.webp 768w, /menu-images/bahloul/catalog-20261214/bahloul-menu-16.webp 1200w');
});

test('older photos and uploaded images retain their original URLs', () => {
  for (const url of [undefined, '/menu-images/bahloul/catalog-clean/lamb-kofta-v1.webp', 'https://example.com/photo.webp', '/menu-images/bahloul/refresh-20261204/lamb-kofta.jpg']) {
    assert.equal(menuImageSrcSet(url), undefined);
  }
});
