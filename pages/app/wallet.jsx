import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useCashora } from '../../hooks/useCashora';
import BottomNav from '../../components/BottomNav';

const BANKS = [
  { id: 'opay', name: 'OPay', color: '#00b359', bg: '#00b35920' },
  { id: 'palmpay', name: 'PalmPay', color: '#8b5cf6', bg: '#8b5cf620' },
  { id: 'moniepoint', name: 'Moniepoint', color: '#3b82f6', bg: '#3b82f620' },
];

export default function Wallet() {
  const router = useRouter();
  const { session, loaded, isLoggedIn, withdraw, logout, showToast } = useCashora();

  const [form, setForm] = useState({
    bank: '',
    accountNumber: '',
    accountName: '',
    amount: '',
    zefrCode: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (loaded && !isLoggedIn) router.replace('/login');
  }, [loaded, isLoggedIn, router]);

  if (!loaded || !session) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <div style={{ color: '#00e676', fontSize: '14px' }}>Loading...</div>
    </div>
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }));
  };

  const handleBankSelect = (bankId) => {
    setForm((f) => ({ ...f, bank: bankId }));
    if (errors.bank) setErrors((er) => ({ ...er, bank: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));

    const result = withdraw({
      bank: form.bank,
      accountNumber: form.accountNumber,
      accountName: form.accountName,
      amount: form.amount,
      zefrCode: form.zefrCode,
    });

    if (result.ok) {
      setForm({ bank: '', accountNumber: '', accountName: '', amount: '', zefrCode: '' });
    } else {
      showToast(result.error, 'error');
    }
    setSubmitting(false);
  };

  const handleLogout = () => {
    logout();
    router.replace('/');
  };

  const bal = Number(session.balance);
  const amountNum = Number(form.amount);
  const belowMin = form.amount && amountNum < 200000;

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
        <h1 style={{ fontSize: '22px', fontWeight: '800', color: '#fff', marginBottom: '4px' }}>Wallet</h1>
        <p style={{ fontSize: '13px', color: '#666' }}>Withdraw to your local bank</p>
      </div>

      {/* Balance card */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{
          background: 'linear-gradient(135deg, #2a1f00, #1a3a2a)',
          border: '1px solid #ffd70030',
          borderRadius: '24px',
          padding: '28px 24px',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '12px', color: '#888', letterSpacing: '1px', marginBottom: '8px' }}>
            TOTAL BALANCE
          </div>
          <div style={{ fontSize: '42px', fontWeight: '900', color: '#ffd700', lineHeight: 1, marginBottom: '10px' }}>
            ₦{bal.toLocaleString()}
          </div>
          <div style={{
            display: 'inline-block',
            background: bal >= 200000 ? '#00e67620' : '#ff444420',
            color: bal >= 200000 ? '#00e676' : '#ff6666',
            fontSize: '12px',
            fontWeight: '700',
            padding: '6px 16px',
            borderRadius: '20px',
          }}>
            {bal >= 200000 ? '✓ Eligible for withdrawal' : `₦${(200000 - bal).toLocaleString()} more needed`}
          </div>
          <div style={{ fontSize: '12px', color: '#555', marginTop: '10px' }}>
            Min. withdrawal: ₦200,000
          </div>
        </div>
      </div>

      {/* Withdrawal form */}
      <form onSubmit={handleSubmit} style={{ padding: '20px 20px 0' }}>
        {/* Bank selector */}
        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '12px', color: '#888', fontWeight: '600', letterSpacing: '0.5px', marginBottom: '10px' }}>
            SELECT BANK
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
            {BANKS.map((bank) => {
              const selected = form.bank === bank.id;
              return (
                <button
                  key={bank.id}
                  type="button"
                  onClick={() => handleBankSelect(bank.id)}
                  style={{
                    background: selected ? bank.bg : '#141414',
                    border: `2px solid ${selected ? bank.color : '#2a2a2a'}`,
                    borderRadius: '14px',
                    padding: '14px 8px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{
                    width: '32px', height: '32px',
                    background: bank.bg,
                    borderRadius: '8px',
                    margin: '0 auto 8px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={bank.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>
                    </svg>
                  </div>
                  <span style={{ fontSize: '12px', fontWeight: '700', color: selected ? bank.color : '#888' }}>
                    {bank.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Account number */}
        <div style={{ marginBottom: '14px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#888', marginBottom: '6px', letterSpacing: '0.5px' }}>
            ACCOUNT NUMBER
          </label>
          <input
            type="tel"
            name="accountNumber"
            value={form.accountNumber}
            onChange={handleChange}
            placeholder="10-digit account number"
            maxLength={10}
            inputMode="numeric"
            style={{
              width: '100%',
              background: '#141414',
              border: '1px solid #2a2a2a',
              borderRadius: '12px',
              padding: '15px 16px',
              fontSize: '15px',
              color: '#fff',
              outline: 'none',
              letterSpacing: '2px',
            }}
            onFocus={(e) => e.target.style.borderColor = '#00e676'}
            onBlur={(e) => e.target.style.borderColor = '#2a2a2a'}
          />
        </div>

        {/* Account name */}
        <div style={{ marginBottom: '14px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#888', marginBottom: '6px', letterSpacing: '0.5px' }}>
            ACCOUNT NAME
          </label>
          <input
            type="text"
            name="accountName"
            value={form.accountName}
            onChange={handleChange}
            placeholder="Full name on account"
            style={{
              width: '100%',
              background: '#141414',
              border: '1px solid #2a2a2a',
              borderRadius: '12px',
              padding: '15px 16px',
              fontSize: '15px',
              color: '#fff',
              outline: 'none',
            }}
            onFocus={(e) => e.target.style.borderColor = '#00e676'}
            onBlur={(e) => e.target.style.borderColor = '#2a2a2a'}
          />
        </div>

        {/* Amount */}
        <div style={{ marginBottom: '6px' }}>
          <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', color: '#888', marginBottom: '6px', letterSpacing: '0.5px' }}>
            AMOUNT (₦)
          </label>
          <div style={{ position: 'relative' }}>
            <span style={{
              position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)',
              fontSize: '16px', color: '#ffd700', fontWeight: '700',
            }}>₦</span>
            <input
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              placeholder="0"
              min="0"
              style={{
                width: '100%',
                background: '#141414',
                border: `1px solid ${belowMin ? '#ff444460' : '#2a2a2a'}`,
                borderRadius: '12px',
                padding: '15px 16px 15px 36px',
                fontSize: '15px',
                color: '#fff',
                outline: 'none',
              }}
              onFocus={(e) => e.target.style.borderColor = belowMin ? '#ff4444' : '#00e676'}
              onBlur={(e) => e.target.style.borderColor = belowMin ? '#ff444460' : '#2a2a2a'}
            />
          </div>
        </div>

        {/* Min warning */}
        {belowMin && (
          <div style={{
            background: '#ff444415',
            border: '1px solid #ff444430',
            borderRadius: '10px',
            padding: '10px 14px',
            fontSize: '12px',
            color: '#ff6666',
            marginBottom: '14px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff6666" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            Minimum withdrawal amount is ₦200,000
          </div>
        )}

        {/* ZEFR Code */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block', fontSize: '12px', fontWeight: '700',
            color: '#ffd700', marginBottom: '6px', letterSpacing: '0.5px',
          }}>
            ZEFR WITHDRAWAL CODE
          </label>
          <input
            type="text"
            name="zefrCode"
            value={form.zefrCode}
            onChange={(e) => handleChange({ target: { name: 'zefrCode', value: e.target.value.toUpperCase() } })}
            placeholder="ZEFR-XXXX-XXXX"
            style={{
              width: '100%',
              background: '#141414',
              border: '1px solid #ffd70030',
              borderRadius: '12px',
              padding: '15px 16px',
              fontSize: '15px',
              color: '#ffd700',
              outline: 'none',
              fontFamily: 'monospace',
              letterSpacing: '1px',
            }}
            onFocus={(e) => e.target.style.borderColor = '#ffd700'}
            onBlur={(e) => e.target.style.borderColor = '#ffd70030'}
          />
          <div style={{ fontSize: '12px', color: '#666', marginTop: '6px', lineHeight: 1.5 }}>
            Required to bypass the payout delay. Contact support if you don't have a ZEFR code.
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitting}
          style={{
            width: '100%',
            background: submitting ? '#555' : 'linear-gradient(135deg, #ffd700, #ccac00)',
            color: '#000',
            border: 'none',
            borderRadius: '14px',
            padding: '17px',
            fontWeight: '800',
            fontSize: '16px',
            cursor: submitting ? 'not-allowed' : 'pointer',
          }}
        >
          {submitting ? 'Processing...' : 'Withdraw Now'}
        </button>
      </form>

      {/* Transaction history placeholder */}
      <div style={{ padding: '24px 20px 0' }}>
        <div style={{ fontSize: '15px', fontWeight: '700', color: '#fff', marginBottom: '12px' }}>
          Withdrawal History
        </div>
        <div style={{
          background: '#141414',
          border: '1px solid #2a2a2a',
          borderRadius: '16px',
          padding: '24px',
          textAlign: 'center',
        }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="1.5" style={{ margin: '0 auto 10px' }}>
            <path d="M20 12V22H4V12"/>
            <path d="M22 7H2v5h20V7z"/>
            <path d="M12 22V7"/>
          </svg>
          <p style={{ color: '#555', fontSize: '13px' }}>No withdrawals yet.</p>
        </div>
      </div>

      {/* Logout */}
      <div style={{ padding: '24px 20px 0' }}>
        <button
          onClick={handleLogout}
          style={{
            width: '100%',
            background: 'transparent',
            border: '1px solid #ff444430',
            borderRadius: '14px',
            padding: '15px',
            color: '#ff6666',
            fontWeight: '700',
            fontSize: '14px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff6666" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          Logout
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
