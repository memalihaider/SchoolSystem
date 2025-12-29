"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  LayoutDashboard,
  Users,
  BookOpen,
  BarChart3,
  Calendar,
  DollarSign,
  Settings,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  UserCheck,
  Search,
  Filter,
  Download
} from "lucide-react"
import { mockClasses, mockStudents, mockUsers, mockAttendance } from "@/lib/mock-data"

const navigation = [
  { name: "Dashboard", href: "/teacher", icon: LayoutDashboard },
  { name: "My Classes", href: "/teacher/classes", icon: Users },
  { name: "Attendance", href: "/teacher/attendance", icon: Calendar },
  { name: "Assignments", href: "/teacher/assignments", icon: FileText },
  { name: "Examinations", href: "/teacher/exams", icon: BookOpen },
  { name: "Gradebook", href: "/teacher/grades", icon: BarChart3 },
  { name: "Timetable", href: "/teacher/timetable", icon: Calendar },
  { name: "Settings", href: "/teacher/settings", icon: Settings },
]

export default function TeacherAttendancePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [selectedClass, setSelectedClass] = useState<string>(mockClasses[0]?.id || "")
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [attendanceData, setAttendanceData] = useState<Record<string, 'present' | 'absent' | 'late'>>({})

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

  const selectedClassData = mockClasses.find(c => c.id === selectedClass)
  const classStudents = selectedClassData ? mockUsers.filter(u => u.role === 'STUDENT').slice(0, 15) : []

  // Initialize attendance data
  useEffect(() => {
    const initialAttendance: Record<string, 'present' | 'absent' | 'late'> = {}
    classStudents.forEach(student => {
      // Mock attendance data - in real app would come from database
      initialAttendance[student.id] = Math.random() > 0.1 ? 'present' : Math.random() > 0.5 ? 'late' : 'absent'
    })
    setAttendanceData(initialAttendance)
  }, [selectedClass, classStudents])

  const handleAttendanceChange = (studentId: string, status: 'present' | 'absent' | 'late') => {
    setAttendanceData(prev => ({
      ...prev,
      [studentId]: status
    }))
  }

  const saveAttendance = () => {
    // In real app, this would save to database
    alert('Attendance saved successfully!')
  }

  const attendanceStats = {
    present: Object.values(attendanceData).filter(status => status === 'present').length,
    absent: Object.values(attendanceData).filter(status => status === 'absent').length,
    late: Object.values(attendanceData).filter(status => status === 'late').length,
  }

  return (
    <DashboardLayout navigation={navigation} userRole="Teacher" title="Teacher Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Attendance Management</h1>
            <p className="text-gray-500 mt-1">Mark and manage student attendance</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </button>
            <button
              onClick={saveAttendance}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Save Attendance
            </button>
          </div>
        </div>

        {/* Class and Date Selection */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Class</label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {mockClasses.slice(0, 3).map((classItem) => (
                  <option key={classItem.id} value={classItem.id}>
                    {classItem.name} - {classItem.grade} Grade
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Attendance Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            title="Present"
            value={attendanceStats.present.toString()}
            color="green"
            icon={CheckCircle}
          />
          <StatCard
            title="Absent"
            value={attendanceStats.absent.toString()}
            color="red"
            icon={XCircle}
          />
          <StatCard
            title="Late"
            value={attendanceStats.late.toString()}
            color="yellow"
            icon={Clock}
          />
        </div>

        {/* Attendance Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              {selectedClassData?.name} - Attendance for {new Date(selectedDate).toLocaleDateString()}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Roll No</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {classStudents.map((student) => (
                  <tr key={student.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-medium text-sm">
                          {student.firstName[0]}{student.lastName[0]}
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900">
                            {student.firstName} {student.lastName}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {student.id.slice(-4)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        value={attendanceData[student.id] || 'present'}
                        onChange={(e) => handleAttendanceChange(student.id, e.target.value as 'present' | 'absent' | 'late')}
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          attendanceData[student.id] === 'present' ? 'bg-green-100 text-green-700' :
                          attendanceData[student.id] === 'absent' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        <option value="present">Present</option>
                        <option value="late">Late</option>
                        <option value="absent">Absent</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {attendanceData[student.id] === 'present' ? '8:30 AM' :
                       attendanceData[student.id] === 'late' ? '8:45 AM' : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900">
                        View History
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function StatCard({ title, value, color, icon: Icon }: {
  title: string
  value: string
  color: string
  icon: React.ComponentType<{ className?: string }>
}) {
  const colorClasses = {
    green: 'bg-green-50 text-green-700',
    red: 'bg-red-50 text-red-700',
    yellow: 'bg-yellow-50 text-yellow-700'
  }

  return (
    <div className={`rounded-xl p-6 ${colorClasses[color as keyof typeof colorClasses]}`}>
      <div className="flex items-center">
        <Icon className="h-8 w-8" />
        <div className="ml-3">
          <p className="text-sm font-medium">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </div>
    </div>
  )
}