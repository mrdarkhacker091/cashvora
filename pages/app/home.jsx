import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useCashora } from '../../hooks/useCashora';
import BottomNav from '../../components/BottomNav';

const SERVICES = [
  { label: 'To OPay', icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
    </svg>
  )},
  { label: 'To Bank', icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
    </svg>
  )},
  { label: 'Save', icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>
    </svg>
  )},
  { label: 'Airtime', icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
    </svg>
  )},
  { label: 'Data', icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  )},
  { label: 'TV', icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="15" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/>
    </svg>
  )},
  { label: 'Electricity', icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  )},
  { label: 'Spend & Save', icon: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>
    </svg>
  )},
];

export default function Home() {
  const router = useRouter();
  const { session, loaded, isLoggedIn, showToast } = useCashora();

  useEffect(() => {
    if (loaded && !isLoggedIn) router.replace('/login');
  }, [loaded, isLoggedIn, router]);

  if (!loaded || !session) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <div style={{ color: '#00e676', fontSize: '14px' }}>Loading...</div>
    </div>
  );

  const initial = session.username?.[0]?.toUpperCase() || 'U';
  const bal = Number(session.balance).toLocaleString('en-NG', { minimumFractionDigits: 2 });

  return (
    <div style={{ width: '100%', paddingBottom: '80px' }}>
      {/* Header */}
      <div style={{
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid #1a1a1a',
        position: 'sticky',
        top: 0,
        background: '#0a0a0a',
        zIndex: 40,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px', height: '36px',
            background: 'linear-gradient(135deg, #00e676, #00b359)',
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '15px', fontWeight: '800', color: '#000',
          }}>
            {initial}
          </div>
          <div>
            <div style={{ fontSize: '11px', color: '#666' }}>Welcome back</div>
            <div style={{ fontSize: '14px', fontWeight: '700', color: '#fff' }}>
              Hi, {session.username}
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          {/* Support */}
          <div style={{ position: 'relative', cursor: 'pointer', color: '#666' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.44 2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.6a16 16 0 0 0 6.09 6.09l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
          </div>
          {/* Bell */}
          <div style={{ position: 'relative', cursor: 'pointer', color: '#666' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <span style={{
              position: 'absolute', top: '-5px', right: '-8px',
              background: '#ffd700', color: '#000', fontSize: '8px', fontWeight: '800',
              padding: '1px 3px', borderRadius: '8px', lineHeight: '12px',
            }}>99+</span>
          </div>
        </div>
      </div>

      {/* Balance Cards */}
      <div style={{ padding: '20px 20px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {/* Available */}
        <div style={{
          background: 'linear-gradient(135deg, #00b359 0%, #007a3d 100%)',
          borderRadius: '20px',
          padding: '20px 16px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.5px' }}>AVAILABLE</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
            </svg>
          </div>
          <div style={{ fontSize: '20px', fontWeight: '800', color: '#fff', letterSpacing: '-0.5px' }}>
            ₦{bal}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '6px' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#00e676" strokeWidth="2.5">
              <polyline points="18 15 12 9 6 15"/>
            </svg>
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)' }}>Earned +₦0.00</span>
          </div>
        </div>

        {/* Wealth */}
        <div style={{
          background: 'linear-gradient(135deg, #1a3a2a 0%, #0f2a1a 100%)',
          border: '1px solid #00e67626',
          borderRadius: '20px',
          padding: '20px 16px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.5px' }}>WEALTH</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
            </svg>
          </div>
          <div style={{ fontSize: '20px', fontWeight: '800', color: '#fff', letterSpacing: '2px' }}>••••</div>
          <div style={{ marginTop: '8px' }}>
            <span style={{
              fontSize: '10px', fontWeight: '700', color: '#ffd700',
              background: '#ffd70020', padding: '3px 8px', borderRadius: '20px',
            }}>Up to 18% p.a.</span>
          </div>
        </div>
      </div>

      {/* Interest bar */}
      <div style={{ padding: '12px 20px 0' }}>
        <div style={{
          background: '#141414',
          border: '1px solid #2a2a2a',
          borderRadius: '14px',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px', height: '32px',
              background: '#00e67614',
              borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00e676" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#666' }}>CASHORA Interest</div>
              <div style={{ fontSize: '13px', fontWeight: '700', color: '#00e676' }}>Earned +₦0.00</div>
            </div>
          </div>
          <span style={{ fontSize: '12px', color: '#00e676', cursor: 'pointer' }}>Transactions &gt;</span>
        </div>
      </div>

      {/* Services Grid */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{
          background: '#141414',
          border: '1px solid #2a2a2a',
          borderRadius: '20px',
          padding: '16px',
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '8px',
        }}>
          {SERVICES.map((svc) => (
            <button
              key={svc.label}
              onClick={() => showToast('Feature coming soon.', 'error')}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 4px',
              }}
            >
              <div style={{
                width: '44px', height: '44px',
                background: '#00e67614',
                borderRadius: '14px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#00e676',
              }}>
                {svc.icon}
              </div>
              <span style={{ fontSize: '10px', color: '#888', textAlign: 'center', lineHeight: 1.3 }}>{svc.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Task Shortcut Card */}
      <div style={{ padding: '16px 20px 0' }}>
        <div style={{
          background: '#141414',
          border: '1px solid #00e67630',
          borderRadius: '20px',
          padding: '20px',
          display: 'flex',
          gap: '16px',
          alignItems: 'center',
        }}>
          <div style={{
            width: '48px', height: '48px', flexShrink: 0,
            background: 'linear-gradient(135deg, #ffd70020, #ffd70010)',
            borderRadius: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffd700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 12 20 22 4 22 4 12"/>
              <rect x="2" y="7" width="20" height="5"/>
              <line x1="12" y1="22" x2="12" y2="7"/>
              <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
              <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '14px', fontWeight: '700', color: '#fff', marginBottom: '4px' }}>
              Complete Tasks, Earn Cash!
            </div>
            <div style={{ fontSize: '12px', color: '#777', marginBottom: '12px', lineHeight: 1.5 }}>
              Go to the Rewards tab to claim your daily bonus and complete high-paying tasks.
            </div>
            <button
              onClick={() => router.push('/app/rewards')}
              style={{
                background: 'linear-gradient(135deg, #00e676, #00b359)',
                color: '#000',
                border: 'none',
                borderRadius: '10px',
                padding: '9px 20px',
                fontWeight: '700',
                fontSize: '13px',
                cursor: 'pointer',
              }}
            >
              Go to Rewards
            </button>
          </div>
        </div>
      </div>

      {/* Recent activity placeholder */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <span style={{ fontSize: '15px', fontWeight: '700', color: '#fff' }}>Recent Activity</span>
          <span style={{ fontSize: '12px', color: '#00e676', cursor: 'pointer' }}>View all</span>
        </div>
        <div style={{
          background: '#141414',
          border: '1px solid #2a2a2a',
          borderRadius: '16px',
          padding: '20px',
          textAlign: 'center',
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.5" style={{ margin: '0 auto 10px' }}>
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <p style={{ color: '#555', fontSize: '13px' }}>No transactions yet. Complete tasks to get started.</p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
