import { useEffect, useState } from 'react';

export default function Toast({ message, type = 'success' }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 2700);
    return () => clearTimeout(t);
  }, []);

  if (!message) return null;

  const bg = type === 'error' ? '#c0392b' : '#00b359';
  const color = type === 'error' ? '#fff' : '#000';

  return (
    <div
      className={visible ? 'toast-enter' : 'toast-exit'}
      style={{
        position: 'fixed',
        bottom: '90px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 9999,
        backgroundColor: bg,
        color: color,
        padding: '12px 24px',
        borderRadius: '30px',
        fontWeight: '700',
        fontSize: '14px',
        maxWidth: '90vw',
        textAlign: 'center',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        pointerEvents: 'none',
        whiteSpace: 'nowrap',
      }}
    >
      {message}
    </div>
  );
}
