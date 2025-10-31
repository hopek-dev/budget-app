# Local Development Setup

## Quick Start

Follow these steps to get your budgeting app running locally.

## 1. Install Dependencies

Open your terminal in VS Code and navigate to the project directory:

```bash
cd budget-app
npm install
```

This will install all required packages including Next.js, Supabase, and Tailwind CSS.

## 2. Configure Environment Variables

1. Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

2. Open `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

To find these values:
- Go to your Supabase project dashboard
- Click "Project Settings" (gear icon)
- Navigate to "API" section
- Copy the "Project URL" and "anon public" key

## 3. Verify Database Schema

Ensure your Supabase database has the schema from the SQL file. If not already applied:

1. Go to Supabase SQL Editor
2. Paste the entire schema SQL
3. Click "Run" to execute

## 4. Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## 5. Create Your First Account

1. Navigate to `http://localhost:3000`
2. Click "Sign up"
3. Create an account with your email
4. You'll be redirected to the dashboard
5. Start by adding your first financial account!

## VS Code Tips

### Recommended Extensions

Install these VS Code extensions for the best development experience:

- **ES7+ React/Redux/React-Native snippets** - Code snippets
- **Tailwind CSS IntelliSense** - Tailwind class autocomplete
- **Prettier** - Code formatter
- **ESLint** - Code linting

### Useful Commands

- `Cmd/Ctrl + P` - Quick file search
- `Cmd/Ctrl + Shift + P` - Command palette
- `Cmd/Ctrl + B` - Toggle sidebar
- `Cmd/Ctrl + J` - Toggle terminal

## Project Structure Overview

```
budget-app/
├── app/                      # Next.js App Router
│   ├── (auth)/              # Auth pages (login, signup)
│   ├── dashboard/           # Main app pages
│   │   ├── page.tsx        # Dashboard overview
│   │   ├── accounts/       # Accounts management
│   │   ├── transactions/   # Transactions (to be added)
│   │   ├── budgets/        # Budgets (to be added)
│   │   └── categories/     # Categories (to be added)
│   ├── globals.css         # Global styles
│   └── layout.tsx          # Root layout
├── components/              # Reusable React components
├── lib/                     # Utility functions
│   ├── supabase/           # Supabase client setup
│   └── utils.ts            # Helper functions
├── types/                   # TypeScript type definitions
└── public/                  # Static assets
```

## Development Workflow

1. **Make Changes**: Edit files in VS Code
2. **Hot Reload**: Changes appear instantly in browser
3. **Check Types**: Run `npm run type-check` to verify TypeScript
4. **Lint Code**: Run `npm run lint` to check for issues

## Common Tasks

### Add a New Page

1. Create a file in `app/dashboard/[page-name]/page.tsx`
2. Export a default component
3. Add navigation link in `components/DashboardNav.tsx`

### Add a New Component

1. Create a file in `components/[ComponentName].tsx`
2. Export the component
3. Import and use in your pages

### Query the Database

```typescript
const { data, error } = await supabase
  .from('table_name')
  .select('*')
  .eq('user_id', userId)
```

### Add a Server Action

```typescript
'use server'

import { createClient } from '@/lib/supabase/server'

export async function myAction(formData: FormData) {
  const supabase = await createClient()
  // Your logic here
}
```

## Troubleshooting

### Port 3000 Already in Use

Kill the process or use a different port:
```bash
npm run dev -- -p 3001
```

### Module Not Found Errors

Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Supabase Connection Issues

- Verify your `.env.local` file exists and has correct values
- Check that your Supabase project is active
- Ensure RLS policies are properly configured

### TypeScript Errors

Run type checking to see all errors:
```bash
npm run type-check
```

## Next Steps

1. **Explore the Code**: Start with `app/dashboard/page.tsx`
2. **Add Features**: Check the GitHub issues for ideas
3. **Customize Design**: Modify Tailwind classes in components
4. **Test Thoroughly**: Try different scenarios before deploying

## Getting Help

- Check the README.md for general information
- Review DEPLOYMENT.md for deployment instructions
- Consult Next.js docs: https://nextjs.org/docs
- Read Supabase docs: https://supabase.com/docs

Happy coding! 🚀
