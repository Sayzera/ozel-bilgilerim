import React from 'react';
import type { ItemType } from '../../types';

type Props = {
  type: ItemType;
  setType: (t: ItemType) => void;
  title: string;
  setTitle: (v: string) => void;
  value: string;
  setValue: (v: string) => void;
  extra: string;
  setExtra: (v: string) => void;
  keyReady: boolean;
  onSubmit: (e: React.FormEvent) => void;
};

export function AddItemForm({ type, setType, title, setTitle, value, setValue, extra, setExtra, keyReady, onSubmit }: Props) {
  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 8, opacity: keyReady ? 1 : 0.5 }}>
      <div style={{ display: 'flex', gap: 8 }}>
        <select value={type} onChange={(e) => setType(e.target.value as ItemType)} style={{ padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }}>
          <option value="sifre">Şifre</option>
          <option value="kart">Kart</option>
        </select>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Başlık (örn. Gmail)" required style={{ flex: 1, padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }} />
      </div>
      <input value={value} onChange={(e) => setValue(e.target.value)} placeholder={type === 'sifre' ? 'Şifre' : 'Kart No'} required style={{ padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }} />
      <input value={extra} onChange={(e) => setExtra(e.target.value)} placeholder={type === 'sifre' ? 'Kullanıcı adı / Not' : 'SKT / CVC / Not'} style={{ padding: 8, borderRadius: 6, border: '1px solid #d1d5db' }} />
      <button disabled={!keyReady} type="submit" style={{ padding: 10, background: '#111827', color: 'white', border: 'none', borderRadius: 6, cursor: keyReady ? 'pointer' : 'not-allowed' }}>Ekle</button>
    </form>
  );
}


