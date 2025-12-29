"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import { 
  BarChart3, 
  Users, 
  GraduationCap, 
  TrendingUp, 
  TrendingDown,
  Calendar,
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  UserPlus,
  ClipboardList,
  DollarSign,
  Settings,
  Bell,
  Search,
  Plus,
  Filter
} from "lucide-react"
import { 
  mockStudents, 
  mockClasses,
  mockFeePayments,
  mockAttendance,
  mockNotifications,
  getAttendanceStatistics,
  getFinancialStatistics
} from "@/lib/mock-data"

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: BarChart3 },
  { name: 'Admissions', href: '/admin/admissions', icon: UserPlus },
  { name: 'Students', href: '/admin/students', icon: GraduationCap },
  { name: 'Timetable', href: '/admin/timetable', icon: Calendar },
  { name: 'Fees', href: '/admin/fees', icon: DollarSign },
  { name: 'Reports', href: '/admin/reports', icon: FileText },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
]

export default function AdminDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('overview')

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

  const attendanceStats = getAttendanceStatistics()
  const financialStats = getFinancialStatistics()

  return (
    <DashboardLayout navigation={navigation} userRole="Admin" title="Admin Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-500 mt-1">School operations and management</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4 mr-2" />
              New Admission
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Today's Attendance"
            value={`${attendanceStats.presentPercentage}%`}
            subtitle={`${attendanceStats.present} present, ${attendanceStats.absent} absent`}
            icon={CheckCircle}
            iconColor="bg-green-500"
          />
          <StatCard
            title="Pending Admissions"
            value="12"
            subtitle="5 require documents"
            icon={UserPlus}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="Fee Collection"
            value={`$${financialStats.collected.toLocaleString()}`}
            subtitle={`${financialStats.pendingPayments} pending payments`}
            icon={DollarSign}
            iconColor="bg-yellow-500"
          />
          <StatCard
            title="Active Classes"
            value={mockClasses.length.toString()}
            subtitle={`${mockStudents.length} total students`}
            icon={ClipboardList}
            iconColor="bg-purple-500"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Tasks and Actions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Today's Tasks */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Today's Tasks</h2>
                <span className="text-sm text-gray-500">December 28, 2024</span>
              </div>
              <div className="space-y-3">
                <TaskItem
                  title="Review new admission applications"
                  count="12 pending"
                  priority="high"
                  status="pending"
                />
                <TaskItem
                  title="Process fee payments"
                  count="8 payments"
                  priority="medium"
                  status="in-progress"
                />
                <TaskItem
                  title="Update class timetables for Q2"
                  count="4 classes"
                  priority="medium"
                  status="pending"
                />
                <TaskItem
                  title="Send fee reminders"
                  count="23 students"
                  priority="low"
                  status="completed"
                />
                <TaskItem
                  title="Verify student documents"
                  count="5 students"
                  priority="high"
                  status="pending"
                />
              </div>
            </div>

            {/* Recent Admissions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">Recent Admissions</h2>
                  <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                    View All
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {mockStudents.map((student) => (
                      <tr key={student.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-medium text-sm">
                              {student.admissionNumber.slice(-2)}
                            </div>
                            <div className="ml-3">
                              <p className="text-sm font-medium text-gray-900">{student.guardianName.split(' ')[0]}'s Child</p>
                              <p className="text-xs text-gray-500">{student.admissionNumber}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">{student.className}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">Dec 20, 2024</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                            {student.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <QuickActionButton icon={UserPlus} label="New Admission" color="blue" />
                <QuickActionButton icon={DollarSign} label="Record Payment" color="green" />
                <QuickActionButton icon={Calendar} label="Update Timetable" color="purple" />
                <QuickActionButton icon={Bell} label="Send Notification" color="yellow" />
                <QuickActionButton icon={FileText} label="Generate Report" color="gray" />
              </div>
            </div>

            {/* Fee Collection Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Fee Summary</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Due</span>
                  <span className="font-semibold text-gray-900">${financialStats.totalFees.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Collected</span>
                  <span className="font-semibold text-green-600">${financialStats.collected.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Pending</span>
                  <span className="font-semibold text-yellow-600">${financialStats.pending.toLocaleString()}</span>
                </div>
                <div className="pt-4 border-t">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-500">Collection Rate</span>
                    <span className="font-medium text-gray-900">{financialStats.collectionRate}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full" 
                      style={{ width: `${financialStats.collectionRate}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Announcements */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Announcements</h2>
                <button className="text-sm text-blue-600 hover:text-blue-700">+ Add</button>
              </div>
              <div className="space-y-3">
                {mockNotifications.slice(0, 3).map((notif) => (
                  <div key={notif.id} className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-900">{notif.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{notif.createdAt.toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function StatCard({ 
  title, 
  value, 
  subtitle,
  icon: Icon, 
  iconColor 
}: { 
  title: string
  value: string
  subtitle: string
  icon: React.ComponentType<{ className?: string }>
  iconColor: string
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div className={`${iconColor} p-3 rounded-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        <p className="text-gray-500 text-sm mt-1">{title}</p>
        <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
      </div>
    </div>
  )
}

function TaskItem({ title, count, priority, status }: { title: string; count: string; priority: 'high' | 'medium' | 'low'; status: 'pending' | 'in-progress' | 'completed' }) {
  const priorityColors = {
    high: 'bg-red-100 text-red-700',
    medium: 'bg-yellow-100 text-yellow-700',
    low: 'bg-blue-100 text-blue-700',
  }
  const statusIcons = {
    pending: <Clock className="h-4 w-4 text-gray-400" />,
    'in-progress': <AlertCircle className="h-4 w-4 text-yellow-500" />,
    completed: <CheckCircle className="h-4 w-4 text-green-500" />,
  }

  return (
    <div className={`flex items-center justify-between p-3 rounded-lg ${status === 'completed' ? 'bg-gray-50' : 'bg-white border border-gray-200'}`}>
      <div className="flex items-center space-x-3">
        {statusIcons[status]}
        <div>
          <p className={`text-sm font-medium ${status === 'completed' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
            {title}
          </p>
          <p className="text-xs text-gray-500">{count}</p>
        </div>
      </div>
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[priority]}`}>
        {priority}
      </span>
    </div>
  )
}

function QuickActionButton({ icon: Icon, label, color }: { icon: React.ComponentType<{ className?: string }>; label: string; color: string }) {
  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200',
    green: 'bg-green-50 hover:bg-green-100 text-green-700 border-green-200',
    purple: 'bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200',
    yellow: 'bg-yellow-50 hover:bg-yellow-100 text-yellow-700 border-yellow-200',
    gray: 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200',
  }

  return (
    <button className={`w-full flex items-center space-x-3 p-3 rounded-lg border transition-colors ${colorClasses[color]}`}>
      <Icon className="h-5 w-5" />
      <span className="text-sm font-medium">{label}</span>
    </button>
  )
}
