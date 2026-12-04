import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useCashora } from '../../hooks/useCashora';
import BottomNav from '../../components/BottomNav';

const TASKS = [
  { id: 'tg_main', title: 'Join Main Telegram Channel', desc: 'Join our primary Telegram channel for daily updates and announcements.', url: 'https://t.me/' },
  { id: 'tg_2', title: 'Join Telegram Group 2', desc: 'Join our second Telegram community group for bonus content and tips.', url: 'https://t.me/' },
  { id: 'tg_3', title: 'Join Telegram Group 3', desc: 'Join our third Telegram group for exclusive member-only deals.', url: 'https://t.me/' },
  { id: 'twitter', title: 'Follow on X (Twitter)', desc: 'Follow the official CASHORA account on X for the latest news and giveaways.', url: 'https://x.com/' },
  { id: 'youtube', title: 'Subscribe on YouTube', desc: 'Subscribe to our YouTube channel and never miss a tutorial or payout proof.', url: 'https://youtube.com/' },
  { id: 'whatsapp', title: 'Join WhatsApp Group', desc: 'Join the CASHORA WhatsApp community for real-time task alerts.', url: 'https://wa.me/' },
  { id: 'partner_app', title: 'Download Partner App', desc: 'Download our partner mobile app and launch it once to verify completion.', url: '#' },
  { id: 'promo_video', title: 'Watch Promo Video', desc: 'Watch the full 2-minute CASHORA promo video on our platform.', url: '#' },
  { id: 'survey', title: 'Complete Survey', desc: 'Fill out a short 5-question survey about your earning preferences.', url: '#' },
  { id: 'tg_vip', title: 'Join VIP Telegram', desc: 'Get exclusive access to the CASHORA VIP Telegram channel for top earners.', url: 'https://t.me/' },
];

