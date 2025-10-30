import React from 'react';
import type { SecureItem } from '../../types';

type Props = {
  item: SecureItem;
  onDelete: (id: string) => void;
  onCopy: (text: string) => void;
  onShowQr: (text: string) => void;
};

function mask(value: string): string {
  if (!value) return '';
  return '•'.repeat(Math.min(value.length, 64));
}

export function ItemRow({ item, onDelete, onCopy, onShowQr }: Props) {
  return (
    <li style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600 }}>{item.title} <span style={{ color: '#6b7280', fontWeight: 400 }}>({item.type === 'sifre' ? 'Şifre' : 'Kart'})</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 12, color: '#111827', wordBreak: 'break-all' }}>
              {item.type === 'sifre' ? mask(item.value) : item.value}
            </div>
            {item.type === 'sifre' && (
              <>
                <button onClick={() => onCopy(item.value)} style={{ background: '#f3f4f6', color: '#111827', border: '1px solid #e5e7eb', padding: '4px 8px', borderRadius: 6, cursor: 'pointer' }}>Kopyala</button>
                <button onClick={() => onShowQr(item.value)} style={{ background: '#f3f4f6', color: '#111827', border: '1px solid #e5e7eb', padding: '4px 8px', borderRadius: 6, cursor: 'pointer' }}>QR</button>
              </>
            )}
          </div>
          {item.extra && <div style={{ fontSize: 12, color: '#374151' }}>{item.extra}</div>}
        </div>
        <button onClick={() => onDelete(item.id)} style={{ background: 'transparent', color: '#b91c1c', border: '1px solid #fecaca', padding: '6px 10px', borderRadius: 6, cursor: 'pointer' }}>Sil</button>
      </div>
    </li>
  );
}


