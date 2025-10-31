import { createClient } from '@/lib/supabase/server'
import { formatCurrency, getAccountIcon } from '@/lib/utils'
import { Wallet, TrendingUp, TrendingDown, DollarSign } from 'lucide-react'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Fetch accounts
  const { data: accounts } = await supabase
    .from('accounts')
    .select('*')
    .eq('user_id', user!.id)
    .order('created_at', { ascending: true })

  // Fetch recent transactions
  const { data: transactions } = await supabase
    .from('transactions')
    .select(`
      *,
      account:accounts(name, type),
      category:categories(name, type)
    `)
    .eq('user_id', user!.id)
    .order('posted_date', { ascending: false })
    .limit(10)

  // Calculate total balance
  const totalBalance = accounts?.reduce((sum, acc) => sum + Number(acc.balance), 0) || 0

  // Calculate monthly totals
  const currentMonth = new Date().toISOString().slice(0, 7)
  const monthlyTransactions = transactions?.filter(
    (t) => t.posted_date.startsWith(currentMonth)
  ) || []

  const monthlyIncome = monthlyTransactions
    .filter((t) => t.txn_type === 'credit')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  const monthlyExpenses = monthlyTransactions
    .filter((t) => t.txn_type === 'debit')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's your financial overview.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total Balance"
          value={formatCurrency(totalBalance)}
          icon={<Wallet className="h-6 w-6" />}
          iconBg="bg-primary-100"
          iconColor="text-primary-600"
        />
        <StatCard
          title="Monthly Income"
          value={formatCurrency(monthlyIncome)}
          icon={<TrendingUp className="h-6 w-6" />}
          iconBg="bg-green-100"
          iconColor="text-green-600"
        />
        <StatCard
          title="Monthly Expenses"
          value={formatCurrency(monthlyExpenses)}
          icon={<TrendingDown className="h-6 w-6" />}
          iconBg="bg-red-100"
          iconColor="text-red-600"
        />
      </div>

      {/* Accounts Overview */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Accounts</h2>
          <Link
            href="/dashboard/accounts"
            className="text-primary-600 hover:text-primary-700 font-medium text-sm"
          >
            View all →
          </Link>
        </div>

        {accounts && accounts.length > 0 ? (
          <div className="space-y-4">
            {accounts.map((account) => (
              <div
                key={account.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
              >
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{getAccountIcon(account.type)}</div>
                  <div>
                    <p className="font-medium text-gray-900">{account.name}</p>
                    <p className="text-sm text-gray-500 capitalize">{account.type}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">
                    {formatCurrency(Number(account.balance), account.currency)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <DollarSign className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No accounts yet</p>
            <Link
              href="/dashboard/accounts"
              className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
            >
              Add Your First Account
            </Link>
          </div>
        )}
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900">Recent Transactions</h2>
          <Link
            href="/dashboard/transactions"
            className="text-primary-600 hover:text-primary-700 font-medium text-sm"
          >
            View all →
          </Link>
        </div>

        {transactions && transactions.length > 0 ? (
          <div className="space-y-3">
            {transactions.map((txn) => (
              <div
                key={txn.id}
                className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{txn.description || 'Transaction'}</p>
                  <p className="text-sm text-gray-500">
                    {txn.account?.name} • {new Date(txn.posted_date).toLocaleDateString('en-GB')}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={`font-semibold ${
                      txn.txn_type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {txn.txn_type === 'credit' ? '+' : '-'}
                    {formatCurrency(Number(txn.amount), txn.currency)}
                  </p>
                  {txn.category && (
                    <p className="text-sm text-gray-500">{txn.category.name}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Wallet className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No transactions yet</p>
          </div>
        )}
      </div>
    </div>
  )
}

function StatCard({
  title,
  value,
  icon,
  iconBg,
  iconColor,
}: {
  title: string
  value: string
  icon: React.ReactNode
  iconBg: string
  iconColor: string
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-gray-600">{title}</p>
        <div className={`${iconBg} ${iconColor} p-2 rounded-lg`}>{icon}</div>
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  )
}
