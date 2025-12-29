"use client"

import DashboardLayout from "@/components/DashboardLayout"
import { 
  LayoutDashboard, 
  BookOpen, 
  Calendar, 
  FileText,
  BarChart3,
  DollarSign,
  Bell,
  Settings
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/student", icon: LayoutDashboard },
  { name: "My Classes", href: "/student/classes", icon: BookOpen },
  { name: "Timetable", href: "/student/timetable", icon: Calendar },
  { name: "Assignments", href: "/student/assignments", icon: FileText },
  { name: "Examinations", href: "/student/exams", icon: BarChart3 },
  { name: "Attendance", href: "/student/attendance", icon: Calendar },
  { name: "Fees", href: "/student/fees", icon: DollarSign },
  { name: "Notifications", href: "/student/notifications", icon: Bell },
  { name: "Settings", href: "/student/settings", icon: Settings },
]

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardLayout navigation={navigation} title="Student Portal">
      {children}
    </DashboardLayout>
  )
}
