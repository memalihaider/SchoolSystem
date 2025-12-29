"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import { 
  Building2, 
  Users, 
  GraduationCap, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  CheckCircle,
  AlertCircle,
  Clock,
  Activity,
  BarChart3,
  PieChart,
  Settings,
  School
} from "lucide-react"
import { mockSchools, mockUsers, getSchoolStatistics } from "@/lib/mock-data"

const navigation = [
  { name: 'Dashboard', href: '/super-admin', icon: BarChart3 },
  { name: 'Schools', href: '/super-admin/schools', icon: Building2 },
  { name: 'Users', href: '/super-admin/users', icon: Users },
  { name: 'Analytics', href: '/super-admin/analytics', icon: PieChart },
  { name: 'Settings', href: '/super-admin/settings', icon: Settings },
]

export default function SuperAdminDashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.push("/login")
      return
    }
    if (session.user?.role !== 'SUPER_ADMIN') {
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

  const stats = getSchoolStatistics()

  return (
    <DashboardLayout navigation={navigation} userRole="Super Admin" title="Super Admin Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Super Admin Dashboard</h1>
          <p className="text-gray-500 mt-1">System-wide overview and management</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Schools"
            value={stats.totalSchools.toString()}
            change="+2 this month"
            trend="up"
            icon={Building2}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="Total Users"
            value={mockUsers.length.toString()}
            change="+15 this week"
            trend="up"
            icon={Users}
            iconColor="bg-green-500"
          />
          <StatCard
            title="Total Students"
            value={stats.totalStudents.toLocaleString()}
            change={`+${stats.monthlyGrowth}%`}
            trend="up"
            icon={GraduationCap}
            iconColor="bg-purple-500"
          />
          <StatCard
            title="Total Revenue"
            value={`$${(stats.totalRevenue / 1000000).toFixed(2)}M`}
            change="+8.2% MoM"
            trend="up"
            icon={DollarSign}
            iconColor="bg-yellow-500"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Schools List */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Registered Schools</h2>
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  View All
                </button>
              </div>
            </div>
            <div className="divide-y divide-gray-200">
              {mockSchools.map((school) => (
                <SchoolItem key={school.id} school={school} />
              ))}
            </div>
          </div>

          {/* System Status & Activity */}
          <div className="space-y-6">
            {/* System Status */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">System Status</h2>
              <div className="space-y-4">
                <StatusItem label="API Services" status="operational" />
                <StatusItem label="Database" status="operational" />
                <StatusItem label="Authentication" status="operational" />
                <StatusItem label="Payment Gateway" status="operational" />
                <StatusItem label="Email Service" status="degraded" />
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-4">
                <ActivityItem
                  action="New school registered"
                  detail="Pacific Coast Academy"
                  time="2 hours ago"
                />
                <ActivityItem
                  action="User role updated"
                  detail="Jennifer Martinez → Admin"
                  time="4 hours ago"
                />
                <ActivityItem
                  action="System backup completed"
                  detail="All databases backed up"
                  time="6 hours ago"
                />
                <ActivityItem
                  action="New teacher onboarded"
                  detail="Green Valley School"
                  time="1 day ago"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <QuickAction icon={Building2} label="Add New School" color="blue" />
            <QuickAction icon={Users} label="Manage Users" color="green" />
            <QuickAction icon={BarChart3} label="View Reports" color="purple" />
            <QuickAction icon={Settings} label="System Settings" color="gray" />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function StatCard({ 
  title, 
  value, 
  change, 
  trend, 
  icon: Icon, 
  iconColor 
}: { 
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  icon: React.ComponentType<{ className?: string }>
  iconColor: string
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div className={`${iconColor} p-3 rounded-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <div className={`flex items-center text-sm ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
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

function SchoolItem({ school }: { school: typeof mockSchools[0] }) {
  return (
    <div className="p-4 hover:bg-gray-50 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="bg-blue-100 p-2 rounded-lg">
            <School className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-medium text-gray-900">{school.name}</h3>
            <p className="text-sm text-gray-500">{school.city}, {school.country}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-gray-900">{school.studentCount} students</p>
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
            school.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
          }`}>
            {school.status}
          </span>
        </div>
      </div>
    </div>
  )
}

function StatusItem({ label, status }: { label: string; status: 'operational' | 'degraded' | 'down' }) {
  const statusConfig = {
    operational: { icon: CheckCircle, color: 'text-green-500', text: 'Operational' },
    degraded: { icon: AlertCircle, color: 'text-yellow-500', text: 'Degraded' },
    down: { icon: AlertCircle, color: 'text-red-500', text: 'Down' },
  }
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-600">{label}</span>
      <div className={`flex items-center ${config.color}`}>
        <Icon className="h-4 w-4 mr-1" />
        <span className="text-sm">{config.text}</span>
      </div>
    </div>
  )
}

function ActivityItem({ action, detail, time }: { action: string; detail: string; time: string }) {
  return (
    <div className="flex items-start space-x-3">
      <div className="bg-gray-100 p-1.5 rounded-full mt-0.5">
        <Activity className="h-3 w-3 text-gray-600" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900">{action}</p>
        <p className="text-xs text-gray-500">{detail}</p>
      </div>
      <div className="flex items-center text-xs text-gray-400">
        <Clock className="h-3 w-3 mr-1" />
        {time}
      </div>
    </div>
  )
}

function QuickAction({ icon: Icon, label, color }: { icon: React.ComponentType<{ className?: string }>; label: string; color: string }) {
  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-50 hover:bg-blue-100 text-blue-700',
    green: 'bg-green-50 hover:bg-green-100 text-green-700',
    purple: 'bg-purple-50 hover:bg-purple-100 text-purple-700',
    gray: 'bg-gray-50 hover:bg-gray-100 text-gray-700',
  }

  return (
    <button className={`${colorClasses[color]} p-4 rounded-lg text-center transition-colors w-full`}>
      <Icon className="h-6 w-6 mx-auto mb-2" />
      <span className="text-sm font-medium">{label}</span>
    </button>
  )
}
