export interface ClipboardLike {
  writeText(text: string): Promise<void>;
}

export interface CopyButtonStateTarget {
  textContent: string | null;
  setAttribute(name: string, value: string): void;
}

export const COPY_LABEL_IDLE = 'Copy';
export const COPY_LABEL_DONE = 'Copied';
export const COPY_LABEL_ERROR = 'Failed';

export async function copyCodeText(
  text: string,
  clipboard: ClipboardLike | null | undefined,
): Promise<boolean> {
  if (!clipboard || !text) {
    return false;
  }

  try {
    await clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export async function handleCopyClick(
  codeText: string,
  button: CopyButtonStateTarget,
  clipboard: ClipboardLike | null | undefined,
  scheduleReset: (callback: () => void, delayMs: number) => void = (cb, ms) => {
    setTimeout(cb, ms);
  },
  resetDelayMs = 1800,
): Promise<boolean> {
  const ok = await copyCodeText(codeText, clipboard);
  const statusLabel = ok ? COPY_LABEL_DONE : COPY_LABEL_ERROR;
  button.textContent = statusLabel;
  button.setAttribute('aria-label', ok ? 'Code copied to clipboard' : 'Failed to copy code');

  scheduleReset(() => {
    button.textContent = COPY_LABEL_IDLE;
    button.setAttribute('aria-label', 'Copy code to clipboard');
  }, resetDelayMs);

  return ok;
}
