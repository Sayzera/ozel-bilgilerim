import React from 'react';

type Props = {
  masterPassword: string;
  setMasterPassword: (v: string) => void;
  canUnlock: boolean;
  error: string | null;
  attemptedUnlock: boolean;
};

export function MasterPassword({ masterPassword, setMasterPassword, canUnlock, error, attemptedUnlock }: Props) {
  return (
    <div style={{ background: '#f3f4f6', padding: 8, borderRadius: 8, marginBottom: 12 }}>
      <label style={{ display: 'block', fontSize: 12, color: '#374151' }}>Ana Parola (en az 6 karakter)</label>
      <input
        type="password"
        value={masterPassword}
        onChange={(e) => setMasterPassword(e.target.value)}
        placeholder="Ana parolayı girin"
        style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #d1d5db', marginTop: 4 }}
      />
      {!canUnlock && <div style={{ color: '#6b7280', fontSize: 12, marginTop: 6 }}>Veriler parola ile çözülecek.</div>}
      {attemptedUnlock && error && <div style={{ color: '#b91c1c', fontSize: 12, marginTop: 6 }}>{error}</div>}
    </div>
  );
}


