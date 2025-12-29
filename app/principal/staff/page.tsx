"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  Users,
  Search,
  Filter,
  UserPlus,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Award,
  Clock,
  BarChart3,
  PieChart,
  Settings,
  Eye,
  Edit,
  MoreVertical
} from "lucide-react"
import {
  mockTeachers,
  mockStaff
} from "@/lib/mock-data"

const navigation = [
  { name: 'Dashboard', href: '/principal', icon: BarChart3 },
  { name: 'Academics', href: '/principal/academics', icon: Users },
  { name: 'Staff', href: '/principal/staff', icon: Users },
  { name: 'Students', href: '/principal/students', icon: Users },
  { name: 'Reports', href: '/principal/reports', icon: PieChart },
  { name: 'Settings', href: '/principal/settings', icon: Settings },
]

export default function PrincipalStaff() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRole, setFilterRole] = useState("all")
  const [filterDepartment, setFilterDepartment] = useState("all")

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

  const allStaff = [...mockTeachers, ...mockStaff]
  const totalStaff = allStaff.length
  const activeStaff = allStaff.filter(s => s.status === 'ACTIVE').length
  const teachers = mockTeachers.length
  const supportStaff = mockStaff.length

  const filteredStaff = allStaff.filter(staff => {
    // Simplified search - just check if search term is empty or matches basic properties
    const matchesSearch = searchTerm === '' ||
                         ('userId' in staff && staff.userId.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         ('employeeId' in staff && staff.employeeId.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesRole = filterRole === 'all' || ('department' in staff && staff.department === filterRole)
    const matchesDepartment = filterDepartment === 'all' || ('department' in staff && staff.department === filterDepartment)

    return matchesSearch && matchesRole && matchesDepartment
  })

  return (
    <DashboardLayout navigation={navigation} userRole="Principal" title="Principal Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Staff Management</h1>
            <p className="text-gray-500 mt-1">Manage teaching and support staff</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Filter className="h-4 w-4 mr-2" />
              Export Data
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <UserPlus className="h-4 w-4 mr-2" />
              Add Staff Member
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Staff"
            value={totalStaff.toString()}
            change="Full complement"
            trend="neutral"
            icon={Users}
            iconColor="bg-blue-500"
          />
          <MetricCard
            title="Active Staff"
            value={activeStaff.toString()}
            change="98% attendance rate"
            trend="up"
            icon={Clock}
            iconColor="bg-green-500"
          />
          <MetricCard
            title="Teachers"
            value={teachers.toString()}
            change="Qualified educators"
            trend="neutral"
            icon={Award}
            iconColor="bg-purple-500"
          />
          <MetricCard
            title="Support Staff"
            value={supportStaff.toString()}
            change="Administrative roles"
            trend="neutral"
            icon={Users}
            iconColor="bg-yellow-500"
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
                  placeholder="Search staff..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full md:w-64"
                />
              </div>
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Roles</option>
                <option value="TEACHER">Teachers</option>
                <option value="ADMIN">Administrators</option>
                <option value="LIBRARIAN">Librarians</option>
                <option value="COUNSELOR">Counselors</option>
              </select>
              <select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Departments</option>
                <option value="Mathematics">Mathematics</option>
                <option value="English">English</option>
                <option value="Science">Science</option>
                <option value="History">History</option>
                <option value="Administration">Administration</option>
              </select>
            </div>
            <div className="text-sm text-gray-500">
              Showing {filteredStaff.length} of {totalStaff} staff members
            </div>
          </div>
        </div>

        {/* Staff List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Staff Member</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredStaff.map((staff) => (
                  <tr key={staff.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                            <span className="text-sm font-medium text-gray-700">
                              {'userId' in staff ? 'T' : 'S'}{'userId' in staff ? 'T' : 'S'}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {'userId' in staff ? 'Teacher' : 'Staff'} {staff.id}
                          </div>
                          <div className="text-sm text-gray-500">ID: {staff.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{'userId' in staff ? 'Teacher' : 'Staff'}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{'department' in staff ? staff.department : 'N/A'}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        <div className="flex items-center">
                          <Mail className="h-4 w-4 mr-1 text-gray-400" />
                          {'userId' in staff ? 'teacher@school.edu' : 'staff@school.edu'}
                        </div>
                        <div className="flex items-center mt-1">
                          <Phone className="h-4 w-4 mr-1 text-gray-400" />
                          +1 (555) 123-4567
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        staff.status === 'ACTIVE'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {staff.status === 'ACTIVE' ? 'Active' : 'Inactive'}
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
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Staff Performance Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Department Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Staff by Department</h2>
            <div className="space-y-3">
              <DepartmentBar department="Mathematics" count={8} percentage={20} color="bg-blue-500" />
              <DepartmentBar department="English" count={6} percentage={15} color="bg-green-500" />
              <DepartmentBar department="Science" count={10} percentage={25} color="bg-purple-500" />
              <DepartmentBar department="History" count={4} percentage={10} color="bg-yellow-500" />
              <DepartmentBar department="Administration" count={12} percentage={30} color="bg-red-500" />
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
            <div className="space-y-4">
              <ActivityItem
                action="New teacher hired"
                details="John Smith joined Mathematics department"
                time="2 hours ago"
                type="hire"
              />
              <ActivityItem
                action="Performance review completed"
                details="Sarah Johnson - Outstanding rating"
                time="1 day ago"
                type="review"
              />
              <ActivityItem
                action="Leave request approved"
                details="Mike Davis - Annual leave (5 days)"
                time="2 days ago"
                type="leave"
              />
              <ActivityItem
                action="Training completed"
                details="Lisa Brown - Professional development"
                time="3 days ago"
                type="training"
              />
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

function DepartmentBar({ department, count, percentage, color }: {
  department: string;
  count: number;
  percentage: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{department}</span>
        <span className="font-medium text-gray-900">{count} staff ({percentage}%)</span>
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
      case 'hire': return <UserPlus className="h-4 w-4 text-green-500" />
      case 'review': return <Award className="h-4 w-4 text-blue-500" />
      case 'leave': return <Calendar className="h-4 w-4 text-yellow-500" />
      case 'training': return <Award className="h-4 w-4 text-purple-500" />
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