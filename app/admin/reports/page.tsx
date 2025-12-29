"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  FileText,
  Download,
  Calendar,
  TrendingUp,
  Users,
  BookOpen,
  DollarSign,
  BarChart3,
  PieChart,
  Settings,
  Filter,
  Eye,
  Printer,
  Share,
  UserPlus,
  Clock,
  CheckCircle,
  AlertTriangle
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

const reportCategories = [
  {
    id: 'admissions',
    name: 'Admissions Reports',
    icon: UserPlus,
    color: 'bg-blue-500',
    reports: [
      { id: 'admission-summary', name: 'Admission Summary Report', description: 'Overview of admission applications and approvals', lastGenerated: '2024-01-15', status: 'completed' },
      { id: 'enrollment-trends', name: 'Enrollment Trends Report', description: 'Student enrollment patterns and trends', lastGenerated: '2024-01-14', status: 'completed' },
      { id: 'admission-funnel', name: 'Admission Funnel Report', description: 'Conversion rates from application to enrollment', lastGenerated: '2024-01-13', status: 'processing' },
      { id: 'waitlist-analysis', name: 'Waitlist Analysis Report', description: 'Analysis of waitlisted applicants', lastGenerated: '2024-01-12', status: 'completed' }
    ]
  },
  {
    id: 'academic',
    name: 'Academic Reports',
    icon: BookOpen,
    color: 'bg-green-500',
    reports: [
      { id: 'student-performance', name: 'Student Performance Report', description: 'Academic performance metrics by student', lastGenerated: '2024-01-11', status: 'completed' },
      { id: 'class-performance', name: 'Class Performance Report', description: 'Performance analysis by class and subject', lastGenerated: '2024-01-10', status: 'completed' },
      { id: 'attendance-summary', name: 'Attendance Summary Report', description: 'Student and teacher attendance patterns', lastGenerated: '2024-01-09', status: 'completed' },
      { id: 'grade-distribution', name: 'Grade Distribution Report', description: 'Grade distribution across all grades', lastGenerated: '2024-01-08', status: 'scheduled' }
    ]
  },
  {
    id: 'financial',
    name: 'Financial Reports',
    icon: DollarSign,
    color: 'bg-purple-500',
    reports: [
      { id: 'fee-collection', name: 'Fee Collection Report', description: 'Detailed fee payment and collection analysis', lastGenerated: '2024-01-07', status: 'completed' },
      { id: 'revenue-analysis', name: 'Revenue Analysis Report', description: 'Monthly and yearly revenue breakdown', lastGenerated: '2024-01-06', status: 'completed' },
      { id: 'outstanding-payments', name: 'Outstanding Payments Report', description: 'List of pending and overdue payments', lastGenerated: '2024-01-05', status: 'completed' },
      { id: 'budget-vs-actual', name: 'Budget vs Actual Report', description: 'Comparison of budgeted vs actual expenses', lastGenerated: '2024-01-04', status: 'processing' }
    ]
  },
  {
    id: 'operational',
    name: 'Operational Reports',
    icon: TrendingUp,
    color: 'bg-yellow-500',
    reports: [
      { id: 'facility-usage', name: 'Facility Usage Report', description: 'Classroom and facility utilization rates', lastGenerated: '2024-01-03', status: 'completed' },
      { id: 'staff-utilization', name: 'Staff Utilization Report', description: 'Teacher workload and utilization analysis', lastGenerated: '2024-01-02', status: 'completed' },
      { id: 'incident-report', name: 'Incident Report', description: 'Safety incidents and disciplinary actions', lastGenerated: '2024-01-01', status: 'completed' },
      { id: 'maintenance-log', name: 'Maintenance Log Report', description: 'Facility maintenance and repairs', lastGenerated: '2023-12-31', status: 'scheduled' }
    ]
  }
]

