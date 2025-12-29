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
  Wallet,
  Receipt,
  Plus,
  Eye,
  Edit,
  MoreVertical,
  Banknote,
  Building,
  BookOpen,
  Zap,
  Trophy,
  GraduationCap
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

// Mock expense data
const mockExpenses = [
  {
    id: 'EXP001',
    description: 'Office Supplies',
    category: 'Supplies',
    amount: 2500,
    date: '2024-12-15',
    approvedBy: 'Principal Johnson',
    status: 'APPROVED',
    vendor: 'Office Depot'
  },
  {
    id: 'EXP002',
    description: 'Textbook Purchase',
    category: 'Education',
    amount: 15000,
    date: '2024-12-10',
    approvedBy: 'Principal Johnson',
    status: 'APPROVED',
    vendor: 'Academic Books Ltd'
  },
  {
    id: 'EXP003',
    description: 'Utility Bills',
    category: 'Utilities',
    amount: 3200,
    date: '2024-12-08',
    approvedBy: 'Principal Johnson',
    status: 'PENDING',
    vendor: 'City Utilities'
  },
  {
    id: 'EXP004',
    description: 'Computer Maintenance',
    category: 'IT',
    amount: 1800,
    date: '2024-12-05',
    approvedBy: 'Principal Johnson',
    status: 'APPROVED',
    vendor: 'Tech Solutions Inc'
  },
  {
    id: 'EXP005',
    description: 'Sports Equipment',
    category: 'Sports',
    amount: 4500,
    date: '2024-12-01',
    approvedBy: 'Principal Johnson',
    status: 'APPROVED',
    vendor: 'Sports Gear Pro'
  }
]

export default function FinanceExpensesPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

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

  const expenses = mockExpenses

  const filteredExpenses = expenses.filter(expense => {
    const matchesSearch = expense.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expense.vendor.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || expense.category === filterCategory
    const matchesStatus = filterStatus === 'all' || expense.status === filterStatus

    return matchesSearch && matchesCategory && matchesStatus
  })

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0)
  const approvedExpenses = expenses.filter(e => e.status === 'APPROVED').reduce((sum, e) => sum + e.amount, 0)
  const pendingExpenses = expenses.filter(e => e.status === 'PENDING').reduce((sum, e) => sum + e.amount, 0)
  const thisMonthExpenses = expenses.filter(e => new Date(e.date).getMonth() === new Date().getMonth()).reduce((sum, e) => sum + e.amount, 0)

  const categoryBreakdown = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount
    return acc
  }, {} as Record<string, number>)

  return (
    <DashboardLayout navigation={navigation} userRole="Finance" title="Finance Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Expense Management</h1>
            <p className="text-gray-500 mt-1">Track and approve school expenses</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4 mr-2" />
              Add Expense
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Expenses"
            value={`$${totalExpenses.toLocaleString()}`}
            change="This year"
            trend="neutral"
            icon={DollarSign}
            iconColor="bg-red-500"
          />
          <MetricCard
            title="Approved Expenses"
            value={`$${approvedExpenses.toLocaleString()}`}
            change="85% of total"
            trend="up"
            icon={CheckCircle}
            iconColor="bg-green-500"
          />
          <MetricCard
            title="Pending Approval"
            value={`$${pendingExpenses.toLocaleString()}`}
            change="3 expenses"
            trend="neutral"
            icon={Clock}
            iconColor="bg-yellow-500"
          />
          <MetricCard
            title="This Month"
            value={`$${thisMonthExpenses.toLocaleString()}`}
            change="+12% from last month"
            trend="up"
            icon={TrendingUp}
            iconColor="bg-blue-500"
          />
        </div>

        {/* Expense Categories */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Expense Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(categoryBreakdown).map(([category, amount]) => (
              <div key={category} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  {category === 'Supplies' && <BookOpen className="h-5 w-5 text-blue-500" />}
                  {category === 'Education' && <GraduationCap className="h-5 w-5 text-green-500" />}
                  {category === 'Utilities' && <Zap className="h-5 w-5 text-yellow-500" />}
                  {category === 'IT' && <Settings className="h-5 w-5 text-purple-500" />}
                  {category === 'Sports' && <Trophy className="h-5 w-5 text-red-500" />}
                  <div>
                    <div className="text-sm font-medium text-gray-900">{category}</div>
                    <div className="text-xs text-gray-500">{((amount / totalExpenses) * 100).toFixed(1)}% of total</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">${amount.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search expenses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:w-64"
                />
              </div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="Supplies">Supplies</option>
                <option value="Education">Education</option>
                <option value="Utilities">Utilities</option>
                <option value="IT">IT</option>
                <option value="Sports">Sports</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="APPROVED">Approved</option>
                <option value="PENDING">Pending</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>
            <div className="text-sm text-gray-500">
              Showing {filteredExpenses.length} of {expenses.length} expenses
            </div>
          </div>
        </div>

        {/* Expenses List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vendor</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredExpenses.map((expense) => (
                  <tr key={expense.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{expense.description}</div>
                        <div className="text-sm text-gray-500">ID: {expense.id}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{expense.category}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">${expense.amount.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{expense.vendor}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{new Date(expense.date).toLocaleDateString()}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        expense.status === 'APPROVED'
                          ? 'bg-green-100 text-green-700'
                          : expense.status === 'PENDING'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {expense.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
                          <Receipt className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Expenses */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Expenses</h2>
          <div className="space-y-3">
            {expenses.slice(0, 5).map((expense) => (
              <div key={expense.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                      expense.status === 'APPROVED' ? 'bg-green-100' : 'bg-yellow-100'
                    }`}>
                      {expense.status === 'APPROVED' ?
                        <CheckCircle className="h-5 w-5 text-green-600" /> :
                        <Clock className="h-5 w-5 text-yellow-600" />
                      }
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      {expense.description}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {expense.category} • {expense.vendor} • {new Date(expense.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-red-600">
                    -${expense.amount.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500">{expense.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function MetricCard({ title, value, change, trend, icon: Icon, iconColor }: {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div className={`${iconColor} p-3 rounded-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className={`flex items-center text-sm ${
          trend === 'up' ? 'text-green-600' :
          trend === 'down' ? 'text-red-600' : 'text-gray-600'
        }`}>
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