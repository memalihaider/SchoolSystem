"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  DollarSign,
  CreditCard,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  Upload,
  Plus,
  Search,
  Filter,
  BarChart3,
  PieChart,
  Settings,
  FileText,
  UserPlus,
  Calendar,
  Users
} from "lucide-react"

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: BarChart3 },
  { name: 'Admissions', href: '/admin/admissions', icon: UserPlus },
  { name: 'Students', href: '/admin/students', icon: Users },
  { name: 'Timetable', href: '/admin/timetable', icon: Calendar },
  { name: 'Fees', href: '/admin/fees', icon: PieChart },
  { name: 'Reports', href: '/admin/reports', icon: FileText },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
]

export default function AdminFees() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedPeriod, setSelectedPeriod] = useState("this-month")

  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.push("/login")
      return
    }
    if (session.user?.role !== 'ADMIN') {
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

  const totalRevenue = 245000
  const pendingPayments = 18500
  const overduePayments = 5200
  const collectionRate = 92.5

  const mockFeeRecords = [
    {
      id: "FEE-001",
      studentName: "Emma Thompson",
      studentId: "STU-2024-001",
      grade: "Grade 10",
      feeType: "Tuition Fee",
      amount: 2500,
      dueDate: "2024-01-15",
      status: "paid",
      paymentDate: "2024-01-10"
    },
    {
      id: "FEE-002",
      studentName: "Michael Chen",
      studentId: "STU-2024-002",
      grade: "Grade 11",
      feeType: "Tuition Fee",
      amount: 2500,
      dueDate: "2024-01-15",
      status: "pending",
      paymentDate: null
    },
    {
      id: "FEE-003",
      studentName: "Sophia Rodriguez",
      studentId: "STU-2024-003",
      grade: "Grade 9",
      feeType: "Tuition Fee",
      amount: 2500,
      dueDate: "2024-01-15",
      status: "overdue",
      paymentDate: null
    },
    {
      id: "FEE-004",
      studentName: "James Wilson",
      studentId: "STU-2024-004",
      grade: "Grade 12",
      feeType: "Activity Fee",
      amount: 300,
      dueDate: "2024-01-20",
      status: "paid",
      paymentDate: "2024-01-18"
    }
  ]

  const filteredFees = mockFeeRecords.filter(fee => {
    const matchesSearch = fee.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fee.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fee.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || fee.status === filterStatus

    return matchesSearch && matchesStatus
  })

  return (
    <DashboardLayout navigation={navigation} userRole="Admin" title="Admin Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Fee Management</h1>
            <p className="text-gray-500 mt-1">Track payments and manage school fees</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Upload className="h-4 w-4 mr-2" />
              Import Payments
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4 mr-2" />
              Add Fee Structure
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Revenue"
            value={`$${totalRevenue.toLocaleString()}`}
            change="+12.5% from last month"
            trend="up"
            icon={DollarSign}
            iconColor="bg-green-500"
          />
          <MetricCard
            title="Pending Payments"
            value={`$${pendingPayments.toLocaleString()}`}
            change="Due this month"
            trend="neutral"
            icon={Clock}
            iconColor="bg-yellow-500"
          />
          <MetricCard
            title="Overdue Payments"
            value={`$${overduePayments.toLocaleString()}`}
            change="Requires attention"
            trend="down"
            icon={AlertTriangle}
            iconColor="bg-red-500"
          />
          <MetricCard
            title="Collection Rate"
            value={`${collectionRate}%`}
            change="Above target"
            trend="up"
            icon={TrendingUp}
            iconColor="bg-blue-500"
          />
        </div>

        {/* Fee Structure Overview */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Fee Structure</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeeCategoryCard
              title="Tuition Fees"
              amount={2500}
              frequency="Monthly"
              students={85}
              color="blue"
            />
            <FeeCategoryCard
              title="Activity Fees"
              amount={300}
              frequency="Annual"
              students={92}
              color="green"
            />
            <FeeCategoryCard
              title="Transportation"
              amount={150}
              frequency="Monthly"
              students={45}
              color="purple"
            />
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
                  placeholder="Search fees..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:w-64"
                />
              </div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="overdue">Overdue</option>
              </select>
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="this-month">This Month</option>
                <option value="last-month">Last Month</option>
                <option value="this-year">This Year</option>
                <option value="last-year">Last Year</option>
              </select>
            </div>
            <div className="text-sm text-gray-500">
              Showing {filteredFees.length} of {mockFeeRecords.length} fee records
            </div>
          </div>
        </div>

        {/* Fee Records Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fee Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payment Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredFees.map((fee) => (
                  <tr key={fee.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{fee.studentName}</div>
                      <div className="text-sm text-gray-500">{fee.studentId} • {fee.grade}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{fee.feeType}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">${fee.amount}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(fee.dueDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={fee.status} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {fee.paymentDate ? new Date(fee.paymentDate).toLocaleDateString() : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          View Details
                        </button>
                        {fee.status !== 'paid' && (
                          <button className="text-green-600 hover:text-green-900">
                            Record Payment
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Payment Status Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Status</h2>
            <div className="space-y-3">
              <PaymentStatusBar status="Paid" count={78} percentage={78} color="bg-green-500" />
              <PaymentStatusBar status="Pending" count={15} percentage={15} color="bg-yellow-500" />
              <PaymentStatusBar status="Overdue" count={7} percentage={7} color="bg-red-500" />
            </div>
          </div>

          {/* Monthly Revenue Trend */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Monthly Revenue</h2>
            <div className="space-y-3">
              <MonthlyRevenue month="January" amount={245000} change="+12.5%" />
              <MonthlyRevenue month="December" amount={218000} change="+8.2%" />
              <MonthlyRevenue month="November" amount={201000} change="+15.3%" />
              <MonthlyRevenue month="October" amount={174000} change="+5.7%" />
            </div>
          </div>
        </div>

        {/* Outstanding Payments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Outstanding Payments</h2>
          <div className="space-y-3">
            {mockFeeRecords.filter(fee => fee.status !== 'paid').map((fee) => (
              <OutstandingPayment
                key={fee.id}
                studentName={fee.studentName}
                feeType={fee.feeType}
                amount={fee.amount}
                dueDate={fee.dueDate}
                status={fee.status}
              />
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <QuickActionCard
            title="Send Reminders"
            description="Send payment reminders to outstanding fees"
            icon={CreditCard}
            color="blue"
          />
          <QuickActionCard
            title="Generate Invoices"
            description="Create and send fee invoices"
            icon={FileText}
            color="green"
          />
          <QuickActionCard
            title="Financial Reports"
            description="View detailed financial analytics"
            icon={BarChart3}
            color="purple"
          />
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

function FeeCategoryCard({ title, amount, frequency, students, color }: {
  title: string;
  amount: number;
  frequency: string;
  students: number;
  color: string;
}) {
  const colorClasses = {
    blue: 'bg-blue-50 border-blue-200',
    green: 'bg-green-50 border-green-200',
    purple: 'bg-purple-50 border-purple-200'
  }

  return (
    <div className={`p-4 border rounded-lg ${colorClasses[color as keyof typeof colorClasses]}`}>
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <div className="text-2xl font-bold text-gray-900 mb-1">${amount}</div>
      <div className="text-sm text-gray-600 mb-2">{frequency}</div>
      <div className="text-sm text-gray-500">{students} students enrolled</div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const statusConfig = {
    paid: { color: 'bg-green-100 text-green-700', label: 'Paid' },
    pending: { color: 'bg-yellow-100 text-yellow-700', label: 'Pending' },
    overdue: { color: 'bg-red-100 text-red-700', label: 'Overdue' }
  }

  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
      {config.label}
    </span>
  )
}

function PaymentStatusBar({ status, count, percentage, color }: {
  status: string;
  count: number;
  percentage: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{status}</span>
        <span className="font-medium text-gray-900">{count} payments ({percentage}%)</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`${color} h-2 rounded-full`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  )
}

function MonthlyRevenue({ month, amount, change }: {
  month: string;
  amount: number;
  change: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-600">{month}</span>
      <div className="text-right">
        <span className="text-sm font-medium text-gray-900">${amount.toLocaleString()}</span>
        <div className="text-sm text-green-600">{change}</div>
      </div>
    </div>
  )
}

function OutstandingPayment({ studentName, feeType, amount, dueDate, status }: {
  studentName: string;
  feeType: string;
  amount: number;
  dueDate: string;
  status: string;
}) {
  return (
    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
            <span className="text-sm font-medium text-gray-700">
              {studentName.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-900">{studentName}</h3>
          <p className="text-sm text-gray-500">{feeType} • Due: {new Date(dueDate).toLocaleDateString()}</p>
        </div>
      </div>
      <div className="text-right">
        <div className="text-sm font-medium text-gray-900">${amount}</div>
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
          status === 'overdue' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
        }`}>
          {status === 'overdue' ? 'Overdue' : 'Pending'}
        </span>
      </div>
    </div>
  )
}

function QuickActionCard({ title, description, icon: Icon, color }: {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}) {
  const colorClasses = {
    blue: 'bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200',
    green: 'bg-green-50 hover:bg-green-100 text-green-700 border-green-200',
    purple: 'bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200'
  }

  return (
    <button className={`p-6 border rounded-lg text-left transition-colors ${colorClasses[color as keyof typeof colorClasses]}`}>
      <Icon className="h-8 w-8 mb-3" />
      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </button>
  )
}