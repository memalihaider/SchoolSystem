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
  MoreVertical
} from "lucide-react"
import { 
  mockTeachers,
  mockStaff,
  mockLeaveRequests,
  mockUsers
} from "@/lib/mock-data"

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

export default function HRDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()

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

  const allStaff = [...mockTeachers, ...mockStaff]
  const pendingLeaves = mockLeaveRequests.filter(l => l.status === 'PENDING')
  const totalSalary = mockTeachers.reduce((sum, t) => sum + t.salary, 0) + mockStaff.reduce((sum, s) => sum + s.salary, 0)

  return (
    <DashboardLayout navigation={navigation} userRole="HR Manager" title="HR Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">HR Dashboard</h1>
            <p className="text-gray-500 mt-1">Employee management and human resources</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <FileText className="h-4 w-4 mr-2" />
              Reports
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <UserPlus className="h-4 w-4 mr-2" />
              Add Employee
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Employees"
            value={(mockTeachers.length + mockStaff.length).toString()}
            change="+3 this month"
            trend="up"
            icon={Users}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="Present Today"
            value="82"
            change="96% attendance"
            trend="up"
            icon={CheckCircle}
            iconColor="bg-green-500"
          />
          <StatCard
            title="Pending Leaves"
            value={pendingLeaves.length.toString()}
            change="Review required"
            trend="down"
            icon={Clock}
            iconColor="bg-yellow-500"
          />
          <StatCard
            title="Monthly Payroll"
            value={`$${(totalSalary / 1000).toFixed(0)}K`}
            change="+5% from last month"
            trend="up"
            icon={DollarSign}
            iconColor="bg-purple-500"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Employee Overview */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Employee Overview</h2>
                <div className="flex space-x-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg">
                    <Filter className="h-4 w-4 text-gray-500" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg">
                    <Search className="h-4 w-4 text-gray-500" />
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <DepartmentStat department="Teaching Staff" count={mockTeachers.length} color="blue" />
                <DepartmentStat department="Administration" count={mockStaff.filter(s => s.department === 'Administration').length + 2} color="green" />
                <DepartmentStat department="Finance" count={mockStaff.filter(s => s.department === 'Finance').length + 1} color="purple" />
                <DepartmentStat department="Support Staff" count={8} color="yellow" />
              </div>
              
              {/* Employee Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Join Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {mockTeachers.slice(0, 5).map((teacher) => {
                      const user = mockUsers.find(u => u.id === teacher.userId)
                      return (
                        <tr key={teacher.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <div className="flex items-center">
                              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-medium text-sm">
                                {user?.firstName?.[0]}{user?.lastName?.[0]}
                              </div>
                              <div className="ml-3">
                                <p className="text-sm font-medium text-gray-900">{user?.firstName} {user?.lastName}</p>
                                <p className="text-xs text-gray-500">{teacher.employeeId}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600">{teacher.departmentName}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              teacher.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                            }`}>
                              {teacher.status}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-500">{teacher.joinDate.toLocaleDateString()}</td>
                          <td className="px-4 py-3">
                            <button className="text-gray-400 hover:text-gray-600">
                              <MoreVertical className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
              <div className="mt-4 pt-4 border-t">
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  View All Employees →
                </button>
              </div>
            </div>

            {/* Leave Requests */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Leave Requests</h2>
                <span className="bg-yellow-100 text-yellow-700 text-xs font-medium px-2 py-1 rounded-full">
                  {pendingLeaves.length} pending
                </span>
              </div>
              <div className="space-y-4">
                {mockLeaveRequests.map((leave) => (
                  <LeaveRequestCard key={leave.id} leave={leave} />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Attendance Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Today's Attendance</h2>
              <div className="space-y-4">
                <AttendanceStat label="Present" value={82} total={85} color="green" />
                <AttendanceStat label="On Leave" value={2} total={85} color="yellow" />
                <AttendanceStat label="Absent" value={1} total={85} color="red" />
              </div>
              <div className="mt-4 pt-4 border-t">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Overall Attendance</span>
                  <span className="font-medium text-gray-900">96.5%</span>
                </div>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Events</h2>
              <div className="space-y-3">
                <EventItem
                  title="Staff Meeting"
                  date="Jan 2, 2025"
                  time="3:00 PM"
                  type="meeting"
                />
                <EventItem
                  title="Performance Reviews"
                  date="Jan 10-15, 2025"
                  time="All day"
                  type="review"
                />
                <EventItem
                  title="Payroll Processing"
                  date="Jan 25, 2025"
                  time="End of day"
                  type="payroll"
                />
                <EventItem
                  title="New Hire Orientation"
                  date="Jan 5, 2025"
                  time="9:00 AM"
                  type="onboarding"
                />
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <QuickActionButton icon={UserPlus} label="Add New Employee" color="blue" />
                <QuickActionButton icon={Clock} label="Process Leave Requests" color="green" />
                <QuickActionButton icon={DollarSign} label="Run Payroll" color="purple" />
                <QuickActionButton icon={FileText} label="Generate Report" color="gray" />
              </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h2>
              <div className="space-y-3">
                <ActivityItem
                  action="Leave approved"
                  detail="Sarah Johnson - 2 days"
                  time="2 hours ago"
                />
                <ActivityItem
                  action="New employee added"
                  detail="John Smith - Science Dept"
                  time="Yesterday"
                />
                <ActivityItem
                  action="Payroll processed"
                  detail="December 2024"
                  time="3 days ago"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function StatCard({ title, value, change, trend, icon: Icon, iconColor }: { title: string; value: string; change: string; trend: 'up' | 'down'; icon: React.ComponentType<{ className?: string }>; iconColor: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div className={`${iconColor} p-3 rounded-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className={`flex items-center text-sm ${trend === 'up' ? 'text-green-600' : 'text-yellow-600'}`}>
          {trend === 'up' ? <TrendingUp className="h-4 w-4 mr-1" /> : <TrendingDown className="h-4 w-4 mr-1" />}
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

function DepartmentStat({ department, count, color }: { department: string; count: number; color: string }) {
  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-100 text-blue-700',
    green: 'bg-green-100 text-green-700',
    purple: 'bg-purple-100 text-purple-700',
    yellow: 'bg-yellow-100 text-yellow-700',
  }

  return (
    <div className={`p-4 rounded-lg ${colorClasses[color]}`}>
      <p className="text-2xl font-bold">{count}</p>
      <p className="text-sm opacity-80">{department}</p>
    </div>
  )
}

function LeaveRequestCard({ leave }: { leave: typeof mockLeaveRequests[0] }) {
  const statusConfig = {
    PENDING: { color: 'bg-yellow-100 text-yellow-700', label: 'Pending' },
    APPROVED: { color: 'bg-green-100 text-green-700', label: 'Approved' },
    REJECTED: { color: 'bg-red-100 text-red-700', label: 'Rejected' },
  }
  const config = statusConfig[leave.status]

  return (
    <div className="p-4 border border-gray-200 rounded-lg">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-medium text-sm">
            {leave.userName.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <p className="font-medium text-gray-900">{leave.userName}</p>
            <p className="text-xs text-gray-500">{leave.userRole}</p>
          </div>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
          {config.label}
        </span>
      </div>
      <div className="ml-11 space-y-1">
        <p className="text-sm text-gray-600">
          <span className="font-medium">{leave.leaveType}</span> Leave
        </p>
        <p className="text-sm text-gray-500">
          {leave.startDate.toLocaleDateString()} - {leave.endDate.toLocaleDateString()}
        </p>
        <p className="text-sm text-gray-500">{leave.reason}</p>
        {leave.status === 'PENDING' && (
          <div className="flex space-x-2 mt-3">
            <button className="px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700">
              Approve
            </button>
            <button className="px-3 py-1 border border-gray-300 text-gray-700 text-sm rounded-lg hover:bg-gray-50">
              Reject
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function AttendanceStat({ label, value, total, color }: { label: string; value: number; total: number; color: string }) {
  const percentage = (value / total) * 100
  const colorClasses: Record<string, string> = {
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500',
  }

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{label}</span>
        <span className="font-medium text-gray-900">{value}/{total}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`${colorClasses[color]} h-2 rounded-full`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  )
}

function EventItem({ title, date, time, type }: { title: string; date: string; time: string; type: string }) {
  const typeColors: Record<string, string> = {
    meeting: 'bg-blue-100 text-blue-700',
    review: 'bg-purple-100 text-purple-700',
    payroll: 'bg-green-100 text-green-700',
    onboarding: 'bg-yellow-100 text-yellow-700',
  }

  return (
    <div className="flex items-center space-x-3">
      <div className={`p-2 rounded-lg ${typeColors[type]}`}>
        <Calendar className="h-4 w-4" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{title}</p>
        <p className="text-xs text-gray-500">{date} • {time}</p>
      </div>
    </div>
  )
}

function QuickActionButton({ icon: Icon, label, color }: { icon: React.ComponentType<{ className?: string }>; label: string; color: string }) {
  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-200',
    green: 'bg-green-50 hover:bg-green-100 text-green-700 border-green-200',
    purple: 'bg-purple-50 hover:bg-purple-100 text-purple-700 border-purple-200',
    gray: 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200',
  }

  return (
    <button className={`w-full flex items-center space-x-3 p-3 rounded-lg border transition-colors ${colorClasses[color]}`}>
      <Icon className="h-5 w-5" />
      <span className="text-sm font-medium">{label}</span>
    </button>
  )
}

function ActivityItem({ action, detail, time }: { action: string; detail: string; time: string }) {
  return (
    <div className="flex items-start space-x-3">
      <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{action}</p>
        <p className="text-xs text-gray-500">{detail}</p>
      </div>
      <span className="text-xs text-gray-400">{time}</span>
    </div>
  )
}
