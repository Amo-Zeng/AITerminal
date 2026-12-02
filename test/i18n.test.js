'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizeLanguage, translateText } = require('../lib/i18n');

test('Chinese is the fallback language and English locale variants are supported', () => {
    assert.equal(normalizeLanguage(undefined), 'zh-CN');
    assert.equal(normalizeLanguage('fr-FR'), 'zh-CN');
    assert.equal(normalizeLanguage('en'), 'en-US');
    assert.equal(normalizeLanguage('en-GB'), 'en-US');
});

test('UI text and dynamic additions can be translated in both directions', () => {
    assert.equal(translateText('工作空间', 'en-US'), 'Workspace');
    assert.equal(translateText('终端 1', 'en-US'), 'Terminal 1');
    assert.equal(translateText('连接中…', 'en-US'), 'Connecting…');
    assert.equal(translateText('Workspace', 'zh-CN'), '工作空间');
    assert.equal(translateText('Terminal 1', 'zh-CN'), '终端 1');
});

test('untranslated user content is preserved by the dictionary', () => {
    const prompt = '请总结这段日志并保留原始命令';
    assert.equal(translateText(prompt, 'en-US'), prompt);
});
