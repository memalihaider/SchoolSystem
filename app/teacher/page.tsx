"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import { 
  BarChart3, 
  Users, 
  BookOpen, 
  Calendar,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  ClipboardCheck,
  GraduationCap,
  MessageSquare,
  Settings,
  PlusCircle
} from "lucide-react"
import { 
  mockTeachers,
  mockClasses,
  mockAssignments,
  mockTimetable,
  mockStudents,
  getAttendanceStatistics
} from "@/lib/mock-data"

const navigation = [
  { name: 'Dashboard', href: '/teacher', icon: BarChart3 },
  { name: 'My Classes', href: '/teacher/classes', icon: Users },
  { name: 'Attendance', href: '/teacher/attendance', icon: ClipboardCheck },
  { name: 'Assignments', href: '/teacher/assignments', icon: FileText },
  { name: 'Schedule', href: '/teacher/schedule', icon: Calendar },
  { name: 'Gradebook', href: '/teacher/gradebook', icon: BookOpen },
  { name: 'Messages', href: '/teacher/messages', icon: MessageSquare },
  { name: 'Settings', href: '/teacher/settings', icon: Settings },
]

export default function TeacherDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.push("/login")
      return
    }
    if (session.user?.role !== 'TEACHER') {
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

  const teacher = mockTeachers[0]
  const todaySchedule = mockTimetable.filter(t => t.dayOfWeek === new Date().getDay() || t.dayOfWeek === 1).slice(0, 5)
  const attendanceStats = getAttendanceStatistics()
  const pendingAssignments = mockAssignments.filter(a => a.status === 'ACTIVE')

  return (
    <DashboardLayout navigation={navigation} userRole="Teacher" title="Teacher Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, {session.user?.name?.split(' ')[0]}!</h1>
            <p className="text-gray-500 mt-1">{teacher.departmentName} Department • {teacher.subjects.join(', ')}</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <PlusCircle className="h-4 w-4 mr-2" />
              Create Assignment
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="My Students"
            value="125"
            subtitle="Across 4 classes"
            icon={GraduationCap}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="Today's Attendance"
            value={`${attendanceStats.presentPercentage}%`}
            subtitle={`${attendanceStats.present}/${attendanceStats.total} present`}
            icon={CheckCircle}
            iconColor="bg-green-500"
          />
          <StatCard
            title="Pending Grades"
            value="28"
            subtitle="3 assignments"
            icon={FileText}
            iconColor="bg-yellow-500"
          />
          <StatCard
            title="Classes Today"
            value={todaySchedule.length.toString()}
            subtitle="Next: Mathematics"
            icon={Calendar}
            iconColor="bg-purple-500"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Schedule */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Today's Schedule</h2>
              <span className="text-sm text-gray-500">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </span>
            </div>
            <div className="space-y-3">
              {todaySchedule.map((schedule, index) => (
                <ScheduleItem
                  key={schedule.id}
                  time={`${schedule.startTime} - ${schedule.endTime}`}
                  subject={schedule.subjectName}
                  className={schedule.className}
                  room={schedule.roomNumber}
                  status={index === 0 ? 'current' : index < 2 ? 'completed' : 'upcoming'}
                />
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                <QuickAction icon={ClipboardCheck} label="Take Attendance" color="green" />
                <QuickAction icon={FileText} label="New Assignment" color="blue" />
                <QuickAction icon={BookOpen} label="Enter Grades" color="purple" />
                <QuickAction icon={MessageSquare} label="Messages" color="yellow" />
              </div>
            </div>

            {/* Pending Tasks */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Pending Tasks</h2>
              <div className="space-y-3">
                <TaskItem
                  title="Grade Math Assignment"
                  subtitle="Grade 10-A • 18 submissions"
                  priority="high"
                />
                <TaskItem
                  title="Submit Lab Report Marks"
                  subtitle="Grade 10-B • Due today"
                  priority="high"
                />
                <TaskItem
                  title="Review Essay Submissions"
                  subtitle="Grade 11-A • 24 pending"
                  priority="medium"
                />
                <TaskItem
                  title="Prepare Quiz Questions"
                  subtitle="Physics • Jan 5"
                  priority="low"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Active Assignments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Active Assignments</h2>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {pendingAssignments.map((assignment) => (
              <AssignmentRow key={assignment.id} assignment={assignment} />
            ))}
          </div>
        </div>

        {/* My Classes */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">My Classes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockClasses.slice(0, 4).map((cls) => (
              <ClassCard key={cls.id} classData={cls} />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function StatCard({ title, value, subtitle, icon: Icon, iconColor }: { title: string; value: string; subtitle: string; icon: React.ComponentType<{ className?: string }>; iconColor: string }) {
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

function ScheduleItem({ time, subject, className, room, status }: { time: string; subject: string; className: string; room: string; status: 'current' | 'completed' | 'upcoming' }) {
  const statusConfig = {
    current: { bg: 'bg-blue-50 border-blue-200', dot: 'bg-blue-500', text: 'In Progress' },
    completed: { bg: 'bg-gray-50 border-gray-200', dot: 'bg-gray-400', text: 'Completed' },
    upcoming: { bg: 'bg-white border-gray-200', dot: 'bg-green-500', text: 'Upcoming' },
  }
  const config = statusConfig[status]

  return (
    <div className={`flex items-center justify-between p-4 rounded-lg border ${config.bg}`}>
      <div className="flex items-center space-x-4">
        <div className={`w-3 h-3 rounded-full ${config.dot}`}></div>
        <div>
          <p className="font-medium text-gray-900">{subject}</p>
          <p className="text-sm text-gray-500">{className} • {room}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm font-medium text-gray-900">{time}</p>
        <p className="text-xs text-gray-500">{config.text}</p>
      </div>
    </div>
  )
}

function QuickAction({ icon: Icon, label, color }: { icon: React.ComponentType<{ className?: string }>; label: string; color: string }) {
  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-50 hover:bg-blue-100 text-blue-700',
    green: 'bg-green-50 hover:bg-green-100 text-green-700',
    purple: 'bg-purple-50 hover:bg-purple-100 text-purple-700',
    yellow: 'bg-yellow-50 hover:bg-yellow-100 text-yellow-700',
  }

  return (
    <button className={`${colorClasses[color]} p-3 rounded-lg text-center transition-colors`}>
      <Icon className="h-5 w-5 mx-auto mb-1" />
      <span className="text-xs font-medium">{label}</span>
    </button>
  )
}

function TaskItem({ title, subtitle, priority }: { title: string; subtitle: string; priority: 'high' | 'medium' | 'low' }) {
  const priorityColors = {
    high: 'border-l-red-500',
    medium: 'border-l-yellow-500',
    low: 'border-l-blue-500',
  }

  return (
    <div className={`p-3 bg-gray-50 rounded-r-lg border-l-4 ${priorityColors[priority]}`}>
      <p className="text-sm font-medium text-gray-900">{title}</p>
      <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
    </div>
  )
}

function AssignmentRow({ assignment }: { assignment: typeof mockAssignments[0] }) {
  const progress = (assignment.submissionCount / assignment.totalStudents) * 100

  return (
    <div className="p-4 hover:bg-gray-50 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h3 className="font-medium text-gray-900">{assignment.title}</h3>
          <p className="text-sm text-gray-500">{assignment.subjectName} • {assignment.className}</p>
        </div>
        <div className="flex items-center space-x-6">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-900">{assignment.submissionCount}/{assignment.totalStudents}</p>
            <p className="text-xs text-gray-500">Submissions</p>
          </div>
          <div className="w-24">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Due</p>
            <p className="text-sm font-medium text-gray-900">{assignment.dueDate.toLocaleDateString()}</p>
          </div>
          <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            View
          </button>
        </div>
      </div>
    </div>
  )
}

function ClassCard({ classData }: { classData: typeof mockClasses[0] }) {
  return (
    <div className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <span className="text-lg font-semibold text-gray-900">{classData.name} {classData.section}</span>
        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">{classData.roomNumber}</span>
      </div>
      <p className="text-sm text-gray-500 mb-2">{classData.studentCount} students</p>
      <div className="flex flex-wrap gap-1">
        {classData.subjects.slice(0, 3).map((subject, i) => (
          <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
            {subject}
          </span>
        ))}
      </div>
    </div>
  )
}
