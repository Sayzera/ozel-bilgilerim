import React, { useEffect, useRef } from 'react';
import QRCode from 'qrcode';

type Props = {
  text: string;
  onClose: () => void;
};

export function QrModal({ text, onClose }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(canvasRef.current, text, { width: 220, errorCorrectionLevel: 'M' }).catch(() => {});
  }, [text]);

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 12, zIndex: 1000 }} onClick={onClose}>
      <div style={{ background: '#fff', borderRadius: 10, padding: 16, width: 280 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ fontWeight: 600 }}>QR ile paylaş</div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', fontSize: 18, cursor: 'pointer' }}>×</button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <canvas ref={canvasRef} />
        </div>
        <div style={{ marginTop: 8, color: '#6b7280', fontSize: 12 }}>Telefonunun kamerası veya bir QR okuyucu ile tara.</div>
      </div>
    </div>
  );
}


