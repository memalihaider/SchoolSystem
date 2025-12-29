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
  Mail,
  Phone,
  MapPin,
  Calendar,
  Award,
  TrendingUp,
  BarChart3,
  PieChart,
  Settings,
  Eye,
  Edit,
  MoreVertical,
  GraduationCap
} from "lucide-react"
import {
  mockUsers,
  mockClasses
} from "@/lib/mock-data"

const navigation = [
  { name: 'Dashboard', href: '/principal', icon: BarChart3 },
  { name: 'Academics', href: '/principal/academics', icon: Users },
  { name: 'Staff', href: '/principal/staff', icon: Users },
  { name: 'Students', href: '/principal/students', icon: Users },
  { name: 'Reports', href: '/principal/reports', icon: PieChart },
  { name: 'Settings', href: '/principal/settings', icon: Settings },
]

export default function PrincipalStudents() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterGrade, setFilterGrade] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.push("/login")
      return
    }
    if (session.user?.role !== 'PRINCIPAL') {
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
  const newAdmissions = mockUsers.filter(u => u.role === 'STUDENT').filter(s => {
    // Since User doesn't have admissionDate, we'll use a mock calculation
    return Math.random() > 0.8 // Mock 20% as new admissions
  }).length

  const filteredStudents = mockUsers.filter(user => user.role === 'STUDENT').filter(student => {
    const matchesSearch = student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGrade = filterGrade === 'all' // For now, skip grade filtering
    const matchesStatus = filterStatus === 'all' || student.status === filterStatus

    return matchesSearch && matchesGrade && matchesStatus
  })

  return (
    <DashboardLayout navigation={navigation} userRole="Principal" title="Principal Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Student Management</h1>
            <p className="text-gray-500 mt-1">Monitor student enrollment and performance</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Filter className="h-4 w-4 mr-2" />
              Export Data
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <UserPlus className="h-4 w-4 mr-2" />
              Admit Student
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Students"
            value={totalStudents.toString()}
            change="+8.2% from last year"
            trend="up"
            icon={Users}
            iconColor="bg-blue-500"
          />
          <MetricCard
            title="Active Students"
            value={activeStudents.toString()}
            change="98% attendance rate"
            trend="up"
            icon={GraduationCap}
            iconColor="bg-green-500"
          />
          <MetricCard
            title="New Admissions"
            value={newAdmissions.toString()}
            change="This month"
            trend="neutral"
            icon={UserPlus}
            iconColor="bg-purple-500"
          />
          <MetricCard
            title="Average GPA"
            value="3.7"
            change="+0.2 improvement"
            trend="up"
            icon={Award}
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
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:w-64"
                />
              </div>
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
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">GPA</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredStudents.map((student) => {
                  const mockGPA = (3.0 + Math.random() * 1.0).toFixed(1)
                  const classInfo = mockClasses[0] // Placeholder

                  return (
                    <tr key={student.id} className="hover:bg-gray-50">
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
                            <div className="text-sm text-gray-500">
                              {new Date(student.createdAt).toLocaleDateString()}
                            </div>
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
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900">{mockGPA}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          <div className="flex items-center">
                            <Mail className="h-4 w-4 mr-1 text-gray-400" />
                            {student.email}
                          </div>
                          <div className="flex items-center mt-1">
                            <Phone className="h-4 w-4 mr-1 text-gray-400" />
                            {student.phone || '+1 (555) 123-4567'}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          student.status === 'ACTIVE'
                            ? 'bg-green-100 text-green-700'
                            : student.status === 'INACTIVE'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {student.status === 'ACTIVE' ? 'Active' :
                           student.status === 'INACTIVE' ? 'Inactive' : 'Graduated'}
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

        {/* Student Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Grade Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Students by Grade</h2>
            <div className="space-y-3">
              <GradeBar grade="Grade 9" count={85} percentage={21} color="bg-blue-500" />
              <GradeBar grade="Grade 10" count={92} percentage={23} color="bg-green-500" />
              <GradeBar grade="Grade 11" count={88} percentage={22} color="bg-purple-500" />
              <GradeBar grade="Grade 12" count={135} percentage={34} color="bg-yellow-500" />
            </div>
          </div>

          {/* Performance Overview */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Performance Overview</h2>
            <div className="space-y-4">
              <PerformanceMetric
                label="Excellent (4.0 GPA)"
                count={45}
                percentage={11}
                color="bg-green-500"
              />
              <PerformanceMetric
                label="Good (3.0-3.9 GPA)"
                count={156}
                percentage={39}
                color="bg-blue-500"
              />
              <PerformanceMetric
                label="Average (2.0-2.9 GPA)"
                count={145}
                percentage={36}
                color="bg-yellow-500"
              />
              <PerformanceMetric
                label="Needs Support (< 2.0 GPA)"
                count={54}
                percentage={14}
                color="bg-red-500"
              />
            </div>
          </div>
        </div>

        {/* Recent Admissions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Admissions</h2>
          <div className="space-y-3">
            {mockUsers.slice(0, 5).map((student) => (
              <div key={student.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-700">
                        {student.firstName[0]}{student.lastName[0]}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      {student.firstName} {student.lastName}
                    </h3>
                    <p className="text-sm text-gray-500">
                      Student ID: {student.id} • Grade 10
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    Admitted: {new Date(student.createdAt).toLocaleDateString()}
                  </p>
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

function PerformanceMetric({ label, count, percentage, color }: {
  label: string;
  count: number;
  percentage: number;
  color: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <div className={`${color} w-3 h-3 rounded-full`}></div>
        <span className="text-sm text-gray-600">{label}</span>
      </div>
      <div className="text-right">
        <span className="text-sm font-medium text-gray-900">{count}</span>
        <span className="text-sm text-gray-500 ml-1">({percentage}%)</span>
      </div>
    </div>
  )
}