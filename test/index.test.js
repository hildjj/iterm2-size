import assert from 'node:assert/strict';
import {getTerminalSize} from '../lib/index.js';
import test from 'node:test';

test('index', async () => {
  try {
    const sz = await getTerminalSize({rows: -3});
    assert(sz);
    assert.equal(typeof sz.height, 'number');
    assert.equal(typeof sz.width, 'number');
  } catch (e) {
    if (e.code === 'ERR_ASSERTION') {
      throw e;
    }
  }
});

test('other platform', async t => {
  t.mock.property(process, 'platform', 'win32');
  await t.assert.rejects(() => getTerminalSize(), {message: /Unsupported platform/});
});

test('other terminal', async t => {
  const {TERM_PROGRAM} = process.env;
  try {
    process.env.TERM_PROGRAM = 'foo';
    await t.assert.rejects(() => getTerminalSize(), {message: /Unsupported terminal/});
  } finally {
    // eslint-disable-next-line require-atomic-updates
    process.env.TERM_PROGRAM = TERM_PROGRAM;
  }
});
