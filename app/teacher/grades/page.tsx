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
  Search,
  Filter,
  Download,
  TrendingUp,
  Award,
  AlertTriangle
} from "lucide-react"
import { mockClasses, mockExamResults } from "@/lib/mock-data"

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

export default function TeacherGradesPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [selectedClass, setSelectedClass] = useState(mockClasses[0]?.id || "")
  const [selectedSubject, setSelectedSubject] = useState("all")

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
  const classResults = mockExamResults.slice(0, 20)

  const gradeStats = {
    average: 85,
    highest: 98,
    lowest: 65,
    passRate: 92
  }

  return (
    <DashboardLayout navigation={navigation} userRole="Teacher" title="Teacher Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Gradebook</h1>
            <p className="text-gray-500 mt-1">View and manage student grades</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Download className="h-4 w-4 mr-2" />
              Export Grades
            </button>
          </div>
        </div>

        {/* Class Selection */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Class</label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {mockClasses.slice(0, 3).map((classItem) => (
                  <option key={classItem.id} value={classItem.id}>
                    {classItem.name} - {classItem.grade} Grade
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Subjects</option>
                <option value="Mathematics">Mathematics</option>
                <option value="English">English</option>
                <option value="Science">Science</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grade Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard
            title="Class Average"
            value={`${gradeStats.average}%`}
            change="+2% from last term"
            trend="up"
            icon={TrendingUp}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="Highest Score"
            value={`${gradeStats.highest}%`}
            change="John Smith"
            trend="up"
            icon={Award}
            iconColor="bg-green-500"
          />
          <StatCard
            title="Lowest Score"
            value={`${gradeStats.lowest}%`}
            change="Needs attention"
            trend="down"
            icon={AlertTriangle}
            iconColor="bg-red-500"
          />
          <StatCard
            title="Pass Rate"
            value={`${gradeStats.passRate}%`}
            change="Above target"
            trend="up"
            icon={BarChart3}
            iconColor="bg-purple-500"
          />
        </div>

        {/* Grades Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              {selectedClassData?.name} - Grade Report
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Roll No</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mathematics</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">English</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Science</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Average</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {classResults.map((result) => (
                  <tr key={result.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-medium text-sm">
                          {result.studentName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900">{result.studentName}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {result.studentName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {result.marksObtained}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {Math.floor(result.marksObtained * 0.9)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {Math.floor(result.marksObtained * 0.95)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {result.marksObtained}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        result.marksObtained >= 90 ? 'bg-green-100 text-green-700' :
                        result.marksObtained >= 80 ? 'bg-blue-100 text-blue-700' :
                        result.marksObtained >= 70 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {result.marksObtained >= 90 ? 'A' :
                         result.marksObtained >= 80 ? 'B' :
                         result.marksObtained >= 70 ? 'C' : 'F'}
                      </span>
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

function StatCard({ title, value, change, trend, icon: Icon, iconColor }: {
  title: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
  icon: React.ComponentType<{ className?: string }>
  iconColor: string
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