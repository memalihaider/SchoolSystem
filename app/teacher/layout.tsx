"use client"

import DashboardLayout from "@/components/DashboardLayout"
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  BarChart3, 
  Calendar,
  DollarSign,
  Settings,
  FileText
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/teacher", icon: LayoutDashboard },
  { name: "My Classes", href: "/teacher/classes", icon: Users },
  { name: "Attendance", href: "/teacher/attendance", icon: Calendar },
  { name: "Assignments", href: "/teacher/assignments", icon: FileText },
  { name: "Examinations", href: "/teacher/exams", icon: BookOpen },
  { name: "Gradebook", href: "/teacher/grades", icon: BarChart3 },
  { name: "Timetable", href: "/teacher/timetable", icon: Calendar },
  { name: "Settings", href: "/teacher/settings", icon: Settings },
]

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardLayout navigation={navigation} title="Teacher Portal">
      {children}
    </DashboardLayout>
  )
}
