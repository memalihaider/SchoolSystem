"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import { 
  BarChart3, 
  BookOpen, 
  Calendar,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  GraduationCap,
  Bell,
  Settings,
  TrendingUp,
  Award,
  Target,
  BookmarkCheck
} from "lucide-react"
import { 
  mockStudents,
  mockTimetable,
  mockAssignments,
  mockExamResults,
  mockFeePayments,
  mockNotifications,
  getAttendanceStatistics
} from "@/lib/mock-data"

const navigation = [
  { name: 'Dashboard', href: '/student', icon: BarChart3 },
  { name: 'My Classes', href: '/student/classes', icon: BookOpen },
  { name: 'Assignments', href: '/student/assignments', icon: FileText },
  { name: 'Schedule', href: '/student/schedule', icon: Calendar },
  { name: 'Results', href: '/student/results', icon: Award },
  { name: 'Attendance', href: '/student/attendance', icon: CheckCircle },
  { name: 'Fees', href: '/student/fees', icon: Target },
  { name: 'Settings', href: '/student/settings', icon: Settings },
]

export default function StudentDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.push("/login")
      return
    }
    if (session.user?.role !== 'STUDENT') {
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

  const student = mockStudents[0]
  const todaySchedule = mockTimetable.filter(t => t.dayOfWeek === new Date().getDay() || t.dayOfWeek === 1).slice(0, 5)
  const pendingAssignments = mockAssignments.filter(a => a.status === 'ACTIVE')
  const myResults = mockExamResults.filter(r => r.studentId === 'student-1')
  const myFees = mockFeePayments.filter(f => f.studentId === 'student-1')
  const studentNotifications = mockNotifications.filter(n => !n.targetRole || n.targetRole === 'STUDENT')

  // Calculate GPA
  const avgPercentage = myResults.reduce((sum, r) => sum + r.percentage, 0) / Math.max(myResults.length, 1)

  return (
    <DashboardLayout navigation={navigation} userRole="Student" title="Student Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-6 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold">Welcome back, {session.user?.name?.split(' ')[0]}!</h1>
              <p className="text-blue-100 mt-1">{student.className} • Roll No. {student.rollNumber}</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <div className="text-center">
                <p className="text-3xl font-bold">{avgPercentage.toFixed(1)}%</p>
                <p className="text-blue-200 text-sm">Overall Average</p>
              </div>
              <div className="h-12 w-px bg-blue-400"></div>
              <div className="text-center">
                <p className="text-3xl font-bold">A</p>
                <p className="text-blue-200 text-sm">Current Grade</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Attendance"
            value="92%"
            subtitle="This semester"
            icon={CheckCircle}
            iconColor="bg-green-500"
            trend="up"
          />
          <StatCard
            title="Assignments"
            value={pendingAssignments.length.toString()}
            subtitle="Pending submission"
            icon={FileText}
            iconColor="bg-yellow-500"
          />
          <StatCard
            title="Classes Today"
            value={todaySchedule.length.toString()}
            subtitle="Next: Mathematics"
            icon={BookOpen}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="Fee Status"
            value="Paid"
            subtitle="Q1 2024-25"
            icon={Target}
            iconColor="bg-purple-500"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Today's Schedule */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Today's Classes</h2>
                <span className="text-sm text-gray-500">
                  {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                </span>
              </div>
              <div className="space-y-3">
                {todaySchedule.map((schedule, index) => (
                  <ClassItem
                    key={schedule.id}
                    time={`${schedule.startTime} - ${schedule.endTime}`}
                    subject={schedule.subjectName}
                    teacher={schedule.teacherName}
                    room={schedule.roomNumber}
                    status={index === 0 ? 'current' : index < 2 ? 'completed' : 'upcoming'}
                  />
                ))}
              </div>
            </div>

            {/* Pending Assignments */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Pending Assignments</h2>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
              </div>
              <div className="space-y-3">
                {pendingAssignments.map((assignment) => (
                  <AssignmentItem key={assignment.id} assignment={assignment} />
                ))}
              </div>
            </div>

            {/* Recent Results */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Recent Results</h2>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myResults.map((result) => (
                  <ResultCard key={result.id} result={result} />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Performance Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Subject Performance</h2>
              <div className="space-y-4">
                <SubjectScore subject="Mathematics" score={85} />
                <SubjectScore subject="Physics" score={78} />
                <SubjectScore subject="Chemistry" score={82} />
                <SubjectScore subject="English" score={88} />
                <SubjectScore subject="History" score={75} />
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
                <span className="bg-red-100 text-red-700 text-xs font-medium px-2 py-1 rounded-full">
                  {studentNotifications.filter(n => !n.isRead).length} new
                </span>
              </div>
              <div className="space-y-3">
                {studentNotifications.slice(0, 4).map((notif) => (
                  <NotificationItem key={notif.id} notification={notif} />
                ))}
              </div>
            </div>

            {/* Fee Status */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Fee Status</h2>
              <div className="space-y-3">
                {myFees.slice(0, 3).map((fee) => (
                  <FeeItem key={fee.id} fee={fee} />
                ))}
              </div>
              <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                Pay Fees Online
              </button>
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
          <TrendingUp className={`h-4 w-4 ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`} />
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

function ClassItem({ time, subject, teacher, room, status }: { time: string; subject: string; teacher: string; room: string; status: 'current' | 'completed' | 'upcoming' }) {
  const statusConfig = {
    current: { bg: 'bg-blue-50 border-blue-200', badge: 'bg-blue-600 text-white', label: 'Now' },
    completed: { bg: 'bg-gray-50 border-gray-200', badge: 'bg-gray-200 text-gray-600', label: 'Done' },
    upcoming: { bg: 'bg-white border-gray-200', badge: 'bg-green-100 text-green-700', label: 'Upcoming' },
  }
  const config = statusConfig[status]

  return (
    <div className={`flex items-center justify-between p-4 rounded-lg border ${config.bg}`}>
      <div className="flex items-center space-x-4">
        <div className="text-center min-w-[80px]">
          <p className="text-sm font-medium text-gray-900">{time.split(' - ')[0]}</p>
          <p className="text-xs text-gray-500">{time.split(' - ')[1]}</p>
        </div>
        <div className="h-10 w-px bg-gray-200"></div>
        <div>
          <p className="font-medium text-gray-900">{subject}</p>
          <p className="text-sm text-gray-500">{teacher} • {room}</p>
        </div>
      </div>
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.badge}`}>
        {config.label}
      </span>
    </div>
  )
}

function AssignmentItem({ assignment }: { assignment: typeof mockAssignments[0] }) {
  const daysLeft = Math.ceil((assignment.dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  const isUrgent = daysLeft <= 2

  return (
    <div className={`p-4 rounded-lg border ${isUrgent ? 'border-red-200 bg-red-50' : 'border-gray-200 bg-white'}`}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-gray-900">{assignment.title}</h3>
          <p className="text-sm text-gray-500">{assignment.subjectName} • {assignment.totalMarks} marks</p>
        </div>
        <div className="text-right">
          <p className={`text-sm font-medium ${isUrgent ? 'text-red-600' : 'text-gray-900'}`}>
            {daysLeft > 0 ? `${daysLeft} days left` : 'Due today'}
          </p>
          <p className="text-xs text-gray-500">{assignment.dueDate.toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  )
}

function ResultCard({ result }: { result: typeof mockExamResults[0] }) {
  const gradeColors: Record<string, string> = {
    'A+': 'bg-green-100 text-green-700',
    'A': 'bg-green-100 text-green-700',
    'B+': 'bg-blue-100 text-blue-700',
    'B': 'bg-blue-100 text-blue-700',
    'C': 'bg-yellow-100 text-yellow-700',
    'D': 'bg-orange-100 text-orange-700',
    'F': 'bg-red-100 text-red-700',
  }

  return (
    <div className="p-4 rounded-lg border border-gray-200 bg-white">
      <div className="flex items-center justify-between mb-2">
        <span className={`px-2 py-1 rounded-full text-sm font-medium ${gradeColors[result.grade] || 'bg-gray-100 text-gray-700'}`}>
          {result.grade}
        </span>
        {result.rank && (
          <span className="text-sm text-gray-500">Rank #{result.rank}</span>
        )}
      </div>
      <p className="font-medium text-gray-900">{result.marksObtained}/{result.totalMarks}</p>
      <p className="text-sm text-gray-500">{result.percentage}%</p>
    </div>
  )
}

function SubjectScore({ subject, score }: { subject: string; score: number }) {
  const getColor = (score: number) => {
    if (score >= 80) return 'bg-green-500'
    if (score >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{subject}</span>
        <span className="font-medium text-gray-900">{score}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`${getColor(score)} h-2 rounded-full`} style={{ width: `${score}%` }}></div>
      </div>
    </div>
  )
}

function NotificationItem({ notification }: { notification: typeof mockNotifications[0] }) {
  const typeIcons = {
    INFO: <Bell className="h-4 w-4 text-blue-500" />,
    WARNING: <AlertCircle className="h-4 w-4 text-yellow-500" />,
    SUCCESS: <CheckCircle className="h-4 w-4 text-green-500" />,
    ERROR: <AlertCircle className="h-4 w-4 text-red-500" />,
    ANNOUNCEMENT: <Bell className="h-4 w-4 text-purple-500" />,
  }

  return (
    <div className={`flex items-start space-x-3 p-2 rounded-lg ${!notification.isRead ? 'bg-blue-50' : ''}`}>
      <div className="mt-1">{typeIcons[notification.type]}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900">{notification.title}</p>
        <p className="text-xs text-gray-500 mt-0.5 truncate">{notification.message}</p>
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
