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
  Users,
  MapPin,
  Calendar as CalendarIcon
} from "lucide-react"
import { mockClasses, mockTimetable } from "@/lib/mock-data"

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

export default function StudentClassesPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [selectedClass, setSelectedClass] = useState<string | null>(null)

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

  // Mock student classes - assuming student is enrolled in first 5 classes
  const studentClasses = mockClasses.slice(0, 5)

  const getClassSchedule = (classId: string) => {
    return mockTimetable.filter(slot => slot.classId === classId)
  }

  return (
    <DashboardLayout navigation={navigation} userRole="Student" title="Student Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Classes</h1>
          <p className="text-gray-500 mt-1">View your enrolled classes and schedules</p>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {studentClasses.map((classItem) => (
            <div
              key={classItem.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedClass(selectedClass === classItem.id ? null : classItem.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{classItem.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{classItem.subjects.join(', ')}</p>
                  <div className="flex items-center text-sm text-gray-500 mt-2">
                    <Users className="h-4 w-4 mr-1" />
                    {classItem.studentCount} students
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">{classItem.teacherName}</div>
                  <div className="text-xs text-gray-500">Teacher</div>
                </div>
              </div>

              {/* Class Details (expandable) */}
              {selectedClass === classItem.id && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2" />
                      Room {classItem.roomNumber}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <CalendarIcon className="h-4 w-4 mr-2" />
                      2024-2025 Academic Year
                    </div>

                    {/* Class Schedule */}
                    <div className="mt-3">
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Schedule</h4>
                      <div className="space-y-1">
                        {getClassSchedule(classItem.id).slice(0, 3).map((slot, index) => (
                          <div key={index} className="text-xs text-gray-600 bg-gray-50 px-2 py-1 rounded">
                            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][slot.dayOfWeek - 1]} • {slot.startTime} - {slot.endTime}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Class Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Classes</p>
                <p className="text-2xl font-bold text-gray-900">{studentClasses.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Classes</p>
                <p className="text-2xl font-bold text-gray-900">{studentClasses.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Weekly Hours</p>
                <p className="text-2xl font-bold text-gray-900">25</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}