export default function AdminReports() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState('all')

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

  const filteredReports = reportCategories.flatMap(category =>
    category.reports.map(report => ({ ...report, category: category.name, categoryId: category.id }))
  ).filter(report => {
    const matchesCategory = selectedCategory === 'all' || report.categoryId === selectedCategory
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus

    return matchesCategory && matchesSearch && matchesStatus
  })

  return (
    <DashboardLayout navigation={navigation} userRole="Admin" title="Admin Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Administrative Reports</h1>
            <p className="text-gray-500 mt-1">Generate and manage operational reports</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Report
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <FileText className="h-4 w-4 mr-2" />
              Custom Report
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Reports Generated"
            value="156"
            change="+23 this month"
            trend="up"
            icon={FileText}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="Active Reports"
            value="12"
            change="Processing now"
            trend="neutral"
            icon={Clock}
            iconColor="bg-yellow-500"
          />
          <StatCard
            title="Scheduled Reports"
            value="8"
            change="Auto-generated"
            trend="neutral"
            icon={Calendar}
            iconColor="bg-green-500"
          />
          <StatCard
            title="Data Points"
            value="45.2K"
            change="+15% growth"
            trend="up"
            icon={BarChart3}
            iconColor="bg-purple-500"
          />
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search reports..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:w-64"
                />
              </div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="admissions">Admissions Reports</option>
                <option value="academic">Academic Reports</option>
                <option value="financial">Financial Reports</option>
                <option value="operational">Operational Reports</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="processing">Processing</option>
                <option value="scheduled">Scheduled</option>
                <option value="failed">Failed</option>
              </select>
            </div>
            <div className="text-sm text-gray-500">
              Showing {filteredReports.length} reports
            </div>
          </div>
        </div>

        {/* Report Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reportCategories.map((category) => {
            const Icon = category.icon
            const completedReports = category.reports.filter(r => r.status === 'completed').length
            const totalReports = category.reports.length

            return (
              <div
                key={category.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedCategory(category.id)}
              >
                <div className={`${category.color} p-3 rounded-lg w-fit mb-4`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-500 mb-4">{totalReports} reports available</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Completed: {completedReports}/{totalReports}</span>
                  <div className="w-16 bg-gray-200 rounded-full h-1">
                    <div
                      className={`${category.color} h-1 rounded-full`}
                      style={{ width: `${(completedReports / totalReports) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Reports List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Available Reports</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {filteredReports.map((report) => (
              <div key={report.id} className="p-6 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-5 w-5 text-gray-400" />
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">{report.name}</h3>
                        <p className="text-sm text-gray-500">{report.description}</p>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className="text-xs text-gray-400">Category: {report.category}</span>
                          <span className="text-xs text-gray-400">
                            Last generated: {report.lastGenerated}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <StatusBadge status={report.status} />
                    <div className="flex items-center space-x-2">
                      <button className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                        <Eye className="h-4 w-4 mr-1" />
                        Preview
                      </button>
                      <button className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </button>
                      <button className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                        <Printer className="h-4 w-4 mr-1" />
                        Print
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scheduled Reports */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Scheduled Reports</h2>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule New Report
            </button>
          </div>
          <div className="space-y-3">
            <ScheduledReport
              name="Monthly Admission Summary"
              frequency="Monthly"
              nextRun="2024-02-01"
              recipients="Admin Team"
              status="active"
            />
            <ScheduledReport
              name="Weekly Fee Collection Report"
              frequency="Weekly"
              nextRun="2024-01-22"
              recipients="Finance Department"
              status="active"
            />
            <ScheduledReport
              name="Quarterly Academic Performance"
              frequency="Quarterly"
              nextRun="2024-04-01"
              recipients="Principal, Department Heads"
              status="active"
            />
            <ScheduledReport
              name="Annual Operational Review"
              frequency="Annually"
              nextRun="2024-12-31"
              recipients="Board of Directors"
              status="scheduled"
            />
          </div>
        </div>

        {/* Report Templates */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Custom Report Templates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <TemplateCard
              title="Student Enrollment Template"
              description="Track enrollment trends and demographics"
              icon={Users}
              color="blue"
            />
            <TemplateCard
              title="Financial Summary Template"
              description="Revenue, expenses, and budget analysis"
              icon={DollarSign}
              color="green"
            />
            <TemplateCard
              title="Academic Performance Template"
              description="Grades, attendance, and achievement metrics"
              icon={BookOpen}
              color="purple"
            />
          </div>
        </div>

        {/* Recent Report Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Report Activity</h2>
          <div className="space-y-4">
            <ActivityItem
              action="Report generated"
              details="Monthly Admission Summary Report completed successfully"
              time="2 hours ago"
              type="completed"
            />
            <ActivityItem
              action="Report scheduled"
              details="Quarterly Academic Performance Report scheduled for April 1st"
              time="4 hours ago"
              type="scheduled"
            />
            <ActivityItem
              action="Report downloaded"
              details="Fee Collection Report downloaded by Finance Department"
              time="1 day ago"
              type="downloaded"
            />
            <ActivityItem
              action="Report failed"
              details="Facility Usage Report failed - data source unavailable"
              time="2 days ago"
              type="failed"
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function StatCard({ title, value, change, trend, icon: Icon, iconColor }: {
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
    completed: { color: 'bg-green-100 text-green-700', icon: CheckCircle, label: 'Completed' },
    processing: { color: 'bg-blue-100 text-blue-700', icon: Clock, label: 'Processing' },
    scheduled: { color: 'bg-yellow-100 text-yellow-700', icon: Calendar, label: 'Scheduled' },
    failed: { color: 'bg-red-100 text-red-700', icon: AlertTriangle, label: 'Failed' }
  }

  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.completed
  const Icon = config.icon

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
      <Icon className="h-3 w-3 mr-1" />
      {config.label}
    </span>
  )
}

function ScheduledReport({ name, frequency, nextRun, recipients, status }: {
  name: string;
  frequency: string;
  nextRun: string;
  recipients: string;
  status: string;
}) {
  return (
    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <Calendar className="h-5 w-5 text-gray-400" />
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-900">{name}</h3>
          <p className="text-sm text-gray-500">
            {frequency} • Next run: {nextRun} • Recipients: {recipients}
          </p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
        }`}>
          {status === 'active' ? 'Active' : 'Inactive'}
        </span>
        <button className="text-gray-400 hover:text-gray-600">
          <Printer className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

function TemplateCard({ title, description, icon: Icon, color }: {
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
    <button className={`p-4 border rounded-lg text-left transition-colors ${colorClasses[color as keyof typeof colorClasses]}`}>
      <Icon className="h-6 w-6 mb-2" />
      <h3 className="font-medium text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </button>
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
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'scheduled': return <Calendar className="h-4 w-4 text-blue-500" />
      case 'downloaded': return <Download className="h-4 w-4 text-purple-500" />
      case 'failed': return <AlertTriangle className="h-4 w-4 text-red-500" />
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