function TaskCard({ task, completed, onClaim }) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (completed || loading) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    onClaim(task.id);
    setLoading(false);
  };

  return (
    <div style={{
      background: '#141414',
      border: `1px solid ${completed ? '#00e67640' : '#2a2a2a'}`,
      borderRadius: '16px',
      padding: '18px',
      transition: 'border-color 0.2s ease',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
        <div style={{ fontSize: '14px', fontWeight: '700', color: '#fff', flex: 1, paddingRight: '12px', lineHeight: 1.4 }}>
          {task.title}
        </div>
        <span style={{
          background: completed ? '#00e67620' : '#ffd70020',
          color: completed ? '#00e676' : '#ffd700',
          fontSize: '12px',
          fontWeight: '800',
          padding: '4px 10px',
          borderRadius: '20px',
          whiteSpace: 'nowrap',
          flexShrink: 0,
        }}>
          {completed ? 'Done ✓' : '₦20,000'}
        </span>
      </div>
      <div style={{ fontSize: '13px', color: '#777', marginBottom: '14px', lineHeight: 1.6 }}>
        {task.desc}
      </div>
      <button
        onClick={handleClick}
        disabled={completed || loading}
        style={{
          width: '100%',
          background: completed
            ? 'transparent'
            : loading
            ? '#1a3a2a'
            : 'linear-gradient(135deg, #00e676, #00b359)',
          color: completed ? '#00e676' : '#000',
          border: completed ? '1px solid #00e67640' : 'none',
          borderRadius: '10px',
          padding: '11px',
          fontWeight: '700',
          fontSize: '13px',
          cursor: completed || loading ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
        }}
      >
        {completed ? (
          <>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00e676" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Completed
          </>
        ) : loading ? (
          'Verifying...'
        ) : (
          'Join & Earn ₦20,000'
        )}
      </button>
    </div>
  );
}

export default function Rewards() {
  const router = useRouter();
  const { session, loaded, isLoggedIn, claimDaily, completeTask } = useCashora();

  useEffect(() => {
    if (loaded && !isLoggedIn) router.replace('/login');
  }, [loaded, isLoggedIn, router]);

  if (!loaded || !session) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <div style={{ color: '#00e676', fontSize: '14px' }}>Loading...</div>
    </div>
  );

  const totalEarnable = TASKS.length * 20000;
  const earned = session.tasksCompleted.length * 20000;
  const progress = Math.min((earned / totalEarnable) * 100, 100);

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
          Rewards &amp; Tasks
        </h1>
        <p style={{ fontSize: '13px', color: '#666' }}>Complete tasks to grow your balance</p>
      </div>

      {/* Balance pill */}
      <div style={{ padding: '16px 20px 0' }}>
        <div style={{
          background: 'linear-gradient(135deg, #1a3a2a, #0f2a1a)',
          border: '1px solid #00e67630',
          borderRadius: '16px',
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <div>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>Current Balance</div>
            <div style={{ fontSize: '24px', fontWeight: '800', color: '#00e676' }}>
              ₦{Number(session.balance).toLocaleString()}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '12px', color: '#666', marginBottom: '4px' }}>Tasks Done</div>
            <div style={{ fontSize: '24px', fontWeight: '800', color: '#ffd700' }}>
              {session.tasksCompleted.length}/{TASKS.length}
            </div>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ padding: '12px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
          <span style={{ fontSize: '12px', color: '#666' }}>Progress to ₦200,000</span>
          <span style={{ fontSize: '12px', color: '#00e676', fontWeight: '700' }}>{Math.round(progress)}%</span>
        </div>
        <div style={{ background: '#2a2a2a', borderRadius: '10px', height: '8px', overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #00e676, #ffd700)',
            borderRadius: '10px',
            transition: 'width 0.4s ease',
          }} />
        </div>
      </div>

      {/* Daily Bonus Card */}
      <div style={{ padding: '16px 20px 0' }}>
        <div style={{
          background: 'linear-gradient(135deg, #2a1f00, #1a1300)',
          border: '1px solid #ffd70040',
          borderRadius: '20px',
          padding: '20px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
            <div>
              <div style={{ fontSize: '16px', fontWeight: '800', color: '#ffd700', marginBottom: '4px' }}>
                Daily Login Bonus
              </div>
              <div style={{ fontSize: '13px', color: '#888', lineHeight: 1.5 }}>
                Come back every 24 hours to claim your free daily reward.
              </div>
            </div>
            <span style={{
              background: '#ffd70020',
              color: '#ffd700',
              fontSize: '13px',
              fontWeight: '800',
              padding: '6px 12px',
              borderRadius: '20px',
              flexShrink: 0,
              marginLeft: '12px',
            }}>₦10,000/day</span>
          </div>
          {session.dailyClaimed && (
            <div style={{
              background: '#00e67610',
              border: '1px solid #00e67630',
              borderRadius: '10px',
              padding: '8px 12px',
              fontSize: '12px',
              color: '#00e676',
              marginBottom: '12px',
            }}>
              ✓ Claimed today — come back in 24 hours for your next bonus.
            </div>
          )}
          <button
            onClick={claimDaily}
            disabled={session.dailyClaimed}
            style={{
              width: '100%',
              background: session.dailyClaimed
                ? 'transparent'
                : 'linear-gradient(135deg, #ffd700, #ccac00)',
              color: session.dailyClaimed ? '#ffd700' : '#000',
              border: session.dailyClaimed ? '1px solid #ffd70040' : 'none',
              borderRadius: '12px',
              padding: '14px',
              fontWeight: '800',
              fontSize: '15px',
              cursor: session.dailyClaimed ? 'not-allowed' : 'pointer',
            }}
          >
            {session.dailyClaimed ? 'Already Claimed Today' : 'Claim Daily Bonus — ₦10,000'}
          </button>
        </div>
      </div>

      {/* Task list */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
          <span style={{ fontSize: '16px', fontWeight: '800', color: '#fff' }}>Available Tasks</span>
          <span style={{ fontSize: '12px', color: '#666' }}>₦20,000 each</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {TASKS.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              completed={session.tasksCompleted.includes(task.id)}
              onClaim={completeTask}
            />
          ))}
        </div>
      </div>

      {/* Footer note */}
      <div style={{ padding: '20px 20px 0', textAlign: 'center' }}>
        <div style={{
          background: '#141414',
          border: '1px solid #2a2a2a',
          borderRadius: '14px',
          padding: '16px',
          fontSize: '13px',
          color: '#666',
          lineHeight: 1.6,
        }}>
          More tasks added weekly. Complete all tasks to reach ₦200,000 and unlock your withdrawal!
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
