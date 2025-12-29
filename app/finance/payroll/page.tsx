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
  CalendarDays,
  UserCheck,
  Calculator
} from "lucide-react"
import {
  mockTeachers,
  mockStaff,
  mockUsers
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

// Mock payroll data
const mockPayroll = [
  {
    id: 'PAY001',
    employeeId: 'T001',
    employeeName: 'John Smith',
    position: 'Mathematics Teacher',
    department: 'Academic',
    baseSalary: 45000,
    allowances: 2000,
    deductions: 1500,
    netSalary: 45500,
    paymentDate: '2024-12-28',
    status: 'PAID',
    paymentMethod: 'BANK_TRANSFER'
  },
  {
    id: 'PAY002',
    employeeId: 'T002',
    employeeName: 'Sarah Johnson',
    position: 'English Teacher',
    department: 'Academic',
    baseSalary: 42000,
    allowances: 1800,
    deductions: 1300,
    netSalary: 42500,
    paymentDate: '2024-12-28',
    status: 'PAID',
    paymentMethod: 'BANK_TRANSFER'
  },
  {
    id: 'PAY003',
    employeeId: 'S001',
    employeeName: 'Mike Davis',
    position: 'Administrative Assistant',
    department: 'Administration',
    baseSalary: 35000,
    allowances: 1500,
    deductions: 1200,
    netSalary: 35300,
    paymentDate: '2024-12-28',
    status: 'PROCESSING',
    paymentMethod: 'BANK_TRANSFER'
  },
  {
    id: 'PAY004',
    employeeId: 'T003',
    employeeName: 'Emily Chen',
    position: 'Science Teacher',
    department: 'Academic',
    baseSalary: 46000,
    allowances: 2200,
    deductions: 1600,
    netSalary: 46600,
    paymentDate: '2024-12-15',
    status: 'PAID',
    paymentMethod: 'BANK_TRANSFER'
  },
  {
    id: 'PAY005',
    employeeId: 'S002',
    employeeName: 'Robert Wilson',
    position: 'IT Support',
    department: 'Technical',
    baseSalary: 38000,
    allowances: 1800,
    deductions: 1400,
    netSalary: 38400,
    paymentDate: '2024-12-15',
    status: 'PAID',
    paymentMethod: 'BANK_TRANSFER'
  }
]

export default function FinancePayrollPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterDepartment, setFilterDepartment] = useState("all")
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

  const payroll = mockPayroll

  const filteredPayroll = payroll.filter(record => {
    const matchesSearch = record.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.position.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment = filterDepartment === 'all' || record.department === filterDepartment
    const matchesStatus = filterStatus === 'all' || record.status === filterStatus

    return matchesSearch && matchesDepartment && matchesStatus
  })

  const totalPayroll = payroll.reduce((sum, p) => sum + p.netSalary, 0)
  const paidPayroll = payroll.filter(p => p.status === 'PAID').reduce((sum, p) => sum + p.netSalary, 0)
  const processingPayroll = payroll.filter(p => p.status === 'PROCESSING').reduce((sum, p) => sum + p.netSalary, 0)
  const academicStaff = payroll.filter(p => p.department === 'Academic').length
  const adminStaff = payroll.filter(p => p.department === 'Administration').length

  return (
    <DashboardLayout navigation={navigation} userRole="Finance" title="Finance Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Payroll Management</h1>
            <p className="text-gray-500 mt-1">Manage employee salaries and payroll processing</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Download className="h-4 w-4 mr-2" />
              Export Payroll
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Calculator className="h-4 w-4 mr-2" />
              Process Payroll
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Payroll"
            value={`$${totalPayroll.toLocaleString()}`}
            change="This month"
            trend="neutral"
            icon={DollarSign}
            iconColor="bg-green-500"
          />
          <MetricCard
            title="Paid Salaries"
            value={`$${paidPayroll.toLocaleString()}`}
            change="85% processed"
            trend="up"
            icon={CheckCircle}
            iconColor="bg-blue-500"
          />
          <MetricCard
            title="Processing"
            value={`$${processingPayroll.toLocaleString()}`}
            change="3 employees"
            trend="neutral"
            icon={Clock}
            iconColor="bg-yellow-500"
          />
          <MetricCard
            title="Academic Staff"
            value={academicStaff.toString()}
            change="Main department"
            trend="neutral"
            icon={Users}
            iconColor="bg-purple-500"
          />
        </div>

        {/* Payroll Overview */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Payroll Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">${paidPayroll.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Paid This Month</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: `${(paidPayroll / totalPayroll) * 100}%` }}></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">${processingPayroll.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Processing</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${(processingPayroll / totalPayroll) * 100}%` }}></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{payroll.length}</div>
              <div className="text-sm text-gray-600">Total Employees</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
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
                  placeholder="Search employees..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:w-64"
                />
              </div>
              <select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Departments</option>
                <option value="Academic">Academic</option>
                <option value="Administration">Administration</option>
                <option value="Technical">Technical</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="PAID">Paid</option>
                <option value="PROCESSING">Processing</option>
                <option value="PENDING">Pending</option>
              </select>
            </div>
            <div className="text-sm text-gray-500">
              Showing {filteredPayroll.length} of {payroll.length} employees
            </div>
          </div>
        </div>

        {/* Payroll List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Position</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Base Salary</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Allowances</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deductions</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Net Salary</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPayroll.map((record) => (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                            <span className="text-sm font-medium text-gray-700">
                              {record.employeeName.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {record.employeeName}
                          </div>
                          <div className="text-sm text-gray-500">
                            ID: {record.employeeId}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm text-gray-900">{record.position}</div>
                        <div className="text-sm text-gray-500">{record.department}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">${record.baseSalary.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-green-600">+${record.allowances.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-red-600">-${record.deductions.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">${record.netSalary.toLocaleString()}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        record.status === 'PAID'
                          ? 'bg-green-100 text-green-700'
                          : record.status === 'PROCESSING'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {record.status === 'PROCESSING' && <Clock className="h-3 w-3 mr-1" />}
                        {record.status}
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

        {/* Payroll Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Payroll Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Department Breakdown</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Academic</span>
                  <span className="text-sm font-medium">${payroll.filter(p => p.department === 'Academic').reduce((sum, p) => sum + p.netSalary, 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Administration</span>
                  <span className="text-sm font-medium">${payroll.filter(p => p.department === 'Administration').reduce((sum, p) => sum + p.netSalary, 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Technical</span>
                  <span className="text-sm font-medium">${payroll.filter(p => p.department === 'Technical').reduce((sum, p) => sum + p.netSalary, 0).toLocaleString()}</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-3">Payment Status</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Paid</span>
                  <span className="text-sm font-medium text-green-600">{payroll.filter(p => p.status === 'PAID').length} employees</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Processing</span>
                  <span className="text-sm font-medium text-yellow-600">{payroll.filter(p => p.status === 'PROCESSING').length} employees</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Amount</span>
                  <span className="text-sm font-medium">${totalPayroll.toLocaleString()}</span>
                </div>
              </div>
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