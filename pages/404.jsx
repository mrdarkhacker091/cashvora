import { useRouter } from 'next/router';
import Logo from '../components/Logo';

export default function NotFound() {
  const router = useRouter();
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', minHeight: '100vh', padding: '24px', textAlign: 'center',
    }}>
      <Logo size="sm" />
      <div style={{ fontSize: '72px', fontWeight: '900', color: '#00e676', margin: '24px 0 8px' }}>404</div>
      <div style={{ fontSize: '18px', color: '#888', marginBottom: '32px' }}>Page not found.</div>
      <button
        onClick={() => router.push('/')}
        style={{
          background: 'linear-gradient(135deg, #ffd700, #ccac00)',
          color: '#000', border: 'none', borderRadius: '12px',
          padding: '14px 36px', fontWeight: '800', fontSize: '15px', cursor: 'pointer',
        }}
      >
        Go Home
      </button>
    </div>
  );
}
