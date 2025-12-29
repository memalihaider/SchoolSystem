"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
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
  BookmarkCheck,
  MapPin
} from "lucide-react"
import { mockTimetable } from "@/lib/mock-data"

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

export default function StudentSchedulePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [selectedWeek, setSelectedWeek] = useState("current")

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

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
  const timeSlots = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM']

  // Mock student timetable - assuming student has classes on these days
  const studentTimetable = mockTimetable.slice(0, 20)

  const getClassForSlot = (day: string, time: string) => {
    const dayMap: { [key: string]: number } = {
      'Monday': 1, 'Tuesday': 2, 'Wednesday': 3, 'Thursday': 4, 'Friday': 5, 'Saturday': 6, 'Sunday': 7
    }
    const dayOfWeek = dayMap[day]
    return studentTimetable.find(slot =>
      slot.dayOfWeek === dayOfWeek &&
      slot.startTime === time
    )
  }

  return (
    <DashboardLayout navigation={navigation} userRole="Student" title="Student Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Weekly Schedule</h1>
            <p className="text-gray-500 mt-1">View your class timetable</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <select
              value={selectedWeek}
              onChange={(e) => setSelectedWeek(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="current">Current Week</option>
              <option value="next">Next Week</option>
              <option value="previous">Previous Week</option>
            </select>
          </div>
        </div>

        {/* Timetable */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                  {days.map(day => (
                    <th key={day} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {timeSlots.map(time => (
                  <tr key={time}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {time}
                    </td>
                    {days.map(day => {
                      const classSlot = getClassForSlot(day, time)
                      return (
                        <td key={`${day}-${time}`} className="px-6 py-4 whitespace-nowrap">
                          {classSlot ? (
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                              <div className="text-sm font-medium text-blue-900">
                                {classSlot.subjectName}
                              </div>
                              <div className="text-xs text-blue-700 mt-1">
                                {classSlot.className}
                              </div>
                              <div className="flex items-center text-xs text-blue-600 mt-2">
                                <MapPin className="h-3 w-3 mr-1" />
                                Room {classSlot.roomNumber}
                              </div>
                              <div className="text-xs text-blue-600 mt-1">
                                {classSlot.teacherName}
                              </div>
                            </div>
                          ) : (
                            <div className="text-gray-400 text-sm">-</div>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Schedule</h3>
          <div className="space-y-3">
            {studentTimetable.filter(slot => slot.dayOfWeek === 1).slice(0, 4).map((slot, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">{slot.subjectName}</p>
                    <p className="text-sm text-gray-600">{slot.className} • Room {slot.roomNumber}</p>
                    <p className="text-xs text-gray-500">{slot.teacherName}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{slot.startTime}</p>
                  <p className="text-sm text-gray-600">60 mins</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Classes Today</p>
                <p className="text-2xl font-bold text-gray-900">
                  {studentTimetable.filter(slot => slot.dayOfWeek === 1).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <Clock className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Hours</p>
                <p className="text-2xl font-bold text-gray-900">25</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Days Active</p>
                <p className="text-2xl font-bold text-gray-900">5</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}