import React from 'react';
import type { SecureItem } from '../../types';
import { ItemRow } from './ItemRow';

type Props = {
  items: SecureItem[];
  onDelete: (id: string) => void;
  onCopy: (text: string) => void;
  onShowQr: (text: string) => void;
};

export function ItemList({ items, onDelete, onCopy, onShowQr }: Props) {
  if (items.length === 0) {
    return <div style={{ color: '#6b7280', fontSize: 13 }}>Kayıt yok.</div>;
  }
  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
      {items.map((i) => (
        <ItemRow key={i.id} item={i} onDelete={onDelete} onCopy={onCopy} onShowQr={onShowQr} />
      ))}
    </ul>
  );
}


