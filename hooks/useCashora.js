import { useState, useEffect, useCallback, createContext, useContext } from 'react';

const SESSION_KEY = 'cashora_session';

const defaultSession = {
  username: '',
  email: '',
  balance: 10000,
  tasksCompleted: [],
  dailyClaimed: false,
  dailyClaimedAt: null,
  referrals: 0,
  selectedBank: null,
};

const CashoraContext = createContext(null);

export function CashoraProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [toast, setToast] = useState(null);

  // Load session from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // Reset daily claim if 24h has passed
        if (parsed.dailyClaimedAt) {
          const claimedAt = new Date(parsed.dailyClaimedAt);
          const now = new Date();
          const diffHours = (now - claimedAt) / 1000 / 60 / 60;
          if (diffHours >= 24) {
            parsed.dailyClaimed = false;
            parsed.dailyClaimedAt = null;
          }
        }
        setSession(parsed);
      }
    } catch (e) {
      // corrupted session
      localStorage.removeItem(SESSION_KEY);
    }
    setLoaded(true);
  }, []);

  const persist = useCallback((data) => {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Failed to persist session', e);
    }
  }, []);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToast({ message, type, id });
    setTimeout(() => setToast(null), 3000);
  }, []);

  const login = useCallback((username, email) => {
    const newSession = {
      ...defaultSession,
      username,
      email,
    };
    setSession(newSession);
    persist(newSession);
    return newSession;
  }, [persist]);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setSession(null);
  }, []);

  const claimDaily = useCallback(() => {
    if (!session) return false;
    if (session.dailyClaimed) {
      showToast('Already claimed today. Come back in 24 hours.', 'error');
      return false;
    }
    const updated = {
      ...session,
      balance: session.balance + 10000,
      dailyClaimed: true,
      dailyClaimedAt: new Date().toISOString(),
    };
    setSession(updated);
    persist(updated);
    showToast('₦10,000 daily bonus claimed!', 'success');
    return true;
  }, [session, persist, showToast]);

  const completeTask = useCallback((taskId) => {
    if (!session) return false;
    if (session.tasksCompleted.includes(taskId)) {
      showToast('Task already completed.', 'error');
      return false;
    }
    const updated = {
      ...session,
      balance: session.balance + 20000,
      tasksCompleted: [...session.tasksCompleted, taskId],
    };
    setSession(updated);
    persist(updated);
    showToast('₦20,000 earned! Task complete.', 'success');
    return true;
  }, [session, persist, showToast]);

  const withdraw = useCallback(({ bank, accountNumber, accountName, amount, zefrCode }) => {
    if (!session) return { ok: false, error: 'No session.' };

    if (!bank) return { ok: false, error: 'Select a bank.' };
    if (!accountNumber || accountNumber.length !== 10)
      return { ok: false, error: 'Enter a valid 10-digit account number.' };
    if (!accountName) return { ok: false, error: 'Enter account name.' };
    if (!amount || isNaN(amount)) return { ok: false, error: 'Enter a valid amount.' };
    if (Number(amount) < 200000)
      return { ok: false, error: 'Minimum withdrawal is ₦200,000.' };
    if (Number(amount) > session.balance)
      return { ok: false, error: 'Insufficient balance.' };
    if (!zefrCode || !['ZEFR-BYPASS-2026', 'ZEFR-ADMIN'].includes(zefrCode.trim().toUpperCase()))
      return { ok: false, error: 'Invalid ZEFR code.' };

    const updated = {
      ...session,
      balance: session.balance - Number(amount),
    };
    setSession(updated);
    persist(updated);
    showToast(`Withdrawal of ₦${Number(amount).toLocaleString()} sent!`, 'success');
    return { ok: true };
  }, [session, persist, showToast]);

  const setSelectedBank = useCallback((bank) => {
    if (!session) return;
    const updated = { ...session, selectedBank: bank };
    setSession(updated);
    persist(updated);
  }, [session, persist]);

  const isLoggedIn = !!session;

  return (
    <CashoraContext.Provider value={{
      session,
      loaded,
      isLoggedIn,
      toast,
      showToast,
      login,
      logout,
      claimDaily,
      completeTask,
      withdraw,
      setSelectedBank,
    }}>
      {children}
    </CashoraContext.Provider>
  );
}

export function useCashora() {
  const ctx = useContext(CashoraContext);
  if (!ctx) throw new Error('useCashora must be used inside CashoraProvider');
  return ctx;
}
