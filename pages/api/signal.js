/**
 * CASHORA — Live Signal API
 * /api/signal
 *
 * Returns a simple reward signal string for the rewards page.
 * Extend this with real data or partner API hooks later.
 */

const SIGNALS = [
  'TASK_BONUS_ACTIVE',
  'REFERRAL_DOUBLE_ON',
  'DAILY_STREAK_BONUS',
  'VIP_SLOT_OPEN',
  'WITHDRAWAL_FAST_TRACK',
];

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const signal = SIGNALS[Math.floor(Math.random() * SIGNALS.length)];

  return res.status(200).json({
    signal,
    timestamp: new Date().toISOString(),
    active: true,
  });
}
