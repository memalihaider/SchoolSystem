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
  Plus,
  Search,
  Filter,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertCircle,
  Download
} from "lucide-react"
import { mockClasses, mockExaminations } from "@/lib/mock-data"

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

export default function TeacherExamsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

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

  // Mock exams for teacher
  const teacherExams = mockExaminations.slice(0, 6)

  const filteredExams = teacherExams.filter(exam => {
    const matchesSearch = exam.subjectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || exam.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'UPCOMING': return 'bg-blue-100 text-blue-700'
      case 'ONGOING': return 'bg-green-100 text-green-700'
      case 'COMPLETED': return 'bg-gray-100 text-gray-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <DashboardLayout navigation={navigation} userRole="Teacher" title="Teacher Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Examination Management</h1>
            <p className="text-gray-500 mt-1">Create and manage examinations</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Download className="h-4 w-4 mr-2" />
              Export Results
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4 mr-2" />
              Create Exam
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard
            title="Total Exams"
            value={teacherExams.length.toString()}
            change="+1 this month"
            trend="up"
            icon={BookOpen}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="Upcoming"
            value={teacherExams.filter(e => e.status === 'SCHEDULED').length.toString()}
            change="Next week"
            trend="neutral"
            icon={Clock}
            iconColor="bg-yellow-500"
          />
          <StatCard
            title="Ongoing"
            value={teacherExams.filter(e => e.status === 'ONGOING').length.toString()}
            change="Active now"
            trend="neutral"
            icon={CheckCircle}
            iconColor="bg-green-500"
          />
          <StatCard
            title="Completed"
            value={teacherExams.filter(e => e.status === 'COMPLETED').length.toString()}
            change="This term"
            trend="up"
            icon={CheckCircle}
            iconColor="bg-purple-500"
          />
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search exams..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="UPCOMING">Upcoming</option>
                <option value="ONGOING">Ongoing</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Exams Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExams.map((exam) => (
            <ExamCard key={exam.id} exam={exam} />
          ))}
        </div>

        {filteredExams.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No exams found</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

function ExamCard({ exam }: { exam: typeof mockExaminations[0] }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'UPCOMING': return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'ONGOING': return 'bg-green-100 text-green-700 border-green-200'
      case 'COMPLETED': return 'bg-gray-100 text-gray-700 border-gray-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  return (
    <div className={`bg-white rounded-xl shadow-sm border p-6 ${getStatusColor(exam.status)}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{exam.name}</h3>
          <p className="text-sm text-gray-600">{exam.subjectName}</p>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreVertical className="h-5 w-5" />
        </button>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Date:</span>
          <span className="font-medium">{exam.date.toLocaleDateString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Duration:</span>
          <span className="font-medium">120 mins</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Total Marks:</span>
          <span className="font-medium">{exam.totalMarks}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Students:</span>
          <span className="font-medium">30</span>
        </div>
      </div>

      <div className="flex space-x-2">
        <button className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
          <Eye className="h-4 w-4 mr-2" />
          View
        </button>
        <button className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <Edit className="h-4 w-4 mr-2" />
          Edit
        </button>
      </div>
    </div>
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