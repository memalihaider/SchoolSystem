"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  Database,
  Search,
  Filter,
  Download,
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
  Users,
  Shield,
  Calendar
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/super-admin", icon: Users },
  { name: "Schools", href: "/super-admin/schools", icon: Shield },
  { name: "Users & Roles", href: "/super-admin/users", icon: Users },
  { name: "Academic Years", href: "/super-admin/academic-years", icon: Calendar },
  { name: "System Logs", href: "/super-admin/logs", icon: Database },
  { name: "Analytics", href: "/super-admin/analytics", icon: Shield },
  { name: "Permissions", href: "/super-admin/permissions", icon: Shield },
  { name: "Settings", href: "/super-admin/settings", icon: Shield },
]

// Mock system logs data
const mockSystemLogs = [
  {
    id: "1",
    timestamp: "2024-12-28T10:30:00Z",
    level: "INFO",
    category: "AUTHENTICATION",
    message: "User login successful",
    user: "john.doe@example.com",
    ip: "192.168.1.100",
    details: "Login from web application"
  },
  {
    id: "2",
    timestamp: "2024-12-28T10:25:00Z",
    level: "WARNING",
    category: "SECURITY",
    message: "Failed login attempt",
    user: "unknown@example.com",
    ip: "192.168.1.150",
    details: "Invalid credentials provided"
  },
  {
    id: "3",
    timestamp: "2024-12-28T10:20:00Z",
    level: "ERROR",
    category: "DATABASE",
    message: "Database connection timeout",
    user: "system",
    ip: "localhost",
    details: "Connection pool exhausted"
  },
  {
    id: "4",
    timestamp: "2024-12-28T10:15:00Z",
    level: "INFO",
    category: "USER_MANAGEMENT",
    message: "User account created",
    user: "admin@school.edu",
    ip: "192.168.1.100",
    details: "New teacher account created for Sarah Johnson"
  },
  {
    id: "5",
    timestamp: "2024-12-28T10:10:00Z",
    level: "INFO",
    category: "ACADEMIC",
    message: "Grade updated",
    user: "teacher@school.edu",
    ip: "192.168.1.120",
    details: "Mathematics grade updated for student ID: 12345"
  },
  {
    id: "6",
    timestamp: "2024-12-28T10:05:00Z",
    level: "WARNING",
    category: "PERFORMANCE",
    message: "High memory usage detected",
    user: "system",
    ip: "localhost",
    details: "Memory usage exceeded 85% threshold"
  }
]

export default function SystemLogs() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [levelFilter, setLevelFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")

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

  const filteredLogs = mockSystemLogs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.details.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLevel = levelFilter === "all" || log.level === levelFilter
    const matchesCategory = categoryFilter === "all" || log.category === categoryFilter
    return matchesSearch && matchesLevel && matchesCategory
  })

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'ERROR':
        return <XCircle className="h-4 w-4 text-red-500" />
      case 'WARNING':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case 'INFO':
        return <Info className="h-4 w-4 text-blue-500" />
      case 'SUCCESS':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return <Info className="h-4 w-4 text-gray-500" />
    }
  }

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'ERROR':
        return "bg-red-100 text-red-700"
      case 'WARNING':
        return "bg-yellow-100 text-yellow-700"
      case 'INFO':
        return "bg-blue-100 text-blue-700"
      case 'SUCCESS':
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      AUTHENTICATION: "bg-blue-100 text-blue-700",
      SECURITY: "bg-red-100 text-red-700",
      DATABASE: "bg-purple-100 text-purple-700",
      USER_MANAGEMENT: "bg-green-100 text-green-700",
      ACADEMIC: "bg-yellow-100 text-yellow-700",
      PERFORMANCE: "bg-orange-100 text-orange-700"
    }
    return colors[category] || "bg-gray-100 text-gray-700"
  }

  return (
    <DashboardLayout navigation={navigation} userRole="Super Admin" title="Super Admin Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">System Logs</h1>
            <p className="text-gray-500 mt-1">Monitor system activities and events</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Download className="h-4 w-4 mr-2" />
              Export Logs
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Filter className="h-4 w-4 mr-2" />
              Clear Filters
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard
            title="Total Logs"
            value={mockSystemLogs.length.toString()}
            change="Last 24h"
            icon={Database}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="Errors"
            value={mockSystemLogs.filter(l => l.level === 'ERROR').length.toString()}
            change="2 critical"
            icon={XCircle}
            iconColor="bg-red-500"
          />
          <StatCard
            title="Warnings"
            value={mockSystemLogs.filter(l => l.level === 'WARNING').length.toString()}
            change="3 warnings"
            icon={AlertTriangle}
            iconColor="bg-yellow-500"
          />
          <StatCard
            title="Info"
            value={mockSystemLogs.filter(l => l.level === 'INFO').length.toString()}
            change="Most common"
            icon={Info}
            iconColor="bg-green-500"
          />
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search logs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Levels</option>
                <option value="ERROR">Error</option>
                <option value="WARNING">Warning</option>
                <option value="INFO">Info</option>
                <option value="SUCCESS">Success</option>
              </select>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="AUTHENTICATION">Authentication</option>
                <option value="SECURITY">Security</option>
                <option value="DATABASE">Database</option>
                <option value="USER_MANAGEMENT">User Management</option>
                <option value="ACADEMIC">Academic</option>
                <option value="PERFORMANCE">Performance</option>
              </select>
            </div>
          </div>
        </div>

        {/* Logs Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Level</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Message</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">IP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getLevelIcon(log.level)}
                        <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getLevelColor(log.level)}`}>
                          {log.level}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(log.category)}`}>
                        {log.category.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{log.message}</div>
                        <div className="text-sm text-gray-500">{log.details}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {log.user}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {log.ip}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredLogs.length === 0 && (
            <div className="text-center py-12">
              <Database className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No logs found</h3>
              <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>

        {/* Log Details Modal Placeholder */}
        <div className="text-center text-gray-500 text-sm">
          Click on any log entry to view detailed information
        </div>
      </div>
    </DashboardLayout>
  )
}

function StatCard({ title, value, change, icon: Icon, iconColor }: {
  title: string;
  value: string;
  change: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div className={`${iconColor} p-3 rounded-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        <p className="text-gray-500 text-sm mt-1">{title}</p>
        <p className="text-gray-400 text-xs mt-1">{change}</p>
      </div>
    </div>
  )
}