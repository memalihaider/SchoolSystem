"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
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
  BookOpen,
  Search,
  Filter,
  Eye,
  Mail,
  Phone,
  User,
  CalendarDays
} from "lucide-react"
import {
  mockStudents,
  mockExamResults,
  mockFeePayments,
  mockAssignments,
  mockNotifications,
  mockAttendance,
  getUserById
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

export default function ParentChildrenPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [selectedChild, setSelectedChild] = useState<string | null>(null)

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

  // Mock children data - in real app, this would be filtered by parent
  const children = mockStudents.slice(0, 2).map(student => ({
    ...student,
    grade: 'Grade 10',
    attendance: 95,
    gpa: 3.7,
    upcomingAssignments: 3,
    pendingFees: 250
  }))

  const selectedChildData = selectedChild ? children.find(c => c.id === selectedChild) : children[0]

  return (
    <DashboardLayout navigation={navigation} userRole="Parent" title="Parent Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Children</h1>
            <p className="text-gray-500 mt-1">Monitor your children's academic progress and activities</p>
          </div>
        </div>

        {/* Children Selector */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Child</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {children.map((child) => (
              <button
                key={child.id}
                onClick={() => setSelectedChild(child.id)}
                className={`p-4 border rounded-lg text-left hover:bg-gray-50 transition-colors ${
                  selectedChild === child.id || (!selectedChild && child.id === children[0].id)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <div className="h-12 w-12 rounded-full bg-gray-300 flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-700">
                        {(() => {
                          const user = getUserById(child.userId)
                          return user ? `${user.firstName[0]}${user.lastName[0]}` : 'U'
                        })()}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      {(() => {
                        const user = getUserById(child.userId)
                        return user ? `${user.firstName} ${user.lastName}` : 'Unknown Student'
                      })()}
                    </h3>
                    <p className="text-sm text-gray-500">{child.className} • Student ID: {child.admissionNumber}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {selectedChildData && (
          <>
            {/* Child Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard
                title="Current GPA"
                value={selectedChildData.gpa.toString()}
                change="Excellent performance"
                trend="up"
                icon={Award}
                iconColor="bg-yellow-500"
              />
              <MetricCard
                title="Attendance Rate"
                value={`${selectedChildData.attendance}%`}
                change="Above average"
                trend="up"
                icon={CheckCircle}
                iconColor="bg-green-500"
              />
              <MetricCard
                title="Pending Assignments"
                value={selectedChildData.upcomingAssignments.toString()}
                change="Due this week"
                trend="neutral"
                icon={FileText}
                iconColor="bg-blue-500"
              />
              <MetricCard
                title="Outstanding Fees"
                value={`$${selectedChildData.pendingFees}`}
                change="Due soon"
                trend="down"
                icon={DollarSign}
                iconColor="bg-red-500"
              />
            </div>

            {/* Academic Performance */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Grades */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Grades</h2>
                <div className="space-y-3">
                  <GradeItem subject="Mathematics" grade="A" score="95%" teacher="Mr. Johnson" />
                  <GradeItem subject="English" grade="A-" score="92%" teacher="Ms. Davis" />
                  <GradeItem subject="Science" grade="B+" score="88%" teacher="Mr. Wilson" />
                  <GradeItem subject="History" grade="A" score="96%" teacher="Mrs. Brown" />
                  <GradeItem subject="Art" grade="B" score="85%" teacher="Ms. Taylor" />
                </div>
              </div>

              {/* Upcoming Events */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h2>
                <div className="space-y-3">
                  <EventItem
                    title="Mathematics Test"
                    date="Dec 30, 2024"
                    time="10:00 AM"
                    type="exam"
                  />
                  <EventItem
                    title="Science Project Due"
                    date="Jan 5, 2025"
                    time="End of Day"
                    type="assignment"
                  />
                  <EventItem
                    title="Parent-Teacher Conference"
                    date="Jan 10, 2025"
                    time="2:00 PM"
                    type="meeting"
                  />
                  <EventItem
                    title="School Holiday"
                    date="Dec 25-31, 2024"
                    time="All Day"
                    type="holiday"
                  />
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-4">
                <ActivityItem
                  icon={FileText}
                  title="Assignment Submitted"
                  description="Mathematics homework submitted successfully"
                  time="2 hours ago"
                  color="bg-blue-500"
                />
                <ActivityItem
                  icon={CheckCircle}
                  title="Attendance Marked"
                  description="Present for all classes today"
                  time="1 day ago"
                  color="bg-green-500"
                />
                <ActivityItem
                  icon={Award}
                  title="Grade Updated"
                  description="New grade posted for English Literature"
                  time="2 days ago"
                  color="bg-yellow-500"
                />
                <ActivityItem
                  icon={DollarSign}
                  title="Fee Payment"
                  description="Tuition fee payment received"
                  time="3 days ago"
                  color="bg-purple-500"
                />
                <ActivityItem
                  icon={MessageSquare}
                  title="Message from Teacher"
                  description="New message from Mathematics teacher"
                  time="4 days ago"
                  color="bg-red-500"
                />
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Student Contact</h3>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="h-4 w-4 mr-2" />
                      {(() => {
                        const user = getUserById(selectedChildData.userId)
                        return user?.email || 'No email provided'
                      })()}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone className="h-4 w-4 mr-2" />
                      {(() => {
                        const user = getUserById(selectedChildData.userId)
                        return user?.phone || '+1 (555) 123-4567'
                      })()}
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-900 mb-3">Emergency Contact</h3>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-600">
                      <User className="h-4 w-4 mr-2" />
                      {session.user?.name || 'Parent Name'}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone className="h-4 w-4 mr-2" />
                      +1 (555) 987-6543
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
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

function GradeItem({ subject, grade, score, teacher }: {
  subject: string;
  grade: string;
  score: string;
  teacher: string;
}) {
  return (
    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
      <div>
        <div className="text-sm font-medium text-gray-900">{subject}</div>
        <div className="text-sm text-gray-500">Teacher: {teacher}</div>
      </div>
      <div className="text-right">
        <div className="text-lg font-bold text-gray-900">{grade}</div>
        <div className="text-sm text-gray-500">{score}</div>
      </div>
    </div>
  )
}

function EventItem({ title, date, time, type }: {
  title: string;
  date: string;
  time: string;
  type: string;
}) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'exam': return 'bg-red-100 text-red-700'
      case 'assignment': return 'bg-blue-100 text-blue-700'
      case 'meeting': return 'bg-green-100 text-green-700'
      case 'holiday': return 'bg-yellow-100 text-yellow-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
      <div className="flex items-center space-x-3">
        <CalendarDays className="h-5 w-5 text-gray-400" />
        <div>
          <div className="text-sm font-medium text-gray-900">{title}</div>
          <div className="text-sm text-gray-500">{date} • {time}</div>
        </div>
      </div>
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(type)}`}>
        {type}
      </span>
    </div>
  )
}

function ActivityItem({ icon: Icon, title, description, time, color }: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  time: string;
  color: string;
}) {
  return (
    <div className="flex items-start space-x-3">
      <div className={`${color} p-2 rounded-lg`}>
        <Icon className="h-4 w-4 text-white" />
      </div>
      <div className="flex-1">
        <div className="text-sm font-medium text-gray-900">{title}</div>
        <div className="text-sm text-gray-500">{description}</div>
        <div className="text-xs text-gray-400 mt-1">{time}</div>
      </div>
    </div>
  )
}