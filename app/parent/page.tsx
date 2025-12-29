"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import { 
  BarChart3, 
  GraduationCap, 
  Calendar,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Bell,
  Settings,
  TrendingUp,
  TrendingDown,
  DollarSign,
  MessageSquare,
  Award,
  BookOpen
} from "lucide-react"
import { 
  mockStudents,
  mockExamResults,
  mockFeePayments,
  mockAssignments,
  mockNotifications,
  mockAttendance
} from "@/lib/mock-data"

const navigation = [
  { name: 'Dashboard', href: '/parent', icon: BarChart3 },
  { name: 'My Children', href: '/parent/children', icon: GraduationCap },
  { name: 'Attendance', href: '/parent/attendance', icon: CheckCircle },
  { name: 'Results', href: '/parent/results', icon: Award },
  { name: 'Fees', href: '/parent/fees', icon: DollarSign },
  { name: 'Messages', href: '/parent/messages', icon: MessageSquare },
  { name: 'Schedule', href: '/parent/schedule', icon: Calendar },
  { name: 'Settings', href: '/parent/settings', icon: Settings },
]

export default function ParentDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.push("/login")
      return
    }
    if (session.user?.role !== 'PARENT') {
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

  // Child's data
  const child = mockStudents[0]
  const childResults = mockExamResults.filter(r => r.studentId === 'student-1')
  const childFees = mockFeePayments.filter(f => f.studentId === 'student-1')
  const childAttendance = mockAttendance.filter(a => a.studentId === 'student-1')
  const parentNotifications = mockNotifications.filter(n => !n.targetRole || n.targetRole === 'PARENT')

  const avgPercentage = childResults.reduce((sum, r) => sum + r.percentage, 0) / Math.max(childResults.length, 1)
  const attendanceRate = (childAttendance.filter(a => a.status === 'PRESENT').length / Math.max(childAttendance.length, 1)) * 100
  const pendingFees = childFees.filter(f => f.status === 'PENDING' || f.status === 'PARTIAL')
  const totalPending = pendingFees.reduce((sum, f) => sum + (f.amount - f.paidAmount), 0)

  return (
    <DashboardLayout navigation={navigation} userRole="Parent" title="Parent Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome, {session.user?.name?.split(' ')[0]}!</h1>
          <p className="text-gray-500 mt-1">Monitor your child's academic progress</p>
        </div>

        {/* Child Overview Card */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-6 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
                AT
              </div>
              <div>
                <h2 className="text-xl font-bold">Alex Thompson</h2>
                <p className="text-blue-100">{child.className} • Roll No. {child.rollNumber}</p>
                <p className="text-blue-200 text-sm">Admission No: {child.admissionNumber}</p>
              </div>
            </div>
            <div className="mt-4 md:mt-0 grid grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-3xl font-bold">{avgPercentage.toFixed(0)}%</p>
                <p className="text-blue-200 text-sm">Avg. Score</p>
              </div>
              <div>
                <p className="text-3xl font-bold">{attendanceRate.toFixed(0)}%</p>
                <p className="text-blue-200 text-sm">Attendance</p>
              </div>
              <div>
                <p className="text-3xl font-bold">A</p>
                <p className="text-blue-200 text-sm">Grade</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Attendance"
            value={`${attendanceRate.toFixed(0)}%`}
            subtitle="This month"
            icon={CheckCircle}
            iconColor="bg-green-500"
            trend={attendanceRate >= 90 ? 'up' : 'down'}
          />
          <StatCard
            title="Academic Rank"
            value="#3"
            subtitle="In class"
            icon={Award}
            iconColor="bg-yellow-500"
            trend="up"
          />
          <StatCard
            title="Pending Assignments"
            value="2"
            subtitle="Due this week"
            icon={FileText}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="Fee Due"
            value={`$${totalPending}`}
            subtitle={pendingFees.length > 0 ? `${pendingFees.length} pending` : 'All paid'}
            icon={DollarSign}
            iconColor={totalPending > 0 ? "bg-red-500" : "bg-green-500"}
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent Results */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Recent Exam Results</h2>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Marks</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rank</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    <ResultRow subject="Mathematics" marks={85} total={100} grade="A" rank={3} />
                    <ResultRow subject="Physics" marks={78} total={100} grade="B+" rank={5} />
                    <ResultRow subject="Chemistry" marks={82} total={100} grade="A" rank={4} />
                    <ResultRow subject="English" marks={88} total={100} grade="A" rank={2} />
                  </tbody>
                </table>
              </div>
            </div>

            {/* Subject Performance */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Subject Performance</h2>
              <div className="space-y-4">
                <PerformanceBar subject="Mathematics" score={85} classAvg={72} />
                <PerformanceBar subject="Physics" score={78} classAvg={68} />
                <PerformanceBar subject="Chemistry" score={82} classAvg={70} />
                <PerformanceBar subject="English" score={88} classAvg={75} />
                <PerformanceBar subject="History" score={75} classAvg={71} />
              </div>
              <div className="mt-4 pt-4 border-t flex items-center justify-center space-x-6 text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded bg-blue-500 mr-2"></div>
                  <span className="text-gray-600">Your Child</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded bg-gray-300 mr-2"></div>
                  <span className="text-gray-600">Class Average</span>
                </div>
              </div>
            </div>

            {/* Attendance Calendar */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Attendance Overview</h2>
                <select className="text-sm border border-gray-300 rounded-lg px-3 py-1.5">
                  <option>December 2024</option>
                  <option>November 2024</option>
                  <option>October 2024</option>
                </select>
              </div>
              <div className="grid grid-cols-7 gap-2 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
                    {day}
                  </div>
                ))}
                {Array.from({ length: 31 }, (_, i) => {
                  const status = i % 7 === 0 || i % 7 === 6 ? 'holiday' : i === 15 ? 'absent' : i === 20 ? 'late' : 'present'
                  const statusColors = {
                    present: 'bg-green-100 text-green-700',
                    absent: 'bg-red-100 text-red-700',
                    late: 'bg-yellow-100 text-yellow-700',
                    holiday: 'bg-gray-100 text-gray-400',
                  }
                  return (
                    <div
                      key={i}
                      className={`text-center text-sm py-2 rounded ${statusColors[status]}`}
                    >
                      {i + 1}
                    </div>
                  )
                })}
              </div>
              <div className="flex justify-center space-x-4 text-xs">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded bg-green-100 mr-1"></div>
                  <span>Present</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded bg-red-100 mr-1"></div>
                  <span>Absent</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded bg-yellow-100 mr-1"></div>
                  <span>Late</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded bg-gray-100 mr-1"></div>
                  <span>Holiday</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Fee Status */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Fee Status</h2>
              <div className="space-y-3">
                {childFees.map((fee) => (
                  <FeeItem key={fee.id} fee={fee} />
                ))}
              </div>
              {totalPending > 0 && (
                <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                  Pay Now (${totalPending})
                </button>
              )}
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
                <span className="bg-red-100 text-red-700 text-xs font-medium px-2 py-1 rounded-full">
                  {parentNotifications.filter(n => !n.isRead).length} new
                </span>
              </div>
              <div className="space-y-3">
                {parentNotifications.slice(0, 4).map((notif) => (
                  <NotificationItem key={notif.id} notification={notif} />
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <QuickAction icon={MessageSquare} label="Message Teacher" color="blue" />
                <QuickAction icon={Calendar} label="Request Meeting" color="green" />
                <QuickAction icon={FileText} label="Download Report Card" color="purple" />
                <QuickAction icon={Bell} label="Apply for Leave" color="yellow" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function StatCard({ title, value, subtitle, icon: Icon, iconColor, trend }: { title: string; value: string; subtitle: string; icon: React.ComponentType<{ className?: string }>; iconColor: string; trend?: 'up' | 'down' }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div className={`${iconColor} p-3 rounded-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        {trend && (
          trend === 'up' ? <TrendingUp className="h-4 w-4 text-green-500" /> : <TrendingDown className="h-4 w-4 text-red-500" />
        )}
      </div>
      <div className="mt-4">
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        <p className="text-gray-500 text-sm mt-1">{title}</p>
        <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
      </div>
    </div>
  )
}

function ResultRow({ subject, marks, total, grade, rank }: { subject: string; marks: number; total: number; grade: string; rank: number }) {
  const percentage = (marks / total) * 100
  const isPass = percentage >= 40

  return (
    <tr className="hover:bg-gray-50">
      <td className="px-4 py-3">
        <p className="font-medium text-gray-900">{subject}</p>
      </td>
      <td className="px-4 py-3">
        <p className="text-gray-900">{marks}/{total}</p>
        <p className="text-xs text-gray-500">{percentage}%</p>
      </td>
      <td className="px-4 py-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          grade.startsWith('A') ? 'bg-green-100 text-green-700' : 
          grade.startsWith('B') ? 'bg-blue-100 text-blue-700' : 
          'bg-yellow-100 text-yellow-700'
        }`}>
          {grade}
        </span>
      </td>
      <td className="px-4 py-3 text-gray-600">#{rank}</td>
      <td className="px-4 py-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${isPass ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {isPass ? 'Pass' : 'Fail'}
        </span>
      </td>
    </tr>
  )
}

function PerformanceBar({ subject, score, classAvg }: { subject: string; score: number; classAvg: number }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className="text-gray-700">{subject}</span>
        <span className="font-medium text-gray-900">{score}%</span>
      </div>
      <div className="relative h-2 bg-gray-200 rounded-full">
        <div className="absolute h-2 bg-gray-400 rounded-full" style={{ width: `${classAvg}%` }}></div>
        <div className="absolute h-2 bg-blue-500 rounded-full" style={{ width: `${score}%` }}></div>
      </div>
    </div>
  )
}

function FeeItem({ fee }: { fee: typeof mockFeePayments[0] }) {
  const statusConfig = {
    PAID: { color: 'text-green-600 bg-green-100', icon: CheckCircle },
    PENDING: { color: 'text-yellow-600 bg-yellow-100', icon: Clock },
    PARTIAL: { color: 'text-orange-600 bg-orange-100', icon: AlertCircle },
    OVERDUE: { color: 'text-red-600 bg-red-100', icon: AlertCircle },
  }
  const config = statusConfig[fee.status]
  const Icon = config.icon

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
      <div>
        <p className="text-sm font-medium text-gray-900">{fee.feeName}</p>
        <p className="text-xs text-gray-500">Due: {fee.dueDate.toLocaleDateString()}</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-medium text-gray-900">${fee.amount}</p>
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${config.color}`}>
          <Icon className="h-3 w-3 mr-1" />
          {fee.status}
        </span>
      </div>
    </div>
  )
}

function NotificationItem({ notification }: { notification: typeof mockNotifications[0] }) {
  return (
    <div className={`p-3 rounded-lg ${!notification.isRead ? 'bg-blue-50' : 'bg-gray-50'}`}>
      <p className="text-sm font-medium text-gray-900">{notification.title}</p>
      <p className="text-xs text-gray-500 mt-1">{notification.createdAt.toLocaleDateString()}</p>
    </div>
  )
}

function QuickAction({ icon: Icon, label, color }: { icon: React.ComponentType<{ className?: string }>; label: string; color: string }) {
  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200',
    green: 'bg-green-50 hover:bg-green-100 text-green-700 border-green-200',
    purple: 'bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200',
    yellow: 'bg-yellow-50 hover:bg-yellow-100 text-yellow-700 border-yellow-200',
  }

  return (
    <button className={`w-full flex items-center space-x-3 p-3 rounded-lg border transition-colors ${colorClasses[color]}`}>
      <Icon className="h-5 w-5" />
      <span className="text-sm font-medium">{label}</span>
    </button>
  )
}
