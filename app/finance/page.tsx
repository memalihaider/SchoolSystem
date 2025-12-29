"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import { 
  BarChart3, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  CreditCard,
  FileText,
  Users,
  Calendar,
  Settings,
  Download,
  Filter,
  Search,
  CheckCircle,
  Clock,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  PieChart,
  Wallet
} from "lucide-react"
import { 
  mockSchools,
  mockFeePayments,
  mockFeeStructures,
  mockStudents,
  getFinancialStatistics
} from "@/lib/mock-data"

const navigation = [
  { name: 'Dashboard', href: '/finance', icon: BarChart3 },
  { name: 'Fee Collection', href: '/finance/fees', icon: DollarSign },
  { name: 'Payments', href: '/finance/payments', icon: CreditCard },
  { name: 'Expenses', href: '/finance/expenses', icon: Wallet },
  { name: 'Reports', href: '/finance/reports', icon: FileText },
  { name: 'Payroll', href: '/finance/payroll', icon: Users },
  { name: 'Settings', href: '/finance/settings', icon: Settings },
]

export default function FinanceDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [dateRange, setDateRange] = useState('this-month')

  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.push("/login")
      return
    }
    if (session.user?.role !== 'FINANCE') {
      router.push("/dashboard")
    }
  }, [session, status, router])

  if (status === "loading" || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const stats = getFinancialStatistics()

  return (
    <DashboardLayout navigation={navigation} userRole="Finance Manager" title="Finance Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Finance Dashboard</h1>
            <p className="text-gray-500 mt-1">Financial overview and management</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <select 
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
            >
              <option value="today">Today</option>
              <option value="this-week">This Week</option>
              <option value="this-month">This Month</option>
              <option value="this-quarter">This Quarter</option>
              <option value="this-year">This Year</option>
            </select>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </button>
          </div>
        </div>

        {/* Financial Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FinanceCard
            title="Total Revenue"
            value={`$${stats.totalFees.toLocaleString()}`}
            change="+12.5%"
            trend="up"
            icon={DollarSign}
            iconColor="bg-green-500"
          />
          <FinanceCard
            title="Collected"
            value={`$${stats.collected.toLocaleString()}`}
            change={`${stats.collectionRate}%`}
            trend="up"
            icon={CheckCircle}
            iconColor="bg-blue-500"
          />
          <FinanceCard
            title="Pending"
            value={`$${stats.pending.toLocaleString()}`}
            change={`${stats.pendingPayments} students`}
            trend="down"
            icon={Clock}
            iconColor="bg-yellow-500"
          />
          <FinanceCard
            title="Overdue"
            value={`$${(stats.pending * 0.3).toFixed(0)}`}
            change={`${stats.overduePayments} students`}
            trend="down"
            icon={AlertCircle}
            iconColor="bg-red-500"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Charts and Tables */}
          <div className="lg:col-span-2 space-y-6">
            {/* Revenue Chart Placeholder */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Revenue Overview</h2>
                <div className="flex space-x-2">
                  <button className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg">Monthly</button>
                  <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Quarterly</button>
                  <button className="px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg">Yearly</button>
                </div>
              </div>
              <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
                <div className="text-center">
                  <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Revenue Chart</p>
                  <p className="text-sm text-gray-400">Monthly collection trends</p>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4 mt-4 pt-4 border-t">
                <MonthStat month="Sep" amount={45000} />
                <MonthStat month="Oct" amount={52000} />
                <MonthStat month="Nov" amount={48000} />
                <MonthStat month="Dec" amount={58000} />
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Recent Transactions</h2>
                  <div className="flex space-x-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Filter className="h-4 w-4 text-gray-500" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Search className="h-4 w-4 text-gray-500" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="divide-y divide-gray-200">
                {mockFeePayments.filter(p => p.status === 'PAID').slice(0, 5).map((payment) => (
                  <TransactionRow key={payment.id} payment={payment} />
                ))}
              </div>
              <div className="p-4 border-t border-gray-200">
                <button className="w-full text-center text-sm text-blue-600 hover:text-blue-700 font-medium">
                  View All Transactions
                </button>
              </div>
            </div>

            {/* Fee Collection by Class */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Collection by Class</h2>
              <div className="space-y-4">
                <CollectionBar className="Grade 10" collected={85000} total={100000} students={120} />
                <CollectionBar className="Grade 11" collected={72000} total={95000} students={105} />
                <CollectionBar className="Grade 9" collected={68000} total={85000} students={98} />
                <CollectionBar className="Grade 12" collected={92000} total={110000} students={95} />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Collection Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Collection Summary</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Expected</span>
                  <span className="font-semibold text-gray-900">${stats.totalFees.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Collected</span>
                  <span className="font-semibold text-green-600">${stats.collected.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Pending Amount</span>
                  <span className="font-semibold text-yellow-600">${stats.pending.toLocaleString()}</span>
                </div>
                <div className="pt-4 border-t">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-500">Collection Rate</span>
                    <span className="font-medium text-gray-900">{stats.collectionRate}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-green-500 h-3 rounded-full" 
                      style={{ width: `${stats.collectionRate}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Methods</h2>
              <div className="space-y-3">
                <PaymentMethod method="Online Payment" percentage={45} amount={26100} color="bg-blue-500" />
                <PaymentMethod method="Bank Transfer" percentage={30} amount={17400} color="bg-green-500" />
                <PaymentMethod method="Cash" percentage={15} amount={8700} color="bg-yellow-500" />
                <PaymentMethod method="Card" percentage={10} amount={5800} color="bg-purple-500" />
              </div>
            </div>

            {/* Pending Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Actions</h2>
              <div className="space-y-3">
                <ActionItem
                  title="Review partial payments"
                  count="8 students"
                  priority="high"
                />
                <ActionItem
                  title="Send fee reminders"
                  count="23 pending"
                  priority="medium"
                />
                <ActionItem
                  title="Process refund requests"
                  count="3 requests"
                  priority="medium"
                />
                <ActionItem
                  title="Generate monthly report"
                  count="Due today"
                  priority="low"
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                <QuickAction icon={DollarSign} label="Record Payment" color="green" />
                <QuickAction icon={FileText} label="Generate Invoice" color="blue" />
                <QuickAction icon={Download} label="Export Data" color="purple" />
                <QuickAction icon={PieChart} label="View Reports" color="yellow" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function FinanceCard({ title, value, change, trend, icon: Icon, iconColor }: { title: string; value: string; change: string; trend: 'up' | 'down'; icon: React.ComponentType<{ className?: string }>; iconColor: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div className={`${iconColor} p-3 rounded-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className={`flex items-center text-sm ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
          {trend === 'up' ? <ArrowUpRight className="h-4 w-4 mr-1" /> : <ArrowDownRight className="h-4 w-4 mr-1" />}
          {change}
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        <p className="text-gray-500 text-sm mt-1">{title}</p>
      </div>
    </div>
  )
}

function MonthStat({ month, amount }: { month: string; amount: number }) {
  return (
    <div className="text-center">
      <p className="text-lg font-semibold text-gray-900">${(amount / 1000).toFixed(0)}K</p>
      <p className="text-sm text-gray-500">{month}</p>
    </div>
  )
}

function TransactionRow({ payment }: { payment: typeof mockFeePayments[0] }) {
  return (
    <div className="p-4 hover:bg-gray-50 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
            <DollarSign className="h-5 w-5 text-green-600" />
          </div>
          <div>
            <p className="font-medium text-gray-900">{payment.studentName}</p>
            <p className="text-sm text-gray-500">{payment.feeName}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-medium text-green-600">+${payment.paidAmount}</p>
          <p className="text-xs text-gray-500">{payment.paidDate?.toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  )
}

function CollectionBar({ className, collected, total, students }: { className: string; collected: number; total: number; students: number }) {
  const percentage = (collected / total) * 100

  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-gray-700">{className}</span>
        <span className="text-gray-500">{students} students</span>
      </div>
      <div className="flex items-center space-x-3">
        <div className="flex-1 bg-gray-200 rounded-full h-2">
          <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${percentage}%` }}></div>
        </div>
        <span className="text-sm font-medium text-gray-900">{percentage.toFixed(0)}%</span>
      </div>
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>${collected.toLocaleString()} collected</span>
        <span>${total.toLocaleString()} total</span>
      </div>
    </div>
  )
}

function PaymentMethod({ method, percentage, amount, color }: { method: string; percentage: number; amount: number; color: string }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className={`w-3 h-3 rounded-full ${color}`}></div>
        <span className="text-sm text-gray-700">{method}</span>
      </div>
      <div className="text-right">
        <span className="text-sm font-medium text-gray-900">${amount.toLocaleString()}</span>
        <span className="text-xs text-gray-500 ml-2">({percentage}%)</span>
      </div>
    </div>
  )
}

function ActionItem({ title, count, priority }: { title: string; count: string; priority: 'high' | 'medium' | 'low' }) {
  const priorityColors = {
    high: 'border-l-red-500',
    medium: 'border-l-yellow-500',
    low: 'border-l-blue-500',
  }

  return (
    <div className={`p-3 bg-gray-50 rounded-r-lg border-l-4 ${priorityColors[priority]}`}>
      <p className="text-sm font-medium text-gray-900">{title}</p>
      <p className="text-xs text-gray-500 mt-1">{count}</p>
    </div>
  )
}

function QuickAction({ icon: Icon, label, color }: { icon: React.ComponentType<{ className?: string }>; label: string; color: string }) {
  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-50 hover:bg-blue-100 text-blue-700',
    green: 'bg-green-50 hover:bg-green-100 text-green-700',
    purple: 'bg-purple-50 hover:bg-purple-100 text-purple-700',
    yellow: 'bg-yellow-50 hover:bg-yellow-100 text-yellow-700',
  }

  return (
    <button className={`${colorClasses[color]} p-3 rounded-lg text-center transition-colors`}>
      <Icon className="h-5 w-5 mx-auto mb-1" />
      <span className="text-xs font-medium">{label}</span>
    </button>
  )
}
