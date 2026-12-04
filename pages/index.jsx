import { useState } from 'react';
import { useRouter } from 'next/router';
import Logo from '../components/Logo';

const HOW_IT_WORKS = [
  {
    num: '01',
    title: 'Sign Up',
    desc: 'Create your free CASHORA account using your Gmail address and choose a username. No ID required.',
  },
  {
    num: '02',
    title: 'Claim Your Bonus',
    desc: 'The moment you sign in, ₦10,000 is instantly credited to your wallet — no strings attached.',
  },
  {
    num: '03',
    title: 'Complete Tasks',
    desc: 'Join Telegram channels, follow social pages, complete daily check-ins, and earn ₦20,000 per task.',
  },
  {
    num: '04',
    title: 'Withdraw',
    desc: 'Reach the ₦200,000 threshold and withdraw straight to OPay, PalmPay, or Moniepoint.',
  },
];

const FAQS = [
  {
    q: 'Is CASHORA free to use?',
    a: 'Yes — 100% free. There are no signup fees, no subscriptions, and no hidden charges. CASHORA earns through its partner task ecosystem.',
  },
  {
    q: 'How do I earn money on CASHORA?',
    a: 'Four ways: (1) ₦10,000 welcome bonus on signup, (2) ₦10,000 daily login bonus, (3) ₦20,000 per task completed on the Rewards page, and (4) ₦15,000 per friend you refer.',
  },
  {
    q: 'What is the minimum withdrawal amount?',
    a: 'The minimum withdrawal is ₦200,000. This protects the system from abuse and ensures payouts are processed correctly.',
  },
  {
    q: 'What is a ZEFR code?',
    a: 'A ZEFR Withdrawal Authorization Code is a unique code required to bypass the standard 7-day payout delay. It is provided to verified users by CASHORA support.',
  },
  {
    q: 'Which banks and wallets are supported?',
    a: 'CASHORA currently supports OPay, PalmPay, and Moniepoint. Standard Nigerian bank support is coming soon.',
  },
];

