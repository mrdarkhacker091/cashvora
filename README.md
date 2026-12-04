# CASHORA

Naira-based reward and task platform. Emerald/gold fintech UI. Next.js + Tailwind.

## Stack

- **Next.js 14** (Pages Router)
- **React 18** with `.jsx` files
- **Tailwind CSS** (custom emerald/gold palette)
- **Vercel** serverless functions in `/pages/api`
- **localStorage** for session persistence

## Local Setup

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel
# Follow prompts — select Next.js, deploy
```

Or connect your GitHub repo to Vercel dashboard for auto-deploy on push.

## Routes

| Route | Description |
|---|---|
| `/` | Landing page (public) |
| `/login` | Login / sign-up |
| `/app/home` | Dashboard |
| `/app/rewards` | Task wall |
| `/app/refer` | Referral system |
| `/app/wallet` | Withdrawal |

## Session Structure

Stored in `localStorage` under key `cashora_session`:

```json
{
  "username": "Jerry",
  "email": "jerry@gmail.com",
  "balance": 10000,
  "tasksCompleted": [],
  "dailyClaimed": false,
  "dailyClaimedAt": null,
  "referrals": 0,
  "selectedBank": null
}
```

## Google OAuth (activate when ready)

1. Create credentials at https://console.cloud.google.com
2. Set env vars in Vercel dashboard:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `GOOGLE_REDIRECT_URI`
3. Uncomment the real implementation in `/pages/api/auth/google.js`

## ZEFR Codes (for testing)

- `ZEFR-BYPASS-2026`
- `ZEFR-ADMIN`

## Withdrawal Rules

- Minimum: ₦200,000
- Supported banks: OPay, PalmPay, Moniepoint
- ZEFR code required

## Earnings

| Action | Amount |
|---|---|
| Welcome bonus | ₦10,000 |
| Daily login | ₦10,000/day |
| Per task (×10) | ₦20,000 each |
| Per referral | ₦15,000 each |
