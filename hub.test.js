import test from 'node:test';
import assert from 'node:assert/strict';
import { TOOLS, GROUPS, liveUrl, repoUrl, searchTools, byGroup } from './tools.js';

test('٢٠ أداة، وكل واحدة ليها slug فريد', () => {
  assert.equal(TOOLS.length, 20);
  assert.equal(new Set(TOOLS.map((t) => t.slug)).size, 20);
});

test('كل أداة ليها اسم ووصف ومجموعة معروفة', () => {
  for (const tool of TOOLS) {
    assert.ok(tool.name.length > 2, tool.slug);
    assert.ok(tool.desc.length > 10, tool.slug);
    assert.ok(GROUPS.includes(tool.group), tool.group);
  }
});

test('روابط الصفحة والريبو', () => {
  assert.equal(liveUrl('motech-qr-studio'), 'https://motechacademyeg.github.io/motech-qr-studio/');
  assert.equal(repoUrl('motech-qr-studio'), 'https://github.com/motechacademyeg/motech-qr-studio');
});

test('البحث بالعربي والإنجليزي', () => {
  assert.equal(searchTools('فيديو').length >= 2, true);
  assert.equal(searchTools('pdf').length >= 2, true);
  assert.equal(searchTools('qr').length, 1);
  assert.equal(searchTools('').length, 20);
  assert.equal(searchTools('كلام مش موجود').length, 0);
});

test('الفلترة بالمجموعة', () => {
  assert.equal(byGroup('الكل').length, 20);
  assert.ok(byGroup('فيديو').every((t) => t.group === 'فيديو'));
  assert.equal(byGroup('فيديو').length, 2);
});
