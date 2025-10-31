// Utility for conditional classes (simple implementation)
export function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter(Boolean).join(' ')
}

// Format currency
export function formatCurrency(amount: number, currency: string = 'GBP'): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency,
  }).format(amount)
}

// Format percentage
export function formatPercent(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`
}

// Format date
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

// Get month name
export function getMonthName(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-GB', {
    month: 'long',
    year: 'numeric',
  })
}

// Get first day of current month
export function getFirstDayOfMonth(date: Date = new Date()): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  return `${year}-${month}-01`
}

// Get account type icon
export function getAccountIcon(type: string): string {
  const icons: Record<string, string> = {
    cash: '💵',
    checking: '🏦',
    savings: '🏦',
    credit: '💳',
    loan: '💰',
    mortgage: '🏠',
    brokerage: '📈',
    crypto: '₿',
    other: '💼',
  }
  return icons[type] || '💼'
}

// Get category icon
export function getCategoryIcon(name: string): string {
  const lowerName = name.toLowerCase()
  
  if (lowerName.includes('food') || lowerName.includes('groceries')) return '🍕'
  if (lowerName.includes('transport') || lowerName.includes('car')) return '🚗'
  if (lowerName.includes('entertainment') || lowerName.includes('fun')) return '🎮'
  if (lowerName.includes('home') || lowerName.includes('rent')) return '🏠'
  if (lowerName.includes('utilities') || lowerName.includes('bills')) return '💡'
  if (lowerName.includes('health') || lowerName.includes('medical')) return '🏥'
  if (lowerName.includes('shopping') || lowerName.includes('clothes')) return '🛍️'
  if (lowerName.includes('salary') || lowerName.includes('income')) return '💰'
  if (lowerName.includes('investment') || lowerName.includes('dividend')) return '📈'
  
  return '📁'
}

// Calculate percentage change
export function calculatePercentChange(current: number, previous: number): number {
  if (previous === 0) return 0
  return ((current - previous) / Math.abs(previous)) * 100
}

// Group transactions by date
export function groupByDate<T extends { posted_date: string }>(
  items: T[]
): Record<string, T[]> {
  return items.reduce((groups, item) => {
    const date = item.posted_date
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(item)
    return groups
  }, {} as Record<string, T[]>)
}

// Calculate total for transactions
export function calculateTotal(
  transactions: Array<{ amount: number; txn_type: 'debit' | 'credit' }>
): number {
  return transactions.reduce((sum, txn) => {
    const amount = txn.txn_type === 'debit' ? -txn.amount : txn.amount
    return sum + amount
  }, 0)
}
