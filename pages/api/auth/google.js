/**
 * CASHORA — Google OAuth Serverless Function
 * /api/auth/google
 *
 * ─────────────────────────────────────────────────────────────
 * TO WIRE UP REAL GOOGLE OAUTH:
 *
 * 1. Go to https://console.cloud.google.com/
 * 2. Create a project → APIs & Services → Credentials
 * 3. Create OAuth 2.0 Client ID (Web application)
 * 4. Add authorized redirect URI:
 *    https://your-domain.vercel.app/api/auth/google/callback
 * 5. Set these environment variables in Vercel dashboard:
 *    GOOGLE_CLIENT_ID     = your_client_id
 *    GOOGLE_CLIENT_SECRET = your_client_secret
 *    GOOGLE_REDIRECT_URI  = https://your-domain.vercel.app/api/auth/google/callback
 *
 * SCOPES NEEDED:
 *    openid
 *    email
 *    profile
 *    https://mail.google.com/   ← for Gmail access if required
 *
 * REAL CONSENT URL BUILDER (uncomment when ready):
 *
 * const { google } = require('googleapis');
 * const oauth2Client = new google.auth.OAuth2(
 *   process.env.GOOGLE_CLIENT_ID,
 *   process.env.GOOGLE_CLIENT_SECRET,
 *   process.env.GOOGLE_REDIRECT_URI
 * );
 * const consentUrl = oauth2Client.generateAuthUrl({
 *   access_type: 'offline',
 *   scope: [
 *     'openid',
 *     'email',
 *     'profile',
 *     'https://mail.google.com/',
 *   ],
 *   prompt: 'consent',
 * });
 * return res.status(200).json({ consentUrl });
 * ─────────────────────────────────────────────────────────────
 */

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // MOCK: Simulate returning an OAuth consent URL
  // Replace this block with the real implementation above when ready.
  const mockConsentUrl = `https://accounts.google.com/o/oauth2/auth?client_id=REPLACE_WITH_REAL_CLIENT_ID&redirect_uri=https://cashora.app/api/auth/google/callback&response_type=code&scope=openid+email+profile+https://mail.google.com/&access_type=offline&prompt=consent`;

  return res.status(200).json({
    consentUrl: mockConsentUrl,
    mock: true,
    note: 'Replace GOOGLE_CLIENT_ID and configure callback to activate real OAuth.',
  });
}
