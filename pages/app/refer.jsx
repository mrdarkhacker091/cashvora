import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useCashora } from '../../hooks/useCashora';
import BottomNav from '../../components/BottomNav';

export default function Refer() {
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

  const referralLink = `https://cashora.app/join?ref=${session.username}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink).then(() => {
      showToast('Referral link copied!', 'success');
    }).catch(() => {
      showToast('Copy failed — try manually.', 'error');
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join CASHORA — Earn ₦10,000 Free',
          text: `Sign up on CASHORA using my link and get a ₦10,000 welcome bonus! I'll earn ₦15,000 when you join.`,
          url: referralLink,
        });
      } catch (e) {
        // User cancelled share
      }
    } else {
      handleCopy();
    }
  };

  const earnedFromReferrals = session.referrals * 15000;

  return (
    <div style={{ width: '100%', paddingBottom: '90px' }}>
      {/* Header */}
      <div style={{
        padding: '20px 20px 16px',
        borderBottom: '1px solid #1a1a1a',
        position: 'sticky',
        top: 0,
        background: '#0a0a0a',
        zIndex: 40,
      }}>
        <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#fff', marginBottom: '4px' }}>
          Invite Friends
        </h1>
        <p style={{ fontSize: '13px', color: '#666' }}>Earn ₦15,000 for every friend who joins</p>
      </div>

      {/* Hero reward card */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{
          background: 'linear-gradient(135deg, #2a1f00 0%, #1a3a2a 100%)',
          border: '1px solid #ffd70030',
          borderRadius: '24px',
          padding: '32px 20px',
          textAlign: 'center',
        }}>
          {/* Gift icon */}
          <div style={{
            width: '64px', height: '64px',
            background: '#ffd70020',
            borderRadius: '20px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ffd700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 12 20 22 4 22 4 12"/>
              <rect x="2" y="7" width="20" height="5"/>
              <line x1="12" y1="22" x2="12" y2="7"/>
              <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
              <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
            </svg>
          </div>
          <div style={{ fontSize: '52px', fontWeight: '900', color: '#ffd700', lineHeight: 1, marginBottom: '8px' }}>
            ₦15,000
          </div>
          <div style={{ fontSize: '14px', fontWeight: '600', color: '#888', letterSpacing: '2px', marginBottom: '8px' }}>
            PER REFERRAL
          </div>
          <div style={{ fontSize: '13px', color: '#666', lineHeight: 1.6 }}>
            Your friend also gets a ₦10,000 welcome bonus when they sign up with your link.
          </div>
        </div>
      </div>

      {/* Referral link box */}
      <div style={{ padding: '16px 20px 0' }}>
        <div style={{ fontSize: '12px', color: '#888', fontWeight: '600', letterSpacing: '0.5px', marginBottom: '8px' }}>
          YOUR REFERRAL LINK
        </div>
        <div style={{
          background: '#141414',
          border: '1px solid #2a2a2a',
          borderRadius: '14px',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          <div style={{
            flex: 1,
            fontSize: '13px',
            color: '#00e676',
            fontFamily: 'monospace',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {referralLink}
          </div>
          <button
            onClick={handleCopy}
            style={{
              background: '#00e67614',
              border: '1px solid #00e67630',
              borderRadius: '10px',
              padding: '8px 16px',
              color: '#00e676',
              fontSize: '13px',
              fontWeight: '700',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            Copy
          </button>
        </div>
      </div>

      {/* Share button */}
      <div style={{ padding: '12px 20px 0' }}>
        <button
          onClick={handleShare}
          style={{
            width: '100%',
            background: 'linear-gradient(135deg, #ffd700, #ccac00)',
            color: '#000',
            border: 'none',
            borderRadius: '14px',
            padding: '17px',
            fontWeight: '800',
            fontSize: '16px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
          Share Invite Link
        </button>
      </div>

      {/* Stats row */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{
          background: '#141414',
          border: '1px solid #2a2a2a',
          borderRadius: '16px',
          padding: '20px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
        }}>
          {[
            { label: 'Friends', value: session.referrals },
            { label: 'Pending', value: 0 },
            { label: 'Earned', value: `₦${earnedFromReferrals.toLocaleString()}` },
          ].map((stat, i) => (
            <div
              key={stat.label}
              style={{
                textAlign: 'center',
                borderRight: i < 2 ? '1px solid #2a2a2a' : 'none',
              }}
            >
              <div style={{ fontSize: '22px', fontWeight: '800', color: i === 2 ? '#ffd700' : '#fff' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '11px', color: '#666', marginTop: '4px' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How referrals work */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ fontSize: '15px', fontWeight: '700', color: '#fff', marginBottom: '12px' }}>
          How it works
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {[
            { step: '1', text: 'Share your unique referral link with a friend.' },
            { step: '2', text: 'Your friend signs up and completes their first task.' },
            { step: '3', text: 'You instantly receive ₦15,000 credited to your balance.' },
          ].map((item) => (
            <div key={item.step} style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              background: '#141414',
              border: '1px solid #2a2a2a',
              borderRadius: '12px',
              padding: '14px 16px',
            }}>
              <div style={{
                width: '28px', height: '28px', flexShrink: 0,
                background: 'linear-gradient(135deg, #00e676, #00b359)',
                borderRadius: '8px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '13px', fontWeight: '800', color: '#000',
              }}>
                {item.step}
              </div>
              <span style={{ fontSize: '14px', color: '#aaa', lineHeight: 1.5 }}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
