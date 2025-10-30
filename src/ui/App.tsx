import React, { useEffect, useMemo, useState } from 'react';
import type { ItemType, SecureItem } from '../types';
import { decryptItems, encryptItems, generateKeyFromPassword, generateSaltB64 } from '../util/crypto';
import { clearEncrypted, loadEncrypted, saveEncrypted } from '../util/storage';
import { AddItemForm } from './components/AddItemForm';
import { ItemList } from './components/ItemList';
import { MasterPassword } from './components/MasterPassword';
import { QrModal } from './components/QrModal';

export function App() {
  const [masterPassword, setMasterPassword] = useState('');
  const [keyReady, setKeyReady] = useState(false);
  const [items, setItems] = useState<SecureItem[]>([]);
  const [title, setTitle] = useState('');
  const [value, setValue] = useState('');
  const [extra, setExtra] = useState('');
  const [type, setType] = useState<ItemType>('sifre');
  const [error, setError] = useState<string | null>(null);
  const [attemptedUnlock, setAttemptedUnlock] = useState(false);
  const [qrText, setQrText] = useState<string | null>(null);

  const canUnlock = useMemo(() => masterPassword.trim().length >= 6, [masterPassword]);

  useEffect(() => {
    let timer: number | undefined;
    timer = window.setTimeout(async () => {
      try {
        const encrypted = await loadEncrypted();
        if (!encrypted) {
          setKeyReady(canUnlock);
          setError(null);
          return;
        }
        if (!canUnlock) {
          setItems([]);
          setKeyReady(false);
          return;
        }
        const key = await generateKeyFromPassword(masterPassword, encrypted.saltB64);
        const decrypted = await decryptItems(encrypted, key);
        setItems(decrypted as SecureItem[]);
        setKeyReady(true);
        setError(null);
        setAttemptedUnlock(true);
      } catch (e) {
        console.error(e);
        setAttemptedUnlock(true);
        setItems([]);
        setKeyReady(false);
        setError('Şifre hatalı veya veriler çözülemedi.');
      }
      }, 400);
      return () => {
        if (timer) window.clearTimeout(timer);
      };
    }, [masterPassword, canUnlock]);

  async function persist(newItems: SecureItem[]) {
    const saltB64 = generateSaltB64();
    const key = await generateKeyFromPassword(masterPassword, saltB64);
    const encrypted = await encryptItems(newItems, key, saltB64);
    await saveEncrypted(encrypted);
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!keyReady) return;
    const newItem: SecureItem = {
      id: crypto.randomUUID(),
      type,
      title: title.trim(),
      value: value.trim(),
      extra: extra.trim() || undefined
    };
    const newItems = [newItem, ...items];
    setItems(newItems);
    await persist(newItems);
    setTitle('');
    setValue('');
    setExtra('');
  }

  async function handleDelete(id: string) {
    if (!keyReady) return;
    const filtered = items.filter(i => i.id !== id);
    setItems(filtered);
    await persist(filtered);
  }

  async function handleClearVault() {
    const ok = confirm('Tüm veriler silinecek. Emin misiniz?');
    if (!ok) return;
    await clearEncrypted();
    setItems([]);
    // Veri yoksa, geçerli ana parola ile form aktif kalsın
    setKeyReady(canUnlock);
    setError(null);
  }

  async function handleCopy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore
    }
  }

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif', width: 360, padding: 12 }}>
      <h3 style={{ margin: '4px 0 12px' }}>Özel Bilgilerim</h3>

      <MasterPassword masterPassword={masterPassword} setMasterPassword={setMasterPassword} canUnlock={canUnlock} error={error} attemptedUnlock={attemptedUnlock} />

      <AddItemForm type={type} setType={setType} title={title} setTitle={setTitle} value={value} setValue={setValue} extra={extra} setExtra={setExtra} keyReady={keyReady} onSubmit={handleAdd} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
        <div style={{ color: '#6b7280', fontSize: 11 }}>Kayıtlar</div>
        <button onClick={handleClearVault} style={{ background: '#fff', color: '#b91c1c', border: '1px solid #fecaca', padding: '6px 10px', borderRadius: 6, cursor: 'pointer' }}>Kasayı temizle</button>
      </div>

      <div style={{ marginTop: 8 }}>
        <ItemList items={items} onDelete={handleDelete} onCopy={handleCopy} onShowQr={(t) => setQrText(t)} />
      </div>

      {qrText && <QrModal text={qrText} onClose={() => setQrText(null)} />}

      <div style={{ marginTop: 10, color: '#6b7280', fontSize: 11 }}>
        Veriler cihazınızda AES-GCM ile şifrelenir. Ana parolanızı unutmayın.
      </div>
    </div>
  );
}


