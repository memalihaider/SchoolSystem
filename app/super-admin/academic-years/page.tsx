"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  Calendar,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertTriangle,
  Settings,
  Users,
  Shield
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/super-admin", icon: Users },
  { name: "Schools", href: "/super-admin/schools", icon: Shield },
  { name: "Users & Roles", href: "/super-admin/users", icon: Users },
  { name: "Academic Years", href: "/super-admin/academic-years", icon: Calendar },
  { name: "System Logs", href: "/super-admin/logs", icon: Shield },
  { name: "Analytics", href: "/super-admin/analytics", icon: Shield },
  { name: "Permissions", href: "/super-admin/permissions", icon: Shield },
  { name: "Settings", href: "/super-admin/settings", icon: Shield },
]

// Mock academic years data
const mockAcademicYears = [
  {
    id: "1",
    name: "2024-2025",
    startDate: "2024-08-01",
    endDate: "2025-05-31",
    status: "ACTIVE",
    terms: [
      { name: "Fall Term", startDate: "2024-08-01", endDate: "2024-12-20" },
      { name: "Spring Term", startDate: "2025-01-06", endDate: "2025-05-31" }
    ],
    holidays: 15,
    totalDays: 180
  },
  {
    id: "2",
    name: "2023-2024",
    startDate: "2023-08-01",
    endDate: "2024-05-31",
    status: "COMPLETED",
    terms: [
      { name: "Fall Term", startDate: "2023-08-01", endDate: "2023-12-20" },
      { name: "Spring Term", startDate: "2024-01-06", endDate: "2024-05-31" }
    ],
    holidays: 12,
    totalDays: 175
  },
  {
    id: "3",
    name: "2025-2026",
    startDate: "2025-08-01",
    endDate: "2026-05-31",
    status: "PLANNED",
    terms: [
      { name: "Fall Term", startDate: "2025-08-01", endDate: "2025-12-20" },
      { name: "Spring Term", startDate: "2026-01-06", endDate: "2026-05-31" }
    ],
    holidays: 0,
    totalDays: 180
  }
]

export default function AcademicYearsManagement() {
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'COMPLETED':
        return <Clock className="h-5 w-5 text-blue-500" />
      case 'PLANNED':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />
      default:
        return <Clock className="h-5 w-5 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return "bg-green-100 text-green-700"
      case 'COMPLETED':
        return "bg-blue-100 text-blue-700"
      case 'PLANNED':
        return "bg-yellow-100 text-yellow-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <DashboardLayout navigation={navigation} userRole="Super Admin" title="Super Admin Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Academic Years Management</h1>
            <p className="text-gray-500 mt-1">Configure academic calendars and terms</p>
          </div>
          <div className="mt-4 md:mt-0">
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4 mr-2" />
              Create Academic Year
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            title="Active Year"
            value="2024-2025"
            subtitle="Aug 1 - May 31"
            icon={CheckCircle}
            iconColor="bg-green-500"
          />
          <StatCard
            title="Total Terms"
            value="6"
            subtitle="Across all years"
            icon={Calendar}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="Planned Years"
            value="1"
            subtitle="Upcoming year"
            icon={AlertTriangle}
            iconColor="bg-yellow-500"
          />
        </div>

        {/* Academic Years Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {mockAcademicYears.map((year) => (
            <div key={year.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(year.status)}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{year.name}</h3>
                    <p className="text-sm text-gray-500">
                      {new Date(year.startDate).toLocaleDateString()} - {new Date(year.endDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(year.status)}`}>
                  {year.status}
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total Days:</span>
                  <span className="font-medium">{year.totalDays}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Holidays:</span>
                  <span className="font-medium">{year.holidays}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Terms:</span>
                  <span className="font-medium">{year.terms.length}</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Terms</h4>
                <div className="space-y-2">
                  {year.terms.map((term, index) => (
                    <div key={index} className="flex justify-between text-xs text-gray-600">
                      <span>{term.name}:</span>
                      <span>{new Date(term.startDate).toLocaleDateString()} - {new Date(term.endDate).toLocaleDateString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-2 mt-4 pt-4 border-t">
                <button className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                  <Edit className="h-4 w-4 mr-1" />
                  Edit
                </button>
                <button className="flex-1 inline-flex items-center justify-center px-3 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50">
                  <Trash2 className="h-4 w-4 mr-1" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <Calendar className="h-6 w-6 text-blue-500 mb-2" />
              <h3 className="font-medium text-gray-900">Create New Year</h3>
              <p className="text-sm text-gray-500">Set up a new academic year</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <Settings className="h-6 w-6 text-green-500 mb-2" />
              <h3 className="font-medium text-gray-900">Configure Terms</h3>
              <p className="text-sm text-gray-500">Manage terms and holidays</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <Users className="h-6 w-6 text-purple-500 mb-2" />
              <h3 className="font-medium text-gray-900">Bulk Update</h3>
              <p className="text-sm text-gray-500">Update multiple years</p>
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function StatCard({ title, value, subtitle, icon: Icon, iconColor }: {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  iconColor: string;
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`${iconColor} p-3 rounded-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
      <div>
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        <p className="text-gray-900 font-medium">{title}</p>
        <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
      </div>
    </div>
  )
}