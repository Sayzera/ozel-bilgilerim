export type EncryptedBlob = {
  v: number; // version
  saltB64: string;
  ivB64: string;
  dataB64: string;
};

const encoder = new TextEncoder();
const decoder = new TextDecoder();

export async function generateKeyFromPassword(password: string, saltB64: string): Promise<CryptoKey> {
  const salt = fromB64(saltB64);
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt,
      iterations: 150000,
      hash: 'SHA-256'
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function encryptItems<T>(items: T[], key: CryptoKey, saltB64: string): Promise<EncryptedBlob> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = encoder.encode(JSON.stringify(items));
  const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, data);
  return {
    v: 1,
    saltB64,
    ivB64: toB64(new Uint8Array(iv)),
    dataB64: toB64(new Uint8Array(cipher))
  };
}

export async function decryptItems<T>(blob: EncryptedBlob, key: CryptoKey): Promise<T[]> {
  const iv = fromB64(blob.ivB64);
  const data = fromB64(blob.dataB64);
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data);
  return JSON.parse(decoder.decode(new Uint8Array(plain)));
}

export function generateSaltB64(): string {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return toB64(salt);
}

function toB64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function fromB64(b64: string): Uint8Array {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}


