# Personal Finance & Budgeting App

A modern budgeting application built with Next.js, Supabase, and TypeScript.

## Features

- 💰 Multi-account management (checking, savings, credit cards, investments, etc.)
- 📊 Transaction tracking and categorization
- 🎯 Monthly budget planning and monitoring
- 📈 Investment portfolio tracking
- 💎 Net worth visualization
- 🔐 Secure authentication via Supabase
- 📱 Responsive design

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS
- **Authentication**: Supabase Auth
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase project with the schema already set up
- Git and GitHub account

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd budget-app
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Deployment to Vercel

1. Push your code to GitHub
2. Import the project in Vercel
3. Add the environment variables in Vercel dashboard
4. Deploy!

## Project Structure

```
budget-app/
├── app/                    # Next.js app router
│   ├── (auth)/            # Authentication pages
│   ├── dashboard/         # Main app pages
│   └── api/               # API routes
├── components/            # React components
├── lib/                   # Utilities and helpers
│   ├── supabase/         # Supabase client & types
│   └── utils.ts          # Helper functions
├── types/                # TypeScript types
└── public/               # Static assets
```

## Environment Variables

Required environment variables:

- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous key

## Database Schema

The app uses the following main tables:
- `profiles` - User profiles
- `accounts` - Financial accounts
- `categories` - Transaction categories
- `budgets` - Monthly budgets per category
- `transactions` - Financial transactions
- `holdings` - Investment positions
- `prices` - Asset price cache
- `net_worth_snapshots` - Historical net worth data

Row Level Security (RLS) is enabled on all tables to ensure users can only access their own data.

## License

MIT
