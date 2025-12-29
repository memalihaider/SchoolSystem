"use client"

import DashboardLayout from "@/components/DashboardLayout"
import { 
  LayoutDashboard, 
  Building2, 
  Calendar, 
  Shield, 
  Database, 
  Settings,
  Users,
  BarChart3
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/super-admin", icon: LayoutDashboard },
  { name: "Schools", href: "/super-admin/schools", icon: Building2 },
  { name: "Users & Roles", href: "/super-admin/users", icon: Users },
  { name: "Academic Years", href: "/super-admin/academic-years", icon: Calendar },
  { name: "System Logs", href: "/super-admin/logs", icon: Database },
  { name: "Analytics", href: "/super-admin/analytics", icon: BarChart3 },
  { name: "Permissions", href: "/super-admin/permissions", icon: Shield },
  { name: "Settings", href: "/super-admin/settings", icon: Settings },
]

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardLayout navigation={navigation} title="Super Admin Portal">
      {children}
    </DashboardLayout>
  )
}
