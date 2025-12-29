"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  Users,
  Search,
  Filter,
  UserPlus,
  UserMinus,
  ArrowRightLeft,
  FileText,
  Calendar,
  BarChart3,
  PieChart,
  Settings,
  Eye,
  Edit,
  MoreVertical,
  GraduationCap,
  AlertTriangle,
  CheckCircle,
  XCircle
} from "lucide-react"
import {
  mockUsers,
  mockClasses
} from "@/lib/mock-data"

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: BarChart3 },
  { name: 'Admissions', href: '/admin/admissions', icon: UserPlus },
  { name: 'Students', href: '/admin/students', icon: Users },
  { name: 'Timetable', href: '/admin/timetable', icon: Calendar },
  { name: 'Fees', href: '/admin/fees', icon: PieChart },
  { name: 'Reports', href: '/admin/reports', icon: FileText },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
]

export default function AdminStudents() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterGrade, setFilterGrade] = useState("all")
  const [selectedAction, setSelectedAction] = useState("")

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

  const totalStudents = mockUsers.filter(u => u.role === 'STUDENT').length
  const activeStudents = mockUsers.filter(u => u.role === 'STUDENT' && u.status === 'ACTIVE').length
  const inactiveStudents = mockUsers.filter(u => u.role === 'STUDENT' && u.status === 'INACTIVE').length
  const graduatedStudents = mockUsers.filter(u => u.role === 'STUDENT' && u.status === 'SUSPENDED').length

  const filteredStudents = mockUsers.filter(user => user.role === 'STUDENT').filter(student => {
    const matchesSearch = student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || student.status === filterStatus
    const matchesGrade = filterGrade === 'all' // For now, we'll skip grade filtering since User doesn't have grade

    return matchesSearch && matchesStatus && matchesGrade
  })

  const handleBulkAction = (action: string) => {
    // In a real app, this would handle bulk operations
    console.log(`Performing ${action} on selected students`)
    setSelectedAction("")
  }

  return (
    <DashboardLayout navigation={navigation} userRole="Admin" title="Admin Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Student Management</h1>
            <p className="text-gray-500 mt-1">Manage student enrollment, transfers, and records</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <select
              value={selectedAction}
              onChange={(e) => handleBulkAction(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Bulk Actions</option>
              <option value="transfer">Transfer Students</option>
              <option value="deactivate">Deactivate Accounts</option>
              <option value="export">Export Data</option>
              <option value="send-notification">Send Notification</option>
            </select>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <UserPlus className="h-4 w-4 mr-2" />
              Add Student
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Students"
            value={totalStudents.toString()}
            change="Enrolled this year"
            trend="neutral"
            icon={Users}
            iconColor="bg-blue-500"
          />
          <MetricCard
            title="Active Students"
            value={activeStudents.toString()}
            change="Currently enrolled"
            trend="up"
            icon={GraduationCap}
            iconColor="bg-green-500"
          />
          <MetricCard
            title="Inactive Students"
            value={inactiveStudents.toString()}
            change="Temporarily inactive"
            trend="neutral"
            icon={AlertTriangle}
            iconColor="bg-yellow-500"
          />
          <MetricCard
            title="Graduated"
            value={graduatedStudents.toString()}
            change="This academic year"
            trend="up"
            icon={CheckCircle}
            iconColor="bg-purple-500"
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
                  placeholder="Search students..."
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
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="graduated">Graduated</option>
              </select>
              <select
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Grades</option>
                <option value="9">Grade 9</option>
                <option value="10">Grade 10</option>
                <option value="11">Grade 11</option>
                <option value="12">Grade 12</option>
              </select>
            </div>
            <div className="text-sm text-gray-500">
              Showing {filteredStudents.length} of {totalStudents} students
            </div>
          </div>
        </div>

        {/* Students List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Enrollment Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredStudents.map((student) => {
                  // For now, we'll use placeholder class info since User doesn't have class data
                  const classInfo = mockClasses[0] // Placeholder

                  return (
                    <tr key={student.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                              <span className="text-sm font-medium text-gray-700">
                                {student.firstName[0]}{student.lastName[0]}
                              </span>
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {student.firstName} {student.lastName}
                            </div>
                            <div className="text-sm text-gray-500">{student.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-mono text-gray-900">{student.id}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-900">Grade 10</span>
                        {classInfo && (
                          <div className="text-sm text-gray-500">{classInfo.name}</div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(student.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge status={student.status} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button className="text-blue-600 hover:text-blue-900">
                            <Eye className="h-4 w-4" />
                          </button>
                          <button className="text-gray-600 hover:text-gray-900">
                            <Edit className="h-4 w-4" />
                          </button>
                          <button className="text-purple-600 hover:text-purple-900">
                            <ArrowRightLeft className="h-4 w-4" />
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

        {/* Student Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Status Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Enrollment Status</h2>
            <div className="space-y-3">
              <StatusBar status="Active" count={activeStudents} percentage={75} color="bg-green-500" />
              <StatusBar status="Inactive" count={inactiveStudents} percentage={15} color="bg-yellow-500" />
              <StatusBar status="Graduated" count={graduatedStudents} percentage={10} color="bg-blue-500" />
            </div>
          </div>

          {/* Grade Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Students by Grade</h2>
            <div className="space-y-3">
              <GradeBar grade="Grade 9" count={25} percentage={25} color="bg-blue-500" />
              <GradeBar grade="Grade 10" count={30} percentage={30} color="bg-green-500" />
              <GradeBar grade="Grade 11" count={28} percentage={28} color="bg-purple-500" />
              <GradeBar grade="Grade 12" count={17} percentage={17} color="bg-yellow-500" />
            </div>
          </div>
        </div>

        {/* Recent Transfers & Changes */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Student Changes</h2>
          <div className="space-y-4">
            <ChangeItem
              action="Student Transfer"
              details="Emma Thompson transferred from Grade 9A to Grade 9B"
              time="2 hours ago"
              type="transfer"
            />
            <ChangeItem
              action="Status Change"
              details="Michael Chen status changed to Inactive (Medical Leave)"
              time="1 day ago"
              type="status"
            />
            <ChangeItem
              action="New Enrollment"
              details="Sophia Rodriguez enrolled in Grade 10C"
              time="2 days ago"
              type="enrollment"
            />
            <ChangeItem
              action="Graduation"
              details="James Wilson graduated from Grade 12"
              time="1 week ago"
              type="graduation"
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <QuickActionCard
            title="Process Transfers"
            description="Handle student transfers between classes"
            icon={ArrowRightLeft}
            color="blue"
          />
          <QuickActionCard
            title="Update Records"
            description="Bulk update student information"
            icon={FileText}
            color="green"
          />
          <QuickActionCard
            title="Generate Reports"
            description="Create enrollment and transfer reports"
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

function StatusBadge({ status }: { status: string }) {
  const statusConfig = {
    active: { color: 'bg-green-100 text-green-700', label: 'Active' },
    inactive: { color: 'bg-yellow-100 text-yellow-700', label: 'Inactive' },
    graduated: { color: 'bg-blue-100 text-blue-700', label: 'Graduated' }
  }

  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.active

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
      {config.label}
    </span>
  )
}

function StatusBar({ status, count, percentage, color }: {
  status: string;
  count: number;
  percentage: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{status}</span>
        <span className="font-medium text-gray-900">{count} students ({percentage}%)</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`${color} h-2 rounded-full`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  )
}

function GradeBar({ grade, count, percentage, color }: {
  grade: string;
  count: number;
  percentage: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{grade}</span>
        <span className="font-medium text-gray-900">{count} students ({percentage}%)</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`${color} h-2 rounded-full`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  )
}

function ChangeItem({ action, details, time, type }: {
  action: string;
  details: string;
  time: string;
  type: string;
}) {
  const getIcon = () => {
    switch (type) {
      case 'transfer': return <ArrowRightLeft className="h-4 w-4 text-blue-500" />
      case 'status': return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case 'enrollment': return <UserPlus className="h-4 w-4 text-green-500" />
      case 'graduation': return <GraduationCap className="h-4 w-4 text-purple-500" />
      default: return <FileText className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="flex items-start space-x-3">
      <div className="flex-shrink-0 mt-1">
        {getIcon()}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900">{action}</p>
        <p className="text-sm text-gray-500">{details}</p>
        <p className="text-xs text-gray-400 mt-1">{time}</p>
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