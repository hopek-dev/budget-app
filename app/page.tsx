import Link from 'next/link'
import { ArrowRight, Wallet, TrendingUp, PieChart, Shield } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-50">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Wallet className="h-8 w-8 text-primary-600" />
            <span className="text-2xl font-bold text-gray-900">BudgetApp</span>
          </div>
          <div className="space-x-4">
            <Link
              href="/login"
              className="text-gray-700 hover:text-gray-900 px-4 py-2 rounded-lg"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition"
            >
              Sign up
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            Take Control of Your{' '}
            <span className="text-primary-600">Finances</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Track expenses, set budgets, monitor investments, and achieve your financial goals
            with our powerful yet simple budgeting app.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/signup"
              className="bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition font-semibold flex items-center gap-2 text-lg"
            >
              Get Started Free
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/login"
              className="bg-white text-gray-900 px-8 py-4 rounded-lg hover:bg-gray-50 transition font-semibold border-2 border-gray-200 text-lg"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-24">
          <FeatureCard
            icon={<Wallet className="h-10 w-10" />}
            title="Multi-Account"
            description="Manage all your accounts in one place - checking, savings, credit cards, and investments."
          />
          <FeatureCard
            icon={<PieChart className="h-10 w-10" />}
            title="Smart Budgets"
            description="Set monthly budgets and track spending across categories with visual insights."
          />
          <FeatureCard
            icon={<TrendingUp className="h-10 w-10" />}
            title="Investment Tracking"
            description="Monitor your portfolio performance and net worth over time."
          />
          <FeatureCard
            icon={<Shield className="h-10 w-10" />}
            title="Secure & Private"
            description="Your financial data is encrypted and secured with industry-leading protection."
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 mt-20 border-t border-gray-200">
        <div className="text-center text-gray-600">
          <p>&copy; 2024 BudgetApp. Built with Next.js and Supabase.</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
      <div className="text-primary-600 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}
