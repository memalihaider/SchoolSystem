"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  Calendar,
  Clock,
  Users,
  MapPin,
  Plus,
  Edit,
  Trash2,
  Copy,
  Download,
  Upload,
  BarChart3,
  PieChart,
  Settings,
  FileText,
  UserPlus,
  AlertTriangle,
  CheckCircle
} from "lucide-react"

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: BarChart3 },
  { name: 'Admissions', href: '/admin/admissions', icon: UserPlus },
  { name: 'Students', href: '/admin/students', icon: Users },
  { name: 'Timetable', href: '/admin/timetable', icon: Calendar },
  { name: 'Fees', href: '/admin/fees', icon: PieChart },
  { name: 'Reports', href: '/admin/reports', icon: FileText },
  { name: 'Settings', href: '/admin/settings', icon: Settings },
]

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
const timeSlots = [
  '8:00 AM - 9:00 AM',
  '9:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '12:00 PM - 1:00 PM',
  '1:00 PM - 2:00 PM',
  '2:00 PM - 3:00 PM',
  '3:00 PM - 4:00 PM'
]

const mockTimetableData = {
  'Monday': {
    '8:00 AM - 9:00 AM': { subject: 'Mathematics', teacher: 'Dr. Smith', room: '101', class: 'Grade 10A' },
    '9:00 AM - 10:00 AM': { subject: 'English', teacher: 'Ms. Johnson', room: '102', class: 'Grade 10A' },
    '10:00 AM - 11:00 AM': { subject: 'Science', teacher: 'Mr. Davis', room: 'Lab 1', class: 'Grade 10A' },
    '11:00 AM - 12:00 PM': { subject: 'History', teacher: 'Mrs. Wilson', room: '103', class: 'Grade 10A' },
    '1:00 PM - 2:00 PM': { subject: 'Physical Education', teacher: 'Coach Brown', room: 'Gym', class: 'Grade 10A' },
    '2:00 PM - 3:00 PM': { subject: 'Art', teacher: 'Ms. Garcia', room: 'Art Room', class: 'Grade 10A' },
  },
  'Tuesday': {
    '8:00 AM - 9:00 AM': { subject: 'English', teacher: 'Ms. Johnson', room: '102', class: 'Grade 10A' },
    '9:00 AM - 10:00 AM': { subject: 'Mathematics', teacher: 'Dr. Smith', room: '101', class: 'Grade 10A' },
    '10:00 AM - 11:00 AM': { subject: 'Chemistry', teacher: 'Mr. Davis', room: 'Lab 2', class: 'Grade 10A' },
    '11:00 AM - 12:00 PM': { subject: 'Geography', teacher: 'Mrs. Wilson', room: '103', class: 'Grade 10A' },
    '1:00 PM - 2:00 PM': { subject: 'Computer Science', teacher: 'Mr. Lee', room: 'Computer Lab', class: 'Grade 10A' },
    '2:00 PM - 3:00 PM': { subject: 'Music', teacher: 'Ms. Taylor', room: 'Music Room', class: 'Grade 10A' },
  }
}

