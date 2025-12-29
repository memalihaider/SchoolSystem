"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import { 
  BarChart3, 
  Users, 
  GraduationCap, 
  TrendingUp, 
  TrendingDown,
  BookOpen,
  Calendar,
  Bell,
  FileText,
  Award,
  Clock,
  CheckCircle,
  AlertTriangle,
  Target,
  PieChart,
  Settings,
  Briefcase
} from "lucide-react"
import { 
  mockSchools, 
  mockStudents, 
  mockTeachers, 
  mockClasses,
  mockExaminations,
  getAttendanceStatistics,
  getFinancialStatistics,
  mockNotifications
} from "@/lib/mock-data"

const navigation = [
  { name: 'Dashboard', href: '/principal', icon: BarChart3 },
  { name: 'Academics', href: '/principal/academics', icon: BookOpen },
  { name: 'Staff', href: '/principal/staff', icon: Briefcase },
  { name: 'Students', href: '/principal/students', icon: GraduationCap },
  { name: 'Reports', href: '/principal/reports', icon: PieChart },
  { name: 'Settings', href: '/principal/settings', icon: Settings },
]

export default function PrincipalDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()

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

  const school = mockSchools[0]
  const attendanceStats = getAttendanceStatistics()
  const financialStats = getFinancialStatistics()

  return (
    <DashboardLayout navigation={navigation} userRole="Principal" title="Principal Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Principal Dashboard</h1>
            <p className="text-gray-500 mt-1">{school.name}</p>
          </div>
          <div className="mt-4 md:mt-0">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              Academic Year 2024-25
            </span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Students"
            value={school.studentCount.toLocaleString()}
            change="+45 this month"
            trend="up"
            icon={GraduationCap}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="Total Teachers"
            value={school.teacherCount.toString()}
            change="+3 this month"
            trend="up"
            icon={Users}
            iconColor="bg-green-500"
          />
          <StatCard
            title="Attendance Rate"
            value={`${attendanceStats.presentPercentage}%`}
            change="+2.5%"
            trend="up"
            icon={CheckCircle}
            iconColor="bg-purple-500"
          />
          <StatCard
            title="Fee Collection"
            value={`${financialStats.collectionRate}%`}
            change="+5%"
            trend="up"
            icon={Target}
            iconColor="bg-yellow-500"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Performance Overview */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Academic Performance Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <PerformanceMetric
                label="Pass Rate"
                value="94.5%"
                target="95%"
                status="warning"
              />
              <PerformanceMetric
                label="Avg. Score"
                value="78.2%"
                target="75%"
                status="success"
              />
              <PerformanceMetric
                label="Top Performers"
                value="156"
                target="150"
                status="success"
              />
              <PerformanceMetric
                label="Need Support"
                value="23"
                target="30"
                status="success"
              />
            </div>

            {/* Class Performance */}
            <h3 className="text-md font-semibold text-gray-900 mt-6 mb-4">Class-wise Performance</h3>
            <div className="space-y-3">
              {mockClasses.slice(0, 4).map((cls, index) => (
                <ClassPerformance 
                  key={cls.id}
                  className={`${cls.name} ${cls.section}`}
                  score={85 - index * 3}
                  students={cls.studentCount}
                  teacher={cls.teacherName}
                />
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Upcoming Events */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h2>
              <div className="space-y-4">
                <EventItem
                  title="Final Examinations"
                  date="Mar 15-25, 2025"
                  type="exam"
                />
                <EventItem
                  title="Parent-Teacher Meeting"
                  date="Jan 10, 2025"
                  type="meeting"
                />
                <EventItem
                  title="Annual Sports Day"
                  date="Feb 5, 2025"
                  type="event"
                />
                <EventItem
                  title="Science Exhibition"
                  date="Feb 20, 2025"
                  type="event"
                />
              </div>
            </div>

            {/* Staff Overview */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Staff Overview</h2>
              <div className="space-y-3">
                <StaffStat label="Present Today" value="78" total="85" />
                <StaffStat label="On Leave" value="5" total="85" />
                <StaffStat label="Training" value="2" total="85" />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-3 bg-blue-50 hover:bg-blue-100 rounded-lg text-blue-700 text-sm font-medium transition-colors">
                  <FileText className="h-5 w-5 mx-auto mb-1" />
                  View Reports
                </button>
                <button className="p-3 bg-green-50 hover:bg-green-100 rounded-lg text-green-700 text-sm font-medium transition-colors">
                  <Bell className="h-5 w-5 mx-auto mb-1" />
                  Announcements
                </button>
                <button className="p-3 bg-purple-50 hover:bg-purple-100 rounded-lg text-purple-700 text-sm font-medium transition-colors">
                  <Calendar className="h-5 w-5 mx-auto mb-1" />
                  Schedule
                </button>
                <button className="p-3 bg-yellow-50 hover:bg-yellow-100 rounded-lg text-yellow-700 text-sm font-medium transition-colors">
                  <Award className="h-5 w-5 mx-auto mb-1" />
                  Awards
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Notifications */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Notifications</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockNotifications.slice(0, 3).map((notif) => (
              <NotificationCard key={notif.id} notification={notif} />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function StatCard({ 
  title, 
  value, 
  change, 
  trend, 
  icon: Icon, 
  iconColor 
}: { 
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: React.ComponentType<{ className?: string }>
  iconColor: string
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div className={`${iconColor} p-3 rounded-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className={`flex items-center text-sm ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
          {trend === 'up' ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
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

function PerformanceMetric({ label, value, target, status }: { label: string; value: string; target: string; status: 'success' | 'warning' | 'danger' }) {
  const statusColors = {
    success: 'text-green-600 bg-green-50',
    warning: 'text-yellow-600 bg-yellow-50',
    danger: 'text-red-600 bg-red-50',
  }

  return (
    <div className={`p-4 rounded-lg ${statusColors[status]}`}>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-sm opacity-80">{label}</p>
      <p className="text-xs mt-1">Target: {target}</p>
    </div>
  )
}

function ClassPerformance({ className, score, students, teacher }: { className: string; score: number; students: number; teacher: string }) {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
      <div>
        <p className="font-medium text-gray-900">{className}</p>
        <p className="text-sm text-gray-500">{teacher} • {students} students</p>
      </div>
      <div className="text-right">
        <p className={`text-lg font-bold ${score >= 80 ? 'text-green-600' : score >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
          {score}%
        </p>
        <p className="text-xs text-gray-500">Avg. Score</p>
      </div>
    </div>
  )
}

function EventItem({ title, date, type }: { title: string; date: string; type: 'exam' | 'meeting' | 'event' }) {
  const typeConfig = {
    exam: { color: 'bg-red-100 text-red-700', icon: FileText },
    meeting: { color: 'bg-blue-100 text-blue-700', icon: Users },
    event: { color: 'bg-green-100 text-green-700', icon: Calendar },
  }
  const config = typeConfig[type]
  const Icon = config.icon

  return (
    <div className="flex items-center space-x-3">
      <div className={`p-2 rounded-lg ${config.color}`}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1">
        <p className="font-medium text-gray-900 text-sm">{title}</p>
        <p className="text-xs text-gray-500">{date}</p>
      </div>
    </div>
  )
}

function StaffStat({ label, value, total }: { label: string; value: string; total: string }) {
  const percentage = (parseInt(value) / parseInt(total)) * 100

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{label}</span>
        <span className="font-medium text-gray-900">{value}/{total}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-blue-600 h-2 rounded-full" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  )
}

function NotificationCard({ notification }: { notification: typeof mockNotifications[0] }) {
  const typeColors = {
    INFO: 'border-blue-200 bg-blue-50',
    WARNING: 'border-yellow-200 bg-yellow-50',
    SUCCESS: 'border-green-200 bg-green-50',
    ERROR: 'border-red-200 bg-red-50',
    ANNOUNCEMENT: 'border-purple-200 bg-purple-50',
  }

  return (
    <div className={`p-4 rounded-lg border ${typeColors[notification.type]}`}>
      <h3 className="font-medium text-gray-900 text-sm">{notification.title}</h3>
      <p className="text-xs text-gray-600 mt-1 line-clamp-2">{notification.message}</p>
      <div className="flex items-center mt-2 text-xs text-gray-500">
        <Clock className="h-3 w-3 mr-1" />
        {notification.createdAt.toLocaleDateString()}
      </div>
    </div>
  )
}