export default function Landing() {
  const router = useRouter();
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div style={{ width: '100%', overflowX: 'hidden' }}>
      {/* Header */}
      <header style={{
        padding: '20px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #1a1a1a',
        position: 'sticky',
        top: 0,
        background: '#0a0a0a',
        zIndex: 50,
      }}>
        <Logo size="sm" />
        <button
          onClick={() => router.push('/login')}
          style={{
            background: 'linear-gradient(135deg, #ffd700, #ccac00)',
            color: '#000',
            border: 'none',
            borderRadius: '20px',
            padding: '8px 20px',
            fontWeight: '700',
            fontSize: '13px',
            cursor: 'pointer',
          }}
        >
          Login
        </button>
      </header>

      {/* Hero */}
      <section style={{ padding: '48px 20px 40px', textAlign: 'center' }}>
        <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'center' }}>
          <Logo size="lg" />
        </div>
        <h1 style={{
          fontSize: '36px',
          fontWeight: '900',
          letterSpacing: '2px',
          color: '#00e676',
          textTransform: 'uppercase',
          lineHeight: 1.1,
          marginBottom: '16px',
        }}>
          COMPLETE TASKS.<br />EARN BIG.
        </h1>
        <p style={{
          fontSize: '18px',
          color: '#aaa',
          lineHeight: 1.7,
          maxWidth: '380px',
          margin: '0 auto 32px',
        }}>
          The easiest way to earn real Naira online. Sign up today, claim your{' '}
          <span style={{ color: '#ffd700', fontWeight: '700' }}>₦10,000 welcome bonus</span>,
          and complete simple daily tasks to earn up to{' '}
          <span style={{ color: '#00e676', fontWeight: '700' }}>₦200,000 and beyond.</span>
        </p>
        <button
          onClick={() => router.push('/login')}
          style={{
            background: 'linear-gradient(135deg, #ffd700, #ccac00)',
            color: '#000',
            border: 'none',
            borderRadius: '14px',
            padding: '18px 48px',
            fontWeight: '800',
            fontSize: '16px',
            cursor: 'pointer',
            width: '100%',
            maxWidth: '360px',
          }}
        >
          Create Account / Login
        </button>

        {/* Stats strip */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '32px',
          marginTop: '36px',
          padding: '20px',
          background: '#141414',
          borderRadius: '16px',
          border: '1px solid #2a2a2a',
        }}>
          {[
            { val: '₦10K', label: 'Welcome Bonus' },
            { val: '₦200K', label: 'Daily Max' },
            { val: '₦15K', label: 'Per Referral' },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '22px', fontWeight: '800', color: '#ffd700' }}>{s.val}</div>
              <div style={{ fontSize: '11px', color: '#666', marginTop: '4px' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: '0 20px 40px' }}>
        <h2 style={{
          fontSize: '22px',
          fontWeight: '800',
          color: '#fff',
          marginBottom: '20px',
          textAlign: 'center',
        }}>
          How It Works
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {HOW_IT_WORKS.map((step) => (
            <div
              key={step.num}
              style={{
                background: '#141414',
                border: '1px solid #2a2a2a',
                borderRadius: '16px',
                padding: '20px',
                display: 'flex',
                gap: '16px',
                alignItems: 'flex-start',
              }}
            >
              <div style={{
                width: '44px',
                height: '44px',
                background: 'linear-gradient(135deg, #00e676, #00b359)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                fontSize: '14px',
                fontWeight: '800',
                color: '#000',
              }}>
                {step.num}
              </div>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '700', color: '#fff', marginBottom: '6px' }}>
                  {step.title}
                </div>
                <div style={{ fontSize: '14px', color: '#888', lineHeight: 1.6 }}>
                  {step.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Earnings Banner */}
      <section style={{ padding: '0 20px 40px' }}>
        <div style={{
          background: 'linear-gradient(135deg, #00e67618, #00b35910)',
          border: '1px solid #00e67630',
          borderRadius: '20px',
          padding: '28px 24px',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '13px', color: '#00e676', fontWeight: '700', marginBottom: '8px', letterSpacing: '1px' }}>
            EARNINGS BREAKDOWN
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { task: 'Welcome Bonus', amount: '₦10,000' },
              { task: 'Daily Login (×1)', amount: '₦10,000' },
              { task: 'Task × 10 tasks', amount: '₦200,000' },
              { task: '3 Referrals', amount: '₦45,000' },
            ].map((row) => (
              <div key={row.task} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 0',
                borderBottom: '1px solid #2a2a2a',
              }}>
                <span style={{ fontSize: '14px', color: '#aaa' }}>{row.task}</span>
                <span style={{ fontSize: '15px', fontWeight: '700', color: '#ffd700' }}>{row.amount}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px' }}>
              <span style={{ fontSize: '15px', fontWeight: '700', color: '#fff' }}>Total Potential</span>
              <span style={{ fontSize: '18px', fontWeight: '900', color: '#00e676' }}>₦265,000</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '0 20px 40px' }}>
        <h2 style={{
          fontSize: '22px',
          fontWeight: '800',
          color: '#fff',
          marginBottom: '16px',
          textAlign: 'center',
        }}>
          Frequently Asked Questions
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {FAQS.map((faq, i) => (
            <div
              key={i}
              style={{
                background: '#141414',
                border: `1px solid ${openFaq === i ? '#00e67640' : '#2a2a2a'}`,
                borderRadius: '14px',
                overflow: 'hidden',
                transition: 'border-color 0.2s ease',
              }}
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                style={{
                  width: '100%',
                  background: 'none',
                  border: 'none',
                  padding: '18px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  color: '#fff',
                  textAlign: 'left',
                }}
              >
                <span style={{ fontSize: '15px', fontWeight: '600' }}>{faq.q}</span>
                <span style={{
                  color: '#00e676',
                  fontSize: '20px',
                  lineHeight: 1,
                  transform: openFaq === i ? 'rotate(45deg)' : 'none',
                  transition: 'transform 0.2s ease',
                  flexShrink: 0,
                  marginLeft: '12px',
                }}>+</span>
              </button>
              {openFaq === i && (
                <div style={{ padding: '0 20px 18px', fontSize: '14px', color: '#888', lineHeight: 1.7 }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section style={{
        padding: '0 20px 60px',
        textAlign: 'center',
        background: 'linear-gradient(to top, #141414, transparent)',
      }}>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>
          Join thousands of Nigerians earning daily.
        </p>
        <button
          onClick={() => router.push('/login')}
          style={{
            background: 'linear-gradient(135deg, #ffd700, #ccac00)',
            color: '#000',
            border: 'none',
            borderRadius: '14px',
            padding: '18px 48px',
            fontWeight: '800',
            fontSize: '16px',
            cursor: 'pointer',
            width: '100%',
          }}
        >
          Get Started — It's Free
        </button>
        <p style={{ color: '#444', fontSize: '12px', marginTop: '16px' }}>
          © 2026 CASHORA. All rights reserved.
        </p>
      </section>
    </div>
  );
}
