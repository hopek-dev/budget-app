import { createClient } from '@/lib/supabase/server'
import { formatCurrency, getAccountIcon } from '@/lib/utils'
import { Plus } from 'lucide-react'
import Link from 'next/link'

export default async function AccountsPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const { data: accounts } = await supabase
    .from('accounts')
    .select('*')
    .eq('user_id', user!.id)
    .order('created_at', { ascending: true })

  const totalBalance = accounts?.reduce((sum, acc) => sum + Number(acc.balance), 0) || 0

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Accounts</h1>
          <p className="text-gray-600 mt-1">Manage your financial accounts</p>
        </div>
        <Link
          href="/dashboard/accounts/new"
          className="flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition font-medium"
        >
          <Plus className="h-5 w-5" />
          <span>Add Account</span>
        </Link>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="mb-6">
          <p className="text-sm text-gray-600">Total Balance</p>
          <p className="text-3xl font-bold text-gray-900">{formatCurrency(totalBalance)}</p>
        </div>

        {accounts && accounts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {accounts.map((account) => (
              <Link
                key={account.id}
                href={`/dashboard/accounts/${account.id}`}
                className="block p-6 bg-gradient-to-br from-primary-50 to-blue-50 rounded-xl hover:shadow-md transition border border-primary-100"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-3xl">{getAccountIcon(account.type)}</div>
                  <span className="text-xs font-medium px-3 py-1 bg-white rounded-full text-gray-600 capitalize">
                    {account.type}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{account.name}</h3>
                <p className="text-2xl font-bold text-primary-700">
                  {formatCurrency(Number(account.balance), account.currency)}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">💼</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No accounts yet</h3>
            <p className="text-gray-600 mb-6">
              Get started by adding your first financial account
            </p>
            <Link
              href="/dashboard/accounts/new"
              className="inline-flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition font-medium"
            >
              <Plus className="h-5 w-5" />
              <span>Add Your First Account</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
