# Environment Variables Setup

To fix the GitHub login flow, you need to create a `.env.local` file in the root of your project with the following variables:

## Required Environment Variables

Create a file named `.env.local` in the root directory (`/Users/anupam/Documents/code/gitdrive/my-app/.env.local`) with:

```env
# Better Auth Configuration
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000

# GitHub OAuth Configuration
# Get these from: https://github.com/settings/developers
# 1. Go to GitHub Settings > Developer settings > OAuth Apps
# 2. Click "New OAuth App"
# 3. Fill in:
#    - Application name: Your App Name
#    - Homepage URL: http://localhost:3000
#    - Authorization callback URL: http://localhost:3000/api/auth/callback/github
# 4. Click "Register application"
# 5. Copy the "Client ID" and generate a "Client secret"
NEXT_PUBLIC_GITHUB_CLIENT_ID=your_github_client_id_here
GITHUB_CLIENT_SECRET=your_github_client_secret_here
```

## Important Notes

- **Never commit `.env.local` to git** - it's already in `.gitignore`
- The `NEXT_PUBLIC_` prefix makes the variable available in the browser (needed for client-side code)
- `GITHUB_CLIENT_SECRET` should NOT have `NEXT_PUBLIC_` prefix (it's server-side only)
- After creating/updating `.env.local`, restart your Next.js dev server

## For Production

When deploying, set these environment variables in your hosting platform:
- Vercel: Project Settings > Environment Variables
- Other platforms: Set them in your deployment configuration

Make sure to update:
- `BETTER_AUTH_URL` and `NEXT_PUBLIC_BETTER_AUTH_URL` to your production URL
- GitHub OAuth App callback URL to your production callback URL

