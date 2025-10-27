# AI-Powered Collaborative Platform

## OAuth Setup Instructions

To enable Google and GitHub OAuth authentication, you need to configure OAuth providers in your Supabase project:

### 1. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client IDs"
5. Set Application type to "Web application"
6. Add Authorized redirect URIs:
   ```
   https://your-project-ref.supabase.co/auth/v1/callback
   ```
7. Copy Client ID and Client Secret
8. In Supabase Dashboard → Authentication → Providers → Google:
   - Enable Google provider
   - Add Client ID and Client Secret
   - Set Redirect URL to: `https://your-domain.com/auth/callback`

### 2. GitHub OAuth Setup

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in:
   - Application name: Your app name
   - Homepage URL: Your app URL
   - Authorization callback URL: `https://your-project-ref.supabase.co/auth/v1/callback`
4. Copy Client ID and Client Secret
5. In Supabase Dashboard → Authentication → Providers → GitHub:
   - Enable GitHub provider
   - Add Client ID and Client Secret
   - Set Redirect URL to: `https://your-domain.com/auth/callback`

### 3. Update Site URL in Supabase

In Supabase Dashboard → Authentication → URL Configuration:
- Site URL: `https://your-domain.com`
- Redirect URLs: Add `https://your-domain.com/auth/callback`

### 4. Environment Variables

Make sure your `.env` file has:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Common OAuth Issues

1. **"OAuth provider not configured"** - Make sure providers are enabled in Supabase
2. **"Invalid redirect URI"** - Check redirect URLs match exactly
3. **"Access denied"** - Verify OAuth app settings in Google/GitHub
4. **CORS errors** - Ensure Site URL is set correctly in Supabase

## Testing OAuth

1. Click "Google" or "GitHub" button on login/signup page
2. You should be redirected to the provider's auth page
3. After authorization, you'll be redirected back to `/auth/callback`
4. The app will complete authentication and redirect to dashboard