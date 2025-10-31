# Deployment Guide

## Prerequisites
- GitHub account with your code repository
- Vercel account (sign up at https://vercel.com)
- Supabase project with the schema already set up

## Step 1: Push Code to GitHub

1. Initialize git in your project:
```bash
cd budget-app
git init
git add .
git commit -m "Initial commit"
```

2. Create a new repository on GitHub

3. Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

## Step 2: Get Supabase Credentials

1. Go to your Supabase project dashboard
2. Click on "Project Settings" (gear icon in sidebar)
3. Go to "API" section
4. Copy the following:
   - Project URL (e.g., `https://xxxxxxxxxxxxx.supabase.co`)
   - `anon` `public` key

## Step 3: Deploy to Vercel

1. Go to https://vercel.com and sign in
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure your project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./` (or leave blank)
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`

5. Add Environment Variables:
   - Click "Environment Variables"
   - Add the following:
     ```
     NEXT_PUBLIC_SUPABASE_URL = your_supabase_project_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY = your_supabase_anon_key
     ```

6. Click "Deploy"

## Step 4: Configure Supabase Auth (Important!)

1. Go to your Supabase project dashboard
2. Navigate to "Authentication" → "URL Configuration"
3. Add your Vercel deployment URL to:
   - **Site URL**: `https://your-app.vercel.app`
   - **Redirect URLs**: Add `https://your-app.vercel.app/**`

## Step 5: Test Your Deployment

1. Visit your Vercel deployment URL
2. Create a new account
3. Log in and start using the app!

## Continuous Deployment

Vercel automatically deploys your app whenever you push to your main branch:

```bash
git add .
git commit -m "Update feature"
git push
```

## Custom Domain (Optional)

1. Go to your Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain and follow the DNS configuration instructions

## Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Verify environment variables are set correctly
- Check build logs in Vercel dashboard

### Authentication Issues
- Ensure Supabase redirect URLs include your Vercel domain
- Check that environment variables are correct
- Verify RLS policies are enabled in Supabase

### Database Connection Issues
- Confirm Supabase URL and anon key are correct
- Check that RLS policies allow user access
- Verify the schema is properly set up in Supabase

## Performance Optimization

For better performance in production:

1. Enable Vercel's Edge Network
2. Configure caching headers
3. Use Vercel Analytics (optional)
4. Consider upgrading to Vercel Pro for better performance

## Monitoring

- Use Vercel's built-in analytics
- Set up error tracking (e.g., Sentry)
- Monitor Supabase database usage and performance

## Support

- Vercel Documentation: https://vercel.com/docs
- Supabase Documentation: https://supabase.com/docs
- Next.js Documentation: https://nextjs.org/docs
