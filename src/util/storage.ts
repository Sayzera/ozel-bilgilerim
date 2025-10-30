import type { EncryptedBlob } from './crypto';

const KEY = '__secure_items_v1';

function getChromeLocal(): chrome.storage.LocalStorageArea | null {
  try {
    // Guard for non-extension envs (dev preview, unit tests)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const c: any = (globalThis as unknown as { chrome?: unknown }).chrome;
    // @ts-expect-error optional runtime check
    return c && c.storage && c.storage.local ? c.storage.local : null;
  } catch {
    return null;
  }
}

export async function loadEncrypted(): Promise<EncryptedBlob | null> {
  const local = getChromeLocal();
  if (local) {
    const res = await local.get([KEY]);
    return (res as Record<string, EncryptedBlob | null>)[KEY] ?? null;
  }
  const raw = localStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as EncryptedBlob) : null;
}

export async function saveEncrypted(blob: EncryptedBlob): Promise<void> {
  const local = getChromeLocal();
  if (local) {
    await local.set({ [KEY]: blob });
    return;
  }
  localStorage.setItem(KEY, JSON.stringify(blob));
}

export async function clearEncrypted(): Promise<void> {
  const local = getChromeLocal();
  if (local) {
    await local.remove([KEY]);
    return;
  }
  localStorage.removeItem(KEY);
}


