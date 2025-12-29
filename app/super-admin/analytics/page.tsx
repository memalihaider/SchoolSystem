"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  BarChart3,
  TrendingUp,
  Users,
  BookOpen,
  DollarSign,
  Calendar,
  Download,
  Filter,
  Shield,
  Database
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/super-admin", icon: Users },
  { name: "Schools", href: "/super-admin/schools", icon: Shield },
  { name: "Users & Roles", href: "/super-admin/users", icon: Users },
  { name: "Academic Years", href: "/super-admin/academic-years", icon: Calendar },
  { name: "System Logs", href: "/super-admin/logs", icon: Database },
  { name: "Analytics", href: "/super-admin/analytics", icon: BarChart3 },
  { name: "Permissions", href: "/super-admin/permissions", icon: Shield },
  { name: "Settings", href: "/super-admin/settings", icon: Shield },
]

export default function SystemAnalytics() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [timeRange, setTimeRange] = useState("30d")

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

  return (
    <DashboardLayout navigation={navigation} userRole="Super Admin" title="Super Admin Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">System Analytics</h1>
            <p className="text-gray-500 mt-1">Comprehensive system performance and usage insights</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Users"
            value="1,247"
            change="+12.5%"
            trend="up"
            icon={Users}
            iconColor="bg-blue-500"
          />
          <MetricCard
            title="Active Sessions"
            value="89"
            change="+5.2%"
            trend="up"
            icon={TrendingUp}
            iconColor="bg-green-500"
          />
          <MetricCard
            title="System Uptime"
            value="99.9%"
            change="0.1% from last month"
            trend="neutral"
            icon={Shield}
            iconColor="bg-purple-500"
          />
          <MetricCard
            title="API Response Time"
            value="245ms"
            change="-15ms"
            trend="up"
            icon={Database}
            iconColor="bg-yellow-500"
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Growth Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">User Growth</h2>
            <div className="h-64 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p>Chart visualization would go here</p>
                <p className="text-sm">Showing user registration trends over time</p>
              </div>
            </div>
          </div>

          {/* System Performance */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">System Performance</h2>
            <div className="h-64 flex items-center justify-center text-gray-500">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p>Performance metrics chart</p>
                <p className="text-sm">CPU, memory, and response time trends</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* User Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">User Activity</h2>
            <div className="space-y-4">
              <ActivityItem label="Daily Active Users" value="892" change="+8.2%" />
              <ActivityItem label="Weekly Active Users" value="1,156" change="+12.1%" />
              <ActivityItem label="Monthly Active Users" value="1,203" change="+15.3%" />
              <ActivityItem label="Average Session Duration" value="24m 32s" change="+2.1%" />
            </div>
          </div>

          {/* System Health */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">System Health</h2>
            <div className="space-y-4">
              <HealthItem label="Server Uptime" value="99.9%" status="excellent" />
              <HealthItem label="Database Health" value="98.5%" status="good" />
              <HealthItem label="API Health" value="99.7%" status="excellent" />
              <HealthItem label="Storage Usage" value="67.3%" status="warning" />
            </div>
          </div>

          {/* Top Features */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Features Used</h2>
            <div className="space-y-3">
              <FeatureItem name="Grade Management" usage="89%" />
              <FeatureItem name="Attendance Tracking" usage="76%" />
              <FeatureItem name="Fee Management" usage="68%" />
              <FeatureItem name="Timetable" usage="62%" />
              <FeatureItem name="Reports" usage="54%" />
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent System Activity</h2>
          <div className="space-y-3">
            <ActivityLog
              time="2 minutes ago"
              action="New user registration"
              details="Student account created for John Smith"
              type="user"
            />
            <ActivityLog
              time="5 minutes ago"
              action="Grade updated"
              details="Mathematics grade updated for Class 10A"
              type="academic"
            />
            <ActivityLog
              time="12 minutes ago"
              action="Payment processed"
              details="Fee payment of $500 received"
              type="finance"
            />
            <ActivityLog
              time="18 minutes ago"
              action="System backup completed"
              details="Daily backup finished successfully"
              type="system"
            />
            <ActivityLog
              time="25 minutes ago"
              action="User login"
              details="Principal logged into the system"
              type="auth"
            />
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

function ActivityItem({ label, value, change }: { label: string; value: string; change: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-gray-600">{label}</span>
      <div className="text-right">
        <span className="text-sm font-medium text-gray-900">{value}</span>
        <span className="text-xs text-green-600 ml-2">{change}</span>
      </div>
    </div>
  )
}

function HealthItem({ label, value, status }: { label: string; value: string; status: string }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'text-green-600'
      case 'good': return 'text-blue-600'
      case 'warning': return 'text-yellow-600'
      case 'critical': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-gray-600">{label}</span>
      <span className={`text-sm font-medium ${getStatusColor(status)}`}>{value}</span>
    </div>
  )
}

function FeatureItem({ name, usage }: { name: string; usage: string }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-sm text-gray-600">{name}</span>
      <div className="flex items-center space-x-2">
        <div className="w-16 bg-gray-200 rounded-full h-2">
          <div className="bg-blue-500 h-2 rounded-full" style={{ width: usage }}></div>
        </div>
        <span className="text-sm font-medium text-gray-900">{usage}</span>
      </div>
    </div>
  )
}

function ActivityLog({ time, action, details, type }: {
  time: string;
  action: string;
  details: string;
  type: string;
}) {
  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      user: 'bg-blue-100 text-blue-700',
      academic: 'bg-green-100 text-green-700',
      finance: 'bg-yellow-100 text-yellow-700',
      system: 'bg-purple-100 text-purple-700',
      auth: 'bg-gray-100 text-gray-700'
    }
    return colors[type] || 'bg-gray-100 text-gray-700'
  }

  return (
    <div className="flex items-start space-x-3">
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(type)}`}>
        {type}
      </span>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{action}</p>
        <p className="text-sm text-gray-500">{details}</p>
      </div>
      <span className="text-xs text-gray-400">{time}</span>
    </div>
  )
}