"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  BookOpen,
  Users,
  TrendingUp,
  Award,
  Calendar,
  BarChart3,
  PieChart,
  Target,
  CheckCircle,
  AlertTriangle,
  Settings
} from "lucide-react"
import {
  mockClasses,
  mockUsers,
  mockTeachers,
  mockExaminations,
  mockExamResults
} from "@/lib/mock-data"

const navigation = [
  { name: 'Dashboard', href: '/principal', icon: BarChart3 },
  { name: 'Academics', href: '/principal/academics', icon: BookOpen },
  { name: 'Staff', href: '/principal/staff', icon: Users },
  { name: 'Students', href: '/principal/students', icon: Users },
  { name: 'Reports', href: '/principal/reports', icon: PieChart },
  { name: 'Settings', href: '/principal/settings', icon: Settings },
]

export default function PrincipalAcademics() {
  const { data: session, status } = useSession()
  const router = useRouter()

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

  const totalStudents = mockUsers.filter(u => u.role === 'STUDENT').length
  const totalTeachers = mockTeachers.length
  const totalClasses = mockClasses.length
  const averageGrade = 85.6 // Mock average

  return (
    <DashboardLayout navigation={navigation} userRole="Principal" title="Principal Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Academic Overview</h1>
            <p className="text-gray-500 mt-1">Monitor academic performance and curriculum</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Calendar className="h-4 w-4 mr-2" />
              Academic Calendar
            </button>
            <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Target className="h-4 w-4 mr-2" />
              Set Goals
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Total Students"
            value={totalStudents.toString()}
            change="+5.2% from last year"
            trend="up"
            icon={Users}
            iconColor="bg-blue-500"
          />
          <MetricCard
            title="Average Grade"
            value={`${averageGrade}%`}
            change="+2.1% improvement"
            trend="up"
            icon={Award}
            iconColor="bg-green-500"
          />
          <MetricCard
            title="Active Classes"
            value={totalClasses.toString()}
            change="All scheduled"
            trend="neutral"
            icon={BookOpen}
            iconColor="bg-purple-500"
          />
          <MetricCard
            title="Teaching Staff"
            value={totalTeachers.toString()}
            change="100% utilization"
            trend="neutral"
            icon={Users}
            iconColor="bg-yellow-500"
          />
        </div>

        {/* Academic Performance Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Grade Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Grade Distribution</h2>
            <div className="space-y-3">
              <GradeBar label="A (90-100%)" percentage={25} count={63} color="bg-green-500" />
              <GradeBar label="B (80-89%)" percentage={35} count={88} color="bg-blue-500" />
              <GradeBar label="C (70-79%)" percentage={25} count={63} color="bg-yellow-500" />
              <GradeBar label="D (60-69%)" percentage={10} count={25} color="bg-orange-500" />
              <GradeBar label="F (Below 60%)" percentage={5} count={13} color="bg-red-500" />
            </div>
          </div>

          {/* Subject Performance */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Subject Performance</h2>
            <div className="space-y-3">
              <SubjectPerformance subject="Mathematics" average={87.5} trend="up" />
              <SubjectPerformance subject="English" average={84.2} trend="up" />
              <SubjectPerformance subject="Science" average={86.8} trend="neutral" />
              <SubjectPerformance subject="History" average={82.1} trend="down" />
              <SubjectPerformance subject="Physical Education" average={89.3} trend="up" />
            </div>
          </div>
        </div>

        {/* Class Performance */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Class Performance</h2>
            <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>All Classes</option>
              <option>Grade 10</option>
              <option>Grade 11</option>
              <option>Grade 12</option>
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Students</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Average Grade</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Top Performer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockClasses.slice(0, 8).map((classItem) => {
                  const classStudents = mockUsers.filter(u => u.role === 'STUDENT').slice(0, 5) // Mock 5 students per class
                  const averageGrade = 85 + Math.random() * 10 // Mock grade
                  const topPerformer = classStudents[0]?.firstName + " " + classStudents[0]?.lastName || "N/A"

                  return (
                    <tr key={classItem.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{classItem.name}</div>
                        <div className="text-sm text-gray-500">{classItem.subjects?.join(", ")}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {classStudents.length}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-sm font-medium text-gray-900">{averageGrade.toFixed(1)}%</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {topPerformer}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          On Track
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upcoming Assessments */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Assessments</h2>
          <div className="space-y-3">
            {mockExaminations.slice(0, 5).map((exam) => (
              <div key={exam.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <Calendar className="h-6 w-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">{exam.name}</h3>
                    <p className="text-sm text-gray-500">
                      {exam.subjectName} • {mockClasses.find(c => c.id === exam.classId)?.name}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {new Date(exam.date).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-500">2 hours</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <QuickActionCard
            title="Curriculum Review"
            description="Review and update curriculum standards"
            icon={BookOpen}
            color="blue"
          />
          <QuickActionCard
            title="Assessment Planning"
            description="Plan upcoming examinations and tests"
            icon={Target}
            color="green"
          />
          <QuickActionCard
            title="Academic Reports"
            description="Generate detailed academic reports"
            icon={BarChart3}
            color="purple"
          />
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

function GradeBar({ label, percentage, count, color }: {
  label: string;
  percentage: number;
  count: number;
  color: string;
}) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{label}</span>
        <span className="font-medium text-gray-900">{count} students ({percentage}%)</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div className={`${color} h-2 rounded-full`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  )
}

function SubjectPerformance({ subject, average, trend }: {
  subject: string;
  average: number;
  trend: 'up' | 'down' | 'neutral';
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-600">{subject}</span>
      <div className="flex items-center space-x-2">
        <span className="text-sm font-medium text-gray-900">{average.toFixed(1)}%</span>
        <TrendingUp className={`h-4 w-4 ${
          trend === 'up' ? 'text-green-500' :
          trend === 'down' ? 'text-red-500' : 'text-gray-500'
        }`} />
      </div>
    </div>
  )
}

function QuickActionCard({ title, description, icon: Icon, color }: {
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
    <button className={`p-6 border rounded-lg text-left transition-colors ${colorClasses[color as keyof typeof colorClasses]}`}>
      <Icon className="h-8 w-8 mb-3" />
      <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </button>
  )
}