export default function AdminTimetable() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [selectedDay, setSelectedDay] = useState('Monday')
  const [selectedClass, setSelectedClass] = useState('Grade 10A')
  const [showAddModal, setShowAddModal] = useState(false)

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

  const totalClasses = 32 // Mock data
  const scheduledHours = 28
  const conflicts = 0
  const utilizationRate = 87.5

  return (
    <DashboardLayout navigation={navigation} userRole="Admin" title="Admin Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Timetable Management</h1>
            <p className="text-gray-500 mt-1">Create and manage class schedules</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Download className="h-4 w-4 mr-2" />
              Export Schedule
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Upload className="h-4 w-4 mr-2" />
              Import Schedule
            </button>
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Class
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Classes"
            value={totalClasses.toString()}
            change="This week"
            trend="neutral"
            icon={Calendar}
            iconColor="bg-blue-500"
          />
          <MetricCard
            title="Scheduled Hours"
            value={`${scheduledHours}h`}
            change="Out of 40 hours"
            trend="up"
            icon={Clock}
            iconColor="bg-green-500"
          />
          <MetricCard
            title="Conflicts"
            value={conflicts.toString()}
            change="No scheduling conflicts"
            trend="up"
            icon={AlertTriangle}
            iconColor="bg-red-500"
          />
          <MetricCard
            title="Room Utilization"
            value={`${utilizationRate}%`}
            change="Above target"
            trend="up"
            icon={CheckCircle}
            iconColor="bg-purple-500"
          />
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Class</label>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option>Grade 9A</option>
                  <option>Grade 9B</option>
                  <option>Grade 10A</option>
                  <option>Grade 10B</option>
                  <option>Grade 11A</option>
                  <option>Grade 11B</option>
                  <option>Grade 12A</option>
                  <option>Grade 12B</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Academic Year</label>
                <select className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                  <option>2024-2025</option>
                  <option>2023-2024</option>
                  <option>2022-2023</option>
                </select>
              </div>
            </div>
            <div className="flex space-x-2">
              <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                <Copy className="h-4 w-4 mr-2" />
                Copy Week
              </button>
              <button className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                <CheckCircle className="h-4 w-4 mr-2" />
                Publish Schedule
              </button>
            </div>
          </div>
        </div>

        {/* Timetable Grid */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Day Tabs */}
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {daysOfWeek.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm ${
                    selectedDay === day
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {day}
                </button>
              ))}
            </nav>
          </div>

          {/* Timetable Content */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teacher</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {timeSlots.map((timeSlot) => {
                  const classData = (mockTimetableData as any)[selectedDay]?.[timeSlot]

                  return (
                    <tr key={timeSlot} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{timeSlot}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {classData ? (
                          <div className="text-sm font-medium text-gray-900">{classData.subject}</div>
                        ) : (
                          <span className="text-sm text-gray-400">No class scheduled</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {classData ? (
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-2 text-gray-400" />
                            <span className="text-sm text-gray-900">{classData.teacher}</span>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {classData ? (
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-2 text-gray-400" />
                            <span className="text-sm text-gray-900">{classData.room}</span>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-400">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        {classData ? (
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 hover:text-blue-900">
                              <Edit className="h-4 w-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-900">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setShowAddModal(true)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Schedule Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Room Utilization */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Room Utilization</h2>
            <div className="space-y-3">
              <RoomUtilization room="Room 101" utilization={95} status="high" />
              <RoomUtilization room="Room 102" utilization={88} status="high" />
              <RoomUtilization room="Science Lab 1" utilization={76} status="medium" />
              <RoomUtilization room="Gym" utilization={65} status="medium" />
              <RoomUtilization room="Computer Lab" utilization={45} status="low" />
            </div>
          </div>

          {/* Teacher Workload */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Teacher Workload</h2>
            <div className="space-y-3">
              <TeacherWorkload teacher="Dr. Smith" hours={28} classes={6} status="optimal" />
              <TeacherWorkload teacher="Ms. Johnson" hours={26} classes={5} status="optimal" />
              <TeacherWorkload teacher="Mr. Davis" hours={32} classes={7} status="high" />
              <TeacherWorkload teacher="Mrs. Wilson" hours={24} classes={5} status="optimal" />
              <TeacherWorkload teacher="Coach Brown" hours={20} classes={4} status="low" />
            </div>
          </div>
        </div>

        {/* Conflicts & Issues */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Schedule Conflicts & Issues</h2>
          <div className="text-center py-8">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Conflicts Detected</h3>
            <p className="text-gray-500">All schedules are properly configured with no overlapping classes or resource conflicts.</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <QuickActionCard
            title="Auto Schedule"
            description="Generate optimal schedule automatically"
            icon={Calendar}
            color="blue"
          />
          <QuickActionCard
            title="Room Management"
            description="Manage classroom and facility bookings"
            icon={MapPin}
            color="green"
          />
          <QuickActionCard
            title="Substitute Planning"
            description="Plan for teacher absences and substitutes"
            icon={Users}
            color="purple"
          />
        </div>
      </div>

      {/* Add Class Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Class</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Mathematics</option>
                    <option>English</option>
                    <option>Science</option>
                    <option>History</option>
                    <option>Physical Education</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Teacher</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Dr. Smith</option>
                    <option>Ms. Johnson</option>
                    <option>Mr. Davis</option>
                    <option>Mrs. Wilson</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Room</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Room 101</option>
                    <option>Room 102</option>
                    <option>Science Lab 1</option>
                    <option>Gym</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Time Slot</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    {timeSlots.map(slot => (
                      <option key={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  Add Class
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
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

function RoomUtilization({ room, utilization, status }: {
  room: string;
  utilization: number;
  status: string;
}) {
  const getStatusColor = () => {
    switch (status) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{room}</span>
        <span className="font-medium text-gray-900">{utilization}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`${getStatusColor()} h-2 rounded-full`} style={{ width: `${utilization}%` }}></div>
      </div>
    </div>
  )
}

function TeacherWorkload({ teacher, hours, classes, status }: {
  teacher: string;
  hours: number;
  classes: number;
  status: string;
}) {
  const getStatusColor = () => {
    switch (status) {
      case 'high': return 'text-red-600'
      case 'optimal': return 'text-green-600'
      case 'low': return 'text-yellow-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className="flex items-center justify-between">
      <div>
        <span className="text-sm font-medium text-gray-900">{teacher}</span>
        <div className="text-sm text-gray-500">{classes} classes • {hours} hours/week</div>
      </div>
      <span className={`text-sm font-medium ${getStatusColor()}`}>
        {status === 'high' ? 'High' : status === 'optimal' ? 'Optimal' : 'Low'}
      </span>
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