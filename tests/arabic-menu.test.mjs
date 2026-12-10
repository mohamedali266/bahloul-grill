import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { URL } from 'node:url';

const source = JSON.parse(fs.readFileSync(new URL('../src/bahloul-menu.json', import.meta.url), 'utf8'));
const arabic = JSON.parse(fs.readFileSync(new URL('../src/arabic-menu.json', import.meta.url), 'utf8'));

test('every printed menu item and category has an Arabic translation under the same ID', () => {
  assert.deepEqual(Object.keys(arabic.items).sort(), source.items.map(item => item.id).sort());
  for (const item of source.items) {
    assert.match(arabic.items[item.id].name, /[\u0600-\u06ff]/, item.id);
    assert.equal(Boolean(arabic.items[item.id].description), Boolean(item.description.en), `Preserve absent descriptions for ${item.id}`);
  }
  for (const category of source.categories) assert.match(arabic.categories[category.id], /[\u0600-\u06ff]/);
});

test('Arabic translations contain only display copy, without overwriting prices, images or IDs', () => {
  for (const entry of Object.values(arabic.items)) {
    assert.deepEqual(Object.keys(entry).sort(), ['description', 'name']);
    assert.equal(typeof entry.description, 'string');
  }
});
