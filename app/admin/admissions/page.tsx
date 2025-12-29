"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  UserPlus,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  Users,
  Calendar,
  BarChart3,
  PieChart,
  Settings,
  Eye,
  Edit,
  Download,
  Mail,
  Phone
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

export default function AdminAdmissions() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterGrade, setFilterGrade] = useState("all")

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

  const mockApplications = [
    {
      id: "APP-001",
      studentName: "Emma Thompson",
      parentName: "Sarah Thompson",
      grade: 9,
      status: "pending",
      submittedDate: "2024-01-15",
      documents: ["Birth Certificate", "Transcript", "Medical Records"],
      interviewDate: "2024-01-20"
    },
    {
      id: "APP-002",
      studentName: "Michael Chen",
      parentName: "David Chen",
      grade: 10,
      status: "approved",
      submittedDate: "2024-01-10",
      documents: ["Birth Certificate", "Transcript", "Medical Records", "Recommendation Letter"],
      interviewDate: "2024-01-18"
    },
    {
      id: "APP-003",
      studentName: "Sophia Rodriguez",
      parentName: "Maria Rodriguez",
      grade: 9,
      status: "rejected",
      submittedDate: "2024-01-08",
      documents: ["Birth Certificate", "Transcript"],
      interviewDate: null
    },
    {
      id: "APP-004",
      studentName: "James Wilson",
      parentName: "Robert Wilson",
      grade: 11,
      status: "interview_scheduled",
      submittedDate: "2024-01-12",
      documents: ["Birth Certificate", "Transcript", "Medical Records", "Recommendation Letter"],
      interviewDate: "2024-01-25"
    }
  ]

  const totalApplications = mockApplications.length
  const pendingApplications = mockApplications.filter(app => app.status === 'pending').length
  const approvedApplications = mockApplications.filter(app => app.status === 'approved').length
  const thisMonthApplications = mockApplications.filter(app => {
    const submittedDate = new Date(app.submittedDate)
    const now = new Date()
    return submittedDate.getMonth() === now.getMonth() && submittedDate.getFullYear() === now.getFullYear()
  }).length

  const filteredApplications = mockApplications.filter(app => {
    const matchesSearch = app.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.parentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || app.status === filterStatus
    const matchesGrade = filterGrade === 'all' || app.grade.toString() === filterGrade

    return matchesSearch && matchesStatus && matchesGrade
  })

  return (
    <DashboardLayout navigation={navigation} userRole="Admin" title="Admin Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admissions Management</h1>
            <p className="text-gray-500 mt-1">Process student applications and manage enrollment</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Download className="h-4 w-4 mr-2" />
              Export Applications
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <UserPlus className="h-4 w-4 mr-2" />
              New Application
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Applications"
            value={totalApplications.toString()}
            change="This academic year"
            trend="neutral"
            icon={FileText}
            iconColor="bg-blue-500"
          />
          <MetricCard
            title="Pending Review"
            value={pendingApplications.toString()}
            change="Require attention"
            trend="neutral"
            icon={Clock}
            iconColor="bg-yellow-500"
          />
          <MetricCard
            title="Approved"
            value={approvedApplications.toString()}
            change="Ready for enrollment"
            trend="up"
            icon={CheckCircle}
            iconColor="bg-green-500"
          />
          <MetricCard
            title="This Month"
            value={thisMonthApplications.toString()}
            change="New applications"
            trend="up"
            icon={UserPlus}
            iconColor="bg-purple-500"
          />
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search applications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:w-64"
                />
              </div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="interview_scheduled">Interview Scheduled</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
              <select
                value={filterGrade}
                onChange={(e) => setFilterGrade(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Grades</option>
                <option value="9">Grade 9</option>
                <option value="10">Grade 10</option>
                <option value="11">Grade 11</option>
                <option value="12">Grade 12</option>
              </select>
            </div>
            <div className="text-sm text-gray-500">
              Showing {filteredApplications.length} of {totalApplications} applications
            </div>
          </div>
        </div>

        {/* Applications List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Application</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Submitted</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Interview</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredApplications.map((application) => (
                  <tr key={application.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{application.id}</div>
                      <div className="text-sm text-gray-500">{application.documents.length} documents</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{application.studentName}</div>
                      <div className="text-sm text-gray-500">{application.parentName}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">Grade {application.grade}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={application.status} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(application.submittedDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {application.interviewDate ? new Date(application.interviewDate).toLocaleDateString() : 'Not scheduled'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-900">
                          <CheckCircle className="h-4 w-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-900">
                          <XCircle className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Application Statistics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Status Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Application Status</h2>
            <div className="space-y-3">
              <StatusBar status="Pending" count={pendingApplications} percentage={25} color="bg-yellow-500" />
              <StatusBar status="Interview Scheduled" count={1} percentage={25} color="bg-blue-500" />
              <StatusBar status="Approved" count={approvedApplications} percentage={25} color="bg-green-500" />
              <StatusBar status="Rejected" count={1} percentage={25} color="bg-red-500" />
            </div>
          </div>

          {/* Grade Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Applications by Grade</h2>
            <div className="space-y-3">
              <GradeBar grade="Grade 9" count={2} percentage={50} color="bg-blue-500" />
              <GradeBar grade="Grade 10" count={1} percentage={25} color="bg-green-500" />
              <GradeBar grade="Grade 11" count={1} percentage={25} color="bg-purple-500" />
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <ActivityItem
              action="Application approved"
              details="Emma Thompson's application for Grade 9 has been approved"
              time="2 hours ago"
              type="approved"
            />
            <ActivityItem
              action="Interview scheduled"
              details="James Wilson's interview scheduled for January 25th"
              time="4 hours ago"
              type="interview"
            />
            <ActivityItem
              action="New application received"
              details="Sophia Rodriguez submitted application for Grade 9"
              time="1 day ago"
              type="new"
            />
            <ActivityItem
              action="Documents reviewed"
              details="Michael Chen's documents have been verified"
              time="2 days ago"
              type="review"
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <QuickActionCard
            title="Schedule Interviews"
            description="Set up admission interviews"
            icon={Calendar}
            color="blue"
          />
          <QuickActionCard
            title="Send Notifications"
            description="Notify applicants of decisions"
            icon={Mail}
            color="green"
          />
          <QuickActionCard
            title="Generate Reports"
            description="Create admission statistics"
            icon={FileText}
            color="purple"
          />
        </div>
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

function StatusBadge({ status }: { status: string }) {
  const statusConfig = {
    pending: { color: 'bg-yellow-100 text-yellow-700', label: 'Pending' },
    interview_scheduled: { color: 'bg-blue-100 text-blue-700', label: 'Interview Scheduled' },
    approved: { color: 'bg-green-100 text-green-700', label: 'Approved' },
    rejected: { color: 'bg-red-100 text-red-700', label: 'Rejected' }
  }

  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
      {config.label}
    </span>
  )
}

function StatusBar({ status, count, percentage, color }: {
  status: string;
  count: number;
  percentage: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{status}</span>
        <span className="font-medium text-gray-900">{count} applications ({percentage}%)</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`${color} h-2 rounded-full`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  )
}

function GradeBar({ grade, count, percentage, color }: {
  grade: string;
  count: number;
  percentage: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{grade}</span>
        <span className="font-medium text-gray-900">{count} applications ({percentage}%)</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`${color} h-2 rounded-full`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  )
}

function ActivityItem({ action, details, time, type }: {
  action: string;
  details: string;
  time: string;
  type: string;
}) {
  const getIcon = () => {
    switch (type) {
      case 'approved': return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'interview': return <Calendar className="h-4 w-4 text-blue-500" />
      case 'new': return <UserPlus className="h-4 w-4 text-purple-500" />
      case 'review': return <Eye className="h-4 w-4 text-yellow-500" />
      default: return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="flex items-start space-x-3">
      <div className="flex-shrink-0 mt-1">
        {getIcon()}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900">{action}</p>
        <p className="text-sm text-gray-500">{details}</p>
        <p className="text-xs text-gray-400 mt-1">{time}</p>
      </div>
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