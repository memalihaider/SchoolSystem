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
  Share
} from "lucide-react"

const navigation = [
  { name: 'Dashboard', href: '/principal', icon: BarChart3 },
  { name: 'Academics', href: '/principal/academics', icon: Users },
  { name: 'Staff', href: '/principal/staff', icon: Users },
  { name: 'Students', href: '/principal/students', icon: Users },
  { name: 'Reports', href: '/principal/reports', icon: PieChart },
  { name: 'Settings', href: '/principal/settings', icon: Settings },
]

const reportCategories = [
  {
    id: 'academic',
    name: 'Academic Reports',
    icon: BookOpen,
    color: 'bg-blue-500',
    reports: [
      { id: 'student-performance', name: 'Student Performance Report', description: 'Individual student academic performance', lastGenerated: '2024-01-15' },
      { id: 'class-performance', name: 'Class Performance Report', description: 'Overall class academic metrics', lastGenerated: '2024-01-14' },
      { id: 'subject-analysis', name: 'Subject Analysis Report', description: 'Performance by subject area', lastGenerated: '2024-01-13' },
      { id: 'grade-distribution', name: 'Grade Distribution Report', description: 'Grade distribution across all classes', lastGenerated: '2024-01-12' },
      { id: 'attendance-summary', name: 'Attendance Summary Report', description: 'Student attendance patterns', lastGenerated: '2024-01-11' }
    ]
  },
  {
    id: 'administrative',
    name: 'Administrative Reports',
    icon: Users,
    color: 'bg-green-500',
    reports: [
      { id: 'staff-performance', name: 'Staff Performance Report', description: 'Teaching staff evaluation metrics', lastGenerated: '2024-01-10' },
      { id: 'enrollment-summary', name: 'Enrollment Summary Report', description: 'Student enrollment statistics', lastGenerated: '2024-01-09' },
      { id: 'disciplinary-actions', name: 'Disciplinary Actions Report', description: 'Student discipline records', lastGenerated: '2024-01-08' },
      { id: 'facility-usage', name: 'Facility Usage Report', description: 'School facility utilization', lastGenerated: '2024-01-07' }
    ]
  },
  {
    id: 'financial',
    name: 'Financial Reports',
    icon: DollarSign,
    color: 'bg-purple-500',
    reports: [
      { id: 'fee-collection', name: 'Fee Collection Report', description: 'School fee payment status', lastGenerated: '2024-01-06' },
      { id: 'budget-analysis', name: 'Budget Analysis Report', description: 'School budget utilization', lastGenerated: '2024-01-05' },
      { id: 'salary-report', name: 'Staff Salary Report', description: 'Staff compensation details', lastGenerated: '2024-01-04' }
    ]
  },
  {
    id: 'operational',
    name: 'Operational Reports',
    icon: TrendingUp,
    color: 'bg-yellow-500',
    reports: [
      { id: 'annual-report', name: 'Annual School Report', description: 'Comprehensive yearly overview', lastGenerated: '2023-12-31' },
      { id: 'monthly-summary', name: 'Monthly Summary Report', description: 'Monthly operational metrics', lastGenerated: '2024-01-01' },
      { id: 'incident-report', name: 'Incident Report', description: 'School incidents and resolutions', lastGenerated: '2024-01-03' }
    ]
  }
]

export default function PrincipalReports() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.push("/login")
      return
    }
    if (session.user?.role !== 'PRINCIPAL') {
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
    return matchesCategory && matchesSearch
  })

  return (
    <DashboardLayout navigation={navigation} userRole="Principal" title="Principal Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-gray-500 mt-1">Generate and manage school reports</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Report
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <FileText className="h-4 w-4 mr-2" />
              Generate Custom Report
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Reports Generated"
            value="247"
            change="+12 this month"
            trend="up"
            icon={FileText}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="Active Reports"
            value="18"
            change="Scheduled reports"
            trend="neutral"
            icon={Calendar}
            iconColor="bg-green-500"
          />
          <StatCard
            title="Data Points"
            value="15.2K"
            change="+8% growth"
            trend="up"
            icon={BarChart3}
            iconColor="bg-purple-500"
          />
          <StatCard
            title="Report Views"
            value="1,429"
            change="This month"
            trend="neutral"
            icon={Eye}
            iconColor="bg-yellow-500"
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
                <option value="academic">Academic Reports</option>
                <option value="administrative">Administrative Reports</option>
                <option value="financial">Financial Reports</option>
                <option value="operational">Operational Reports</option>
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
                <p className="text-sm text-gray-500 mb-4">{category.reports.length} reports available</p>
                <div className="text-xs text-gray-400">
                  Last updated: {category.reports[0]?.lastGenerated}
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
                      <Share className="h-4 w-4 mr-1" />
                      Share
                    </button>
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
              name="Monthly Academic Summary"
              frequency="Monthly"
              nextRun="2024-02-01"
              recipients="Board Members"
              status="active"
            />
            <ScheduledReport
              name="Weekly Attendance Report"
              frequency="Weekly"
              nextRun="2024-01-22"
              recipients="Principal, Vice Principal"
              status="active"
            />
            <ScheduledReport
              name="Quarterly Financial Report"
              frequency="Quarterly"
              nextRun="2024-04-01"
              recipients="Finance Committee"
              status="active"
            />
            <ScheduledReport
              name="Annual Student Performance"
              frequency="Annually"
              nextRun="2024-06-30"
              recipients="All Staff"
              status="paused"
            />
          </div>
        </div>

        {/* Report Templates */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Custom Report Templates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <TemplateCard
              title="Student Progress Template"
              description="Track individual student academic progress"
              icon={TrendingUp}
              color="blue"
            />
            <TemplateCard
              title="Class Performance Template"
              description="Analyze class-wide academic metrics"
              icon={BarChart3}
              color="green"
            />
            <TemplateCard
              title="Staff Evaluation Template"
              description="Comprehensive staff performance review"
              icon={Users}
              color="purple"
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
          {status === 'active' ? 'Active' : 'Paused'}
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