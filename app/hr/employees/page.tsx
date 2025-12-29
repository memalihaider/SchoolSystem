"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  BarChart3,
  Users,
  UserPlus,
  Calendar,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Settings,
  Briefcase,
  Award,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Mail,
  Phone,
  MapPin,
  Filter,
  Search,
  MoreVertical,
  Eye,
  Edit,
  Plus,
  GraduationCap,
  UserCheck
} from "lucide-react"
import {
  mockTeachers,
  mockStaff,
  mockUsers,
  getUserById
} from "@/lib/mock-data"

const navigation = [
  { name: 'Dashboard', href: '/hr', icon: BarChart3 },
  { name: 'Employees', href: '/hr/employees', icon: Users },
  { name: 'Recruitment', href: '/hr/recruitment', icon: UserPlus },
  { name: 'Attendance', href: '/hr/attendance', icon: Calendar },
  { name: 'Leave Management', href: '/hr/leave', icon: Clock },
  { name: 'Payroll', href: '/hr/payroll', icon: DollarSign },
  { name: 'Performance', href: '/hr/performance', icon: Award },
  { name: 'Settings', href: '/hr/settings', icon: Settings },
]

export default function HREmployeesPage() {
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
    if (session.user?.role !== 'HR') {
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

  const allEmployees = [...mockTeachers, ...mockStaff]

  const filteredEmployees = allEmployees.filter(employee => {
    const user = getUserById(employee.userId)
    const matchesSearch = user ? (
      user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ('subjects' in employee && employee.subjects?.some(subject => subject.toLowerCase().includes(searchTerm.toLowerCase())))
    ) : false
    const matchesDepartment = filterDepartment === 'all' || ('department' in employee ? employee.department === filterDepartment : employee.departmentName === filterDepartment)
    const matchesStatus = filterStatus === 'all' || employee.status === filterStatus

    return matchesSearch && matchesDepartment && matchesStatus
  })

  const totalEmployees = allEmployees.length
  const activeEmployees = allEmployees.filter(e => e.status === 'ACTIVE').length
  const academicStaff = allEmployees.filter(e => ('department' in e ? e.department === 'Academic' : e.departmentName === 'Academic')).length
  const adminStaff = allEmployees.filter(e => ('department' in e ? e.department === 'Administration' : e.departmentName === 'Administration')).length

  return (
    <DashboardLayout navigation={navigation} userRole="HR" title="HR Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Employee Management</h1>
            <p className="text-gray-500 mt-1">Manage employee information and records</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <FileText className="h-4 w-4 mr-2" />
              Export Data
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4 mr-2" />
              Add Employee
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Employees"
            value={totalEmployees.toString()}
            change="+2 this month"
            trend="up"
            icon={Users}
            iconColor="bg-blue-500"
          />
          <MetricCard
            title="Active Employees"
            value={activeEmployees.toString()}
            change="95% active rate"
            trend="up"
            icon={UserCheck}
            iconColor="bg-green-500"
          />
          <MetricCard
            title="Academic Staff"
            value={academicStaff.toString()}
            change="Main department"
            trend="neutral"
            icon={GraduationCap}
            iconColor="bg-purple-500"
          />
          <MetricCard
            title="Admin Staff"
            value={adminStaff.toString()}
            change="Support roles"
            trend="neutral"
            icon={Briefcase}
            iconColor="bg-yellow-500"
          />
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
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
                <option value="ON_LEAVE">On Leave</option>
              </select>
            </div>
            <div className="text-sm text-gray-500">
              Showing {filteredEmployees.length} of {totalEmployees} employees
            </div>
          </div>
        </div>

        {/* Employees List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Position</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Join Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Salary</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredEmployees.map((employee) => {
                  const user = getUserById(employee.userId)
                  return (
                    <tr key={employee.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                              <span className="text-sm font-medium text-gray-700">
                                {user ? `${user.firstName[0]}${user.lastName[0]}` : 'U'}
                              </span>
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {user ? `${user.firstName} ${user.lastName}` : 'Unknown Employee'}
                            </div>
                            <div className="text-sm text-gray-500">
                              {user?.email || 'No email'}
                            </div>
                          </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm text-gray-900">{'designation' in employee ? employee.designation : employee.subjects?.join(', ')}</div>
                        <div className="text-sm text-gray-500">ID: {employee.id}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{'department' in employee ? employee.department : employee.departmentName}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{new Date(employee.joinDate).toLocaleDateString()}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-900">${employee.salary?.toLocaleString() || 'N/A'}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        employee.status === 'ACTIVE'
                          ? 'bg-green-100 text-green-700'
                            : employee.status === 'ON_LEAVE'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                      }`}>
                        {employee.status}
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
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Department Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Department Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Department Distribution</h2>
            <div className="space-y-3">
              <DepartmentBar department="Academic" count={academicStaff} percentage={Math.round((academicStaff / totalEmployees) * 100)} color="bg-blue-500" />
              <DepartmentBar department="Administration" count={adminStaff} percentage={Math.round((adminStaff / totalEmployees) * 100)} color="bg-green-500" />
              <DepartmentBar department="Technical" count={allEmployees.filter(e => ('department' in e ? e.department === 'Technical' : e.departmentName === 'Technical')).length} percentage={Math.round((allEmployees.filter(e => ('department' in e ? e.department === 'Technical' : e.departmentName === 'Technical')).length / totalEmployees) * 100)} color="bg-purple-500" />
            </div>
          </div>

          {/* Recent Hires */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Hires</h2>
            <div className="space-y-3">
              {allEmployees.slice(0, 4).map((employee) => {
                const user = getUserById(employee.userId)
                return (
                  <div key={employee.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center">
                          <span className="text-xs font-medium text-gray-700">
                            {user ? `${user.firstName[0]}${user.lastName[0]}` : 'U'}
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{user ? `${user.firstName} ${user.lastName}` : 'Unknown Employee'}</div>
                        <div className="text-sm text-gray-500">{'designation' in employee ? employee.designation : employee.subjects?.join(', ')}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">
                        {new Date(employee.joinDate).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                )
              })}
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
        <div className="flex items-center">
          <div className={`${iconColor} p-3 rounded-lg`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <div className="ml-4">
            <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
            <p className="text-gray-500 text-sm mt-1">{title}</p>
          </div>
        </div>
        <div className={`text-sm ${
          trend === 'up' ? 'text-green-600' :
          trend === 'down' ? 'text-red-600' : 'text-gray-600'
        }`}>
          {change}
        </div>
      </div>
    </div>
  )
}

function DepartmentBar({ department, count, percentage, color }: {
  department: string;
  count: number;
  percentage: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{department}</span>
        <span className="font-medium text-gray-900">{count} employees ({percentage}%)</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`${color} h-2 rounded-full`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  )
}