"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  BarChart3,
  Users,
  UserPlus,
  Calendar,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Settings,
  Briefcase,
  Award,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Mail,
  Phone,
  MapPin,
  Filter,
  Search,
  MoreVertical,
  Eye,
  Edit,
  Plus,
  GraduationCap,
  UserCheck,
  ClipboardList
} from "lucide-react"

const navigation = [
  { name: 'Dashboard', href: '/hr', icon: BarChart3 },
  { name: 'Employees', href: '/hr/employees', icon: Users },
  { name: 'Recruitment', href: '/hr/recruitment', icon: UserPlus },
  { name: 'Attendance', href: '/hr/attendance', icon: Calendar },
  { name: 'Leave Management', href: '/hr/leave', icon: Clock },
  { name: 'Payroll', href: '/hr/payroll', icon: DollarSign },
  { name: 'Performance', href: '/hr/performance', icon: Award },
  { name: 'Settings', href: '/hr/settings', icon: Settings },
]

// Mock job applications data
const mockApplications = [
  {
    id: 'APP001',
    position: 'Mathematics Teacher',
    applicantName: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '+1 (555) 123-4567',
    experience: '5 years',
    status: 'UNDER_REVIEW',
    appliedDate: '2024-12-20',
    resume: 'sarah_johnson_resume.pdf'
  },
  {
    id: 'APP002',
    position: 'Science Teacher',
    applicantName: 'Michael Chen',
    email: 'michael.chen@email.com',
    phone: '+1 (555) 234-5678',
    experience: '3 years',
    status: 'INTERVIEW_SCHEDULED',
    appliedDate: '2024-12-18',
    resume: 'michael_chen_resume.pdf'
  },
  {
    id: 'APP003',
    position: 'Administrative Assistant',
    applicantName: 'Emily Davis',
    email: 'emily.davis@email.com',
    phone: '+1 (555) 345-6789',
    experience: '2 years',
    status: 'SHORTLISTED',
    appliedDate: '2024-12-15',
    resume: 'emily_davis_resume.pdf'
  },
  {
    id: 'APP004',
    position: 'IT Support Specialist',
    applicantName: 'Robert Wilson',
    email: 'robert.wilson@email.com',
    phone: '+1 (555) 456-7890',
    experience: '4 years',
    status: 'REJECTED',
    appliedDate: '2024-12-10',
    resume: 'robert_wilson_resume.pdf'
  }
]

export default function HRRecruitmentPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterPosition, setFilterPosition] = useState("all")

  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.push("/login")
      return
    }
    if (session.user?.role !== 'HR') {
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

  const applications = mockApplications

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || app.status === filterStatus
    const matchesPosition = filterPosition === 'all' || app.position === filterPosition

    return matchesSearch && matchesStatus && matchesPosition
  })

  const totalApplications = applications.length
  const underReview = applications.filter(a => a.status === 'UNDER_REVIEW').length
  const interviewed = applications.filter(a => a.status === 'INTERVIEW_SCHEDULED').length
  const shortlisted = applications.filter(a => a.status === 'SHORTLISTED').length

  return (
    <DashboardLayout navigation={navigation} userRole="HR" title="HR Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Recruitment</h1>
            <p className="text-gray-500 mt-1">Manage job applications and hiring process</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <FileText className="h-4 w-4 mr-2" />
              Post Job
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4 mr-2" />
              Add Application
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Applications"
            value={totalApplications.toString()}
            change="+5 this week"
            trend="up"
            icon={ClipboardList}
            iconColor="bg-blue-500"
          />
          <MetricCard
            title="Under Review"
            value={underReview.toString()}
            change="Pending review"
            trend="neutral"
            icon={Clock}
            iconColor="bg-yellow-500"
          />
          <MetricCard
            title="Interviews Scheduled"
            value={interviewed.toString()}
            change="This week"
            trend="up"
            icon={Calendar}
            iconColor="bg-green-500"
          />
          <MetricCard
            title="Shortlisted"
            value={shortlisted.toString()}
            change="Final candidates"
            trend="neutral"
            icon={UserCheck}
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
                <option value="UNDER_REVIEW">Under Review</option>
                <option value="SHORTLISTED">Shortlisted</option>
                <option value="INTERVIEW_SCHEDULED">Interview Scheduled</option>
                <option value="REJECTED">Rejected</option>
              </select>
              <select
                value={filterPosition}
                onChange={(e) => setFilterPosition(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Positions</option>
                <option value="Mathematics Teacher">Mathematics Teacher</option>
                <option value="Science Teacher">Science Teacher</option>
                <option value="Administrative Assistant">Administrative Assistant</option>
                <option value="IT Support Specialist">IT Support Specialist</option>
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
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applicant</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Position</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Experience</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applied Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredApplications.map((application) => (
                  <tr key={application.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                            <span className="text-sm font-medium text-gray-700">
                              {application.applicantName.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {application.applicantName}
                          </div>
                          <div className="text-sm text-gray-500">
                            {application.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{application.position}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{application.experience}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{new Date(application.appliedDate).toLocaleDateString()}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        application.status === 'SHORTLISTED'
                          ? 'bg-green-100 text-green-700'
                          : application.status === 'UNDER_REVIEW'
                          ? 'bg-yellow-100 text-yellow-700'
                          : application.status === 'INTERVIEW_SCHEDULED'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {application.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
                          <FileText className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Open Positions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Open Positions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Mathematics Teacher</h3>
              <p className="text-sm text-gray-600 mb-3">Full-time position • Academic Department</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">12 applications</span>
                <button className="text-sm text-blue-600 hover:text-blue-900">View Details →</button>
              </div>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Administrative Assistant</h3>
              <p className="text-sm text-gray-600 mb-3">Full-time position • Administration Department</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">8 applications</span>
                <button className="text-sm text-blue-600 hover:text-blue-900">View Details →</button>
              </div>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">IT Support Specialist</h3>
              <p className="text-sm text-gray-600 mb-3">Full-time position • Technical Department</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">6 applications</span>
                <button className="text-sm text-blue-600 hover:text-blue-900">View Details →</button>
              </div>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Science Teacher</h3>
              <p className="text-sm text-gray-600 mb-3">Full-time position • Academic Department</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">15 applications</span>
                <button className="text-sm text-blue-600 hover:text-blue-900">View Details →</button>
              </div>
            </div>
          </div>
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