"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  Shield,
  Users,
  Check,
  X,
  Edit,
  Save,
  Plus,
  Trash2,
  Eye,
  Settings,
  Database,
  Calendar,
  BarChart3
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

// Mock roles and permissions data
const mockRoles = [
  {
    id: "super_admin",
    name: "Super Admin",
    description: "Full system access and control",
    permissions: {
      user_management: true,
      school_management: true,
      academic_management: true,
      finance_management: true,
      system_settings: true,
      reports_view: true,
      reports_edit: true,
      audit_logs: true
    }
  },
  {
    id: "principal",
    name: "Principal",
    description: "School-level administration",
    permissions: {
      user_management: false,
      school_management: true,
      academic_management: true,
      finance_management: false,
      system_settings: false,
      reports_view: true,
      reports_edit: true,
      audit_logs: false
    }
  },
  {
    id: "admin",
    name: "Admin",
    description: "Operational administration",
    permissions: {
      user_management: true,
      school_management: false,
      academic_management: true,
      finance_management: true,
      system_settings: false,
      reports_view: true,
      reports_edit: false,
      audit_logs: false
    }
  },
  {
    id: "teacher",
    name: "Teacher",
    description: "Teaching and student management",
    permissions: {
      user_management: false,
      school_management: false,
      academic_management: true,
      finance_management: false,
      system_settings: false,
      reports_view: true,
      reports_edit: false,
      audit_logs: false
    }
  },
  {
    id: "student",
    name: "Student",
    description: "Student access",
    permissions: {
      user_management: false,
      school_management: false,
      academic_management: false,
      finance_management: false,
      system_settings: false,
      reports_view: false,
      reports_edit: false,
      audit_logs: false
    }
  }
]

const permissionLabels = {
  user_management: "User Management",
  school_management: "School Management",
  academic_management: "Academic Management",
  finance_management: "Finance Management",
  system_settings: "System Settings",
  reports_view: "View Reports",
  reports_edit: "Edit Reports",
  audit_logs: "Audit Logs"
}

export default function PermissionsManagement() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [editingRole, setEditingRole] = useState<string | null>(null)
  const [roles, setRoles] = useState(mockRoles)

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

  const handlePermissionChange = (roleId: string, permission: string, value: boolean) => {
    setRoles(roles.map(role =>
      role.id === roleId
        ? { ...role, permissions: { ...role.permissions, [permission]: value } }
        : role
    ))
  }

  const savePermissions = (roleId: string) => {
    // In a real app, this would save to the database
    setEditingRole(null)
    // Show success message
  }

  return (
    <DashboardLayout navigation={navigation} userRole="Super Admin" title="Super Admin Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Permissions Management</h1>
            <p className="text-gray-500 mt-1">Configure role-based access control</p>
          </div>
          <div className="mt-4 md:mt-0">
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4 mr-2" />
              Create Role
            </button>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard
            title="Total Roles"
            value={roles.length.toString()}
            subtitle="Active roles"
            icon={Shield}
            iconColor="bg-blue-500"
          />
          <StatCard
            title="System Admins"
            value="1"
            subtitle="Super admin role"
            icon={Users}
            iconColor="bg-red-500"
          />
          <StatCard
            title="School Staff"
            value="3"
            subtitle="Principal, Admin, Teacher"
            icon={Users}
            iconColor="bg-green-500"
          />
          <StatCard
            title="Students"
            value="1"
            subtitle="Student role"
            icon={Users}
            iconColor="bg-yellow-500"
          />
        </div>

        {/* Permissions Matrix */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Role Permissions Matrix</h2>
            <p className="text-sm text-gray-500 mt-1">Manage what each role can access and do</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  {Object.entries(permissionLabels).map(([key, label]) => (
                    <th key={key} className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {label}
                    </th>
                  ))}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {roles.map((role) => (
                  <tr key={role.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{role.name}</div>
                        <div className="text-sm text-gray-500">{role.description}</div>
                      </div>
                    </td>
                    {Object.entries(permissionLabels).map(([key, label]) => (
                      <td key={key} className="px-6 py-4 text-center">
                        {editingRole === role.id ? (
                          <input
                            type="checkbox"
                            checked={role.permissions[key as keyof typeof role.permissions]}
                            onChange={(e) => handlePermissionChange(role.id, key, e.target.checked)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                        ) : (
                          role.permissions[key as keyof typeof role.permissions] ? (
                            <Check className="h-5 w-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-red-500 mx-auto" />
                          )
                        )}
                      </td>
                    ))}
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {editingRole === role.id ? (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => savePermissions(role.id)}
                            className="text-green-600 hover:text-green-900"
                          >
                            <Save className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setEditingRole(null)}
                            className="text-gray-600 hover:text-gray-900"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setEditingRole(role.id)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Permission Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* User Management Permissions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">User Management</h2>
            <div className="space-y-3">
              <PermissionItem
                title="Create Users"
                description="Add new users to the system"
                roles={roles.filter(r => r.permissions.user_management).map(r => r.name)}
              />
              <PermissionItem
                title="Edit User Profiles"
                description="Modify user information and settings"
                roles={roles.filter(r => r.permissions.user_management).map(r => r.name)}
              />
              <PermissionItem
                title="Delete Users"
                description="Remove users from the system"
                roles={roles.filter(r => r.permissions.user_management).map(r => r.name)}
              />
              <PermissionItem
                title="Reset Passwords"
                description="Reset user passwords"
                roles={roles.filter(r => r.permissions.user_management).map(r => r.name)}
              />
            </div>
          </div>

          {/* Academic Permissions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Academic Management</h2>
            <div className="space-y-3">
              <PermissionItem
                title="Manage Classes"
                description="Create and modify class structures"
                roles={roles.filter(r => r.permissions.academic_management).map(r => r.name)}
              />
              <PermissionItem
                title="Grade Management"
                description="Enter and modify student grades"
                roles={roles.filter(r => r.permissions.academic_management).map(r => r.name)}
              />
              <PermissionItem
                title="Timetable Management"
                description="Create and modify school timetables"
                roles={roles.filter(r => r.permissions.academic_management).map(r => r.name)}
              />
              <PermissionItem
                title="Exam Management"
                description="Create and manage examinations"
                roles={roles.filter(r => r.permissions.academic_management).map(r => r.name)}
              />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <Shield className="h-6 w-6 text-blue-500 mb-2" />
              <h3 className="font-medium text-gray-900">Bulk Update</h3>
              <p className="text-sm text-gray-500">Update permissions for multiple roles</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <Eye className="h-6 w-6 text-green-500 mb-2" />
              <h3 className="font-medium text-gray-900">Preview Changes</h3>
              <p className="text-sm text-gray-500">See how changes affect the system</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-left">
              <Settings className="h-6 w-6 text-purple-500 mb-2" />
              <h3 className="font-medium text-gray-900">Advanced Settings</h3>
              <p className="text-sm text-gray-500">Configure custom permissions</p>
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

function PermissionItem({ title, description, roles }: {
  title: string;
  description: string;
  roles: string[];
}) {
  return (
    <div className="border border-gray-200 rounded-lg p-4">
      <h3 className="font-medium text-gray-900">{title}</h3>
      <p className="text-sm text-gray-500 mt-1">{description}</p>
      <div className="flex flex-wrap gap-1 mt-2">
        {roles.map((role) => (
          <span key={role} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
            {role}
          </span>
        ))}
      </div>
    </div>
  )
}