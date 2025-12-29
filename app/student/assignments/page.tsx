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
  Upload,
  Eye,
  Download
} from "lucide-react"
import { mockAssignments } from "@/lib/mock-data"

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

export default function StudentAssignmentsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [filter, setFilter] = useState("all")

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

  // Mock student assignments - assuming student has assignments from their classes
  const studentAssignments = mockAssignments.slice(0, 8)

  const filteredAssignments = studentAssignments.filter(assignment => {
    if (filter === "all") return true
    if (filter === "pending") return assignment.status === "ACTIVE" && new Date(assignment.dueDate) >= new Date()
    if (filter === "submitted") return assignment.status === "GRADED"
    if (filter === "overdue") return assignment.status === "ACTIVE" && new Date(assignment.dueDate) < new Date()
    return true
  })

  const getStatusColor = (status: string, dueDate: string) => {
    if (status === "GRADED") return "bg-green-100 text-green-800"
    if (status === "ACTIVE" && new Date(dueDate) < new Date()) return "bg-red-100 text-red-800"
    if (status === "ACTIVE") return "bg-yellow-100 text-yellow-800"
    return "bg-gray-100 text-gray-800"
  }

  const getStatusText = (status: string, dueDate: string) => {
    if (status === "GRADED") return "Submitted"
    if (status === "ACTIVE" && new Date(dueDate) < new Date()) return "Overdue"
    if (status === "ACTIVE") return "Pending"
    return "Closed"
  }

  return (
    <DashboardLayout navigation={navigation} userRole="Student" title="Student Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Assignments</h1>
            <p className="text-gray-500 mt-1">View and submit your assignments</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Assignments</option>
              <option value="pending">Pending</option>
              <option value="submitted">Submitted</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
        </div>

        {/* Assignments List */}
        <div className="space-y-4">
          {filteredAssignments.map((assignment) => (
            <div key={assignment.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{assignment.title}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(assignment.status, assignment.dueDate.toISOString())}`}>
                      {getStatusText(assignment.status, assignment.dueDate.toISOString())}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">{assignment.description}</p>
                  <div className="flex items-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center">
                      <BookOpen className="h-4 w-4 mr-1" />
                      {assignment.subjectName}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      Due: {new Date(assignment.dueDate).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {assignment.totalMarks} points
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  {assignment.status === "GRADED" ? (
                    <button className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-900">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </button>
                  ) : (
                    <button className="flex items-center px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                      <Upload className="h-4 w-4 mr-1" />
                      Submit
                    </button>
                  )}
                  {assignment.status === "ACTIVE" && new Date(assignment.dueDate) >= new Date() && (
                    <button className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-900">
                      <Download className="h-4 w-4 mr-1" />
                      Download
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Assignment Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total</p>
                <p className="text-2xl font-bold text-gray-900">{studentAssignments.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">
                  {studentAssignments.filter(a => a.status === "ACTIVE" && new Date(a.dueDate) >= new Date()).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Submitted</p>
                <p className="text-2xl font-bold text-gray-900">
                  {studentAssignments.filter(a => a.status === "GRADED").length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertCircle className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Overdue</p>
                <p className="text-2xl font-bold text-gray-900">
                  {studentAssignments.filter(a => new Date(a.dueDate) < new Date() && a.status !== "GRADED").length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}