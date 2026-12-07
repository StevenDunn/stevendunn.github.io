import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  COPY_LABEL_DONE,
  COPY_LABEL_ERROR,
  COPY_LABEL_IDLE,
  copyCodeText,
  handleCopyClick,
  type CopyButtonStateTarget,
} from '../src/utils/code-copy.ts';

function createMockButton(): CopyButtonStateTarget & { attrs: Record<string, string> } {
  const attrs: Record<string, string> = {};
  return {
    textContent: COPY_LABEL_IDLE,
    attrs,
    setAttribute(name, value) {
      attrs[name] = value;
    },
  };
}

describe('code-copy utilities', () => {
  it('writes non-empty code text to clipboard and handles missing/failing clipboard', async () => {
    let copied = '';
    const ok = await copyCodeText('print("hi")', {
      async writeText(text) {
        copied = text;
      },
    });
    assert.equal(ok, true);
    assert.equal(copied, 'print("hi")');

    assert.equal(await copyCodeText('', { async writeText() {} }), false);
    assert.equal(await copyCodeText('code', null), false);

    const failed = await copyCodeText('code', {
      async writeText() {
        throw new Error('denied');
      },
    });
    assert.equal(failed, false);
  });

  it('updates button label to Copied and resets back to Copy after delay', async () => {
    const button = createMockButton();
    const resets: (() => void)[] = [];

    const ok = await handleCopyClick(
      'const x = 1;',
      button,
      { async writeText() {} },
      (cb) => {
        resets.push(cb);
      },
    );

    assert.equal(ok, true);
    assert.equal(button.textContent, COPY_LABEL_DONE);
    assert.equal(button.attrs['aria-label'], 'Code copied to clipboard');

    assert.equal(resets.length, 1);
    resets[0]();
    assert.equal(button.textContent, COPY_LABEL_IDLE);
    assert.equal(button.attrs['aria-label'], 'Copy code to clipboard');
  });

  it('updates button label to Failed when clipboard write fails', async () => {
    const button = createMockButton();
    const ok = await handleCopyClick(
      'const x = 1;',
      button,
      {
        async writeText() {
          throw new Error('blocked');
        },
      },
      () => {},
    );

    assert.equal(ok, false);
    assert.equal(button.textContent, COPY_LABEL_ERROR);
  });
});
