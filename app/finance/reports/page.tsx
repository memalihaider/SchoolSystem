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
  FileBarChart,
  CalendarDays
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

// Mock report data
const mockReports = [
  {
    id: 'RPT001',
    name: 'Monthly Fee Collection Report',
    type: 'Fee Collection',
    period: 'December 2024',
    generatedDate: '2024-12-28',
    status: 'COMPLETED',
    downloadUrl: '#'
  },
  {
    id: 'RPT002',
    name: 'Annual Financial Summary',
    type: 'Financial Summary',
    period: '2024',
    generatedDate: '2024-12-27',
    status: 'COMPLETED',
    downloadUrl: '#'
  },
  {
    id: 'RPT003',
    name: 'Expense Analysis Report',
    type: 'Expenses',
    period: 'Q4 2024',
    generatedDate: '2024-12-26',
    status: 'PROCESSING',
    downloadUrl: '#'
  },
  {
    id: 'RPT004',
    name: 'Outstanding Payments Report',
    type: 'Payments',
    period: 'December 2024',
    generatedDate: '2024-12-25',
    status: 'COMPLETED',
    downloadUrl: '#'
  },
  {
    id: 'RPT005',
    name: 'Student Fee Status Report',
    type: 'Student Fees',
    period: 'Current Term',
    generatedDate: '2024-12-24',
    status: 'COMPLETED',
    downloadUrl: '#'
  }
]

export default function FinanceReportsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterPeriod, setFilterPeriod] = useState("all")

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

  const reports = mockReports

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === 'all' || report.type === filterType
    const matchesPeriod = filterPeriod === 'all' || report.period.includes(filterPeriod)

    return matchesSearch && matchesType && matchesPeriod
  })

  const completedReports = reports.filter(r => r.status === 'COMPLETED').length
  const processingReports = reports.filter(r => r.status === 'PROCESSING').length
  const totalReports = reports.length

  return (
    <DashboardLayout navigation={navigation} userRole="Finance" title="Finance Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Financial Reports</h1>
            <p className="text-gray-500 mt-1">Generate and manage financial reports</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <CalendarDays className="h-4 w-4 mr-2" />
              Schedule Report
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4 mr-2" />
              Generate Report
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Reports"
            value={totalReports.toString()}
            change="This month"
            trend="up"
            icon={FileText}
            iconColor="bg-blue-500"
          />
          <MetricCard
            title="Completed Reports"
            value={completedReports.toString()}
            change="95% success rate"
            trend="up"
            icon={CheckCircle}
            iconColor="bg-green-500"
          />
          <MetricCard
            title="Processing"
            value={processingReports.toString()}
            change="In progress"
            trend="neutral"
            icon={Clock}
            iconColor="bg-yellow-500"
          />
          <MetricCard
            title="Scheduled Reports"
            value="3"
            change="Next: Tomorrow"
            trend="neutral"
            icon={Calendar}
            iconColor="bg-purple-500"
          />
        </div>

        {/* Quick Report Generation */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Report Generation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <FileText className="h-8 w-8 text-blue-500 mb-2" />
              <h3 className="font-medium text-gray-900">Fee Collection</h3>
              <p className="text-sm text-gray-500">Monthly fee collection summary</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <DollarSign className="h-8 w-8 text-green-500 mb-2" />
              <h3 className="font-medium text-gray-900">Financial Summary</h3>
              <p className="text-sm text-gray-500">Complete financial overview</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <Wallet className="h-8 w-8 text-red-500 mb-2" />
              <h3 className="font-medium text-gray-900">Expense Report</h3>
              <p className="text-sm text-gray-500">Detailed expense analysis</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <Users className="h-8 w-8 text-purple-500 mb-2" />
              <h3 className="font-medium text-gray-900">Student Fees</h3>
              <p className="text-sm text-gray-500">Individual student fee status</p>
            </button>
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
                  placeholder="Search reports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:w-64"
                />
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="Fee Collection">Fee Collection</option>
                <option value="Financial Summary">Financial Summary</option>
                <option value="Expenses">Expenses</option>
                <option value="Payments">Payments</option>
                <option value="Student Fees">Student Fees</option>
              </select>
              <select
                value={filterPeriod}
                onChange={(e) => setFilterPeriod(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Periods</option>
                <option value="December">December</option>
                <option value="2024">2024</option>
                <option value="Q4">Q4</option>
              </select>
            </div>
            <div className="text-sm text-gray-500">
              Showing {filteredReports.length} of {reports.length} reports
            </div>
          </div>
        </div>

        {/* Reports List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Report Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Period</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Generated</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredReports.map((report) => (
                  <tr key={report.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{report.name}</div>
                        <div className="text-sm text-gray-500">ID: {report.id}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{report.type}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{report.period}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{new Date(report.generatedDate).toLocaleDateString()}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        report.status === 'COMPLETED'
                          ? 'bg-green-100 text-green-700'
                          : report.status === 'PROCESSING'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {report.status === 'PROCESSING' && <Clock className="h-3 w-3 mr-1" />}
                        {report.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        {report.status === 'COMPLETED' && (
                          <button className="text-blue-600 hover:text-blue-900">
                            <Download className="h-4 w-4" />
                          </button>
                        )}
                        <button className="text-gray-600 hover:text-gray-900">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Report Templates */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Available Report Templates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Monthly Financial Report</h3>
              <p className="text-sm text-gray-600 mb-3">Comprehensive monthly financial summary including income, expenses, and outstanding payments.</p>
              <button className="text-sm text-blue-600 hover:text-blue-900">Use Template →</button>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Student Fee Status Report</h3>
              <p className="text-sm text-gray-600 mb-3">Detailed report of individual student fee payments and outstanding balances.</p>
              <button className="text-sm text-blue-600 hover:text-blue-900">Use Template →</button>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Expense Analysis Report</h3>
              <p className="text-sm text-gray-600 mb-3">Breakdown of expenses by category with trends and comparisons.</p>
              <button className="text-sm text-blue-600 hover:text-blue-900">Use Template →</button>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Payment Reconciliation Report</h3>
              <p className="text-sm text-gray-600 mb-3">Reconciliation of all payment methods and transaction records.</p>
              <button className="text-sm text-blue-600 hover:text-blue-900">Use Template →</button>
            </div>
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