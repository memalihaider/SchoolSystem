"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DashboardLayout from "@/components/DashboardLayout"
import {
  Settings as SettingsIcon,
  User,
  Shield,
  Bell,
  Database,
  Palette,
  Globe,
  Key,
  Mail,
  Calendar,
  DollarSign,
  BookOpen,
  Users,
  Building,
  Save,
  Eye,
  EyeOff,
  ToggleLeft,
  ToggleRight,
  Check,
  X,
  AlertTriangle,
  Info
} from "lucide-react"

const navigation = [
  { name: 'Dashboard', href: '/admin', icon: SettingsIcon },
  { name: 'Admissions', href: '/admin/admissions', icon: Users },
  { name: 'Students', href: '/admin/students', icon: Users },
  { name: 'Timetable', href: '/admin/timetable', icon: Calendar },
  { name: 'Fees', href: '/admin/fees', icon: DollarSign },
  { name: 'Reports', href: '/admin/reports', icon: BookOpen },
  { name: 'Settings', href: '/admin/settings', icon: SettingsIcon },
]

const settingCategories = [
  {
    id: 'general',
    name: 'General Settings',
    icon: SettingsIcon,
    color: 'bg-blue-500',
    description: 'Basic school information and configuration'
  },
  {
    id: 'users',
    name: 'User Management',
    icon: User,
    color: 'bg-green-500',
    description: 'User roles, permissions, and access control'
  },
  {
    id: 'academic',
    name: 'Academic Settings',
    icon: BookOpen,
    color: 'bg-purple-500',
    description: 'Academic year, grades, and curriculum settings'
  },
  {
    id: 'financial',
    name: 'Financial Settings',
    icon: DollarSign,
    color: 'bg-yellow-500',
    description: 'Fee structures, payment methods, and financial policies'
  },
  {
    id: 'notifications',
    name: 'Notifications',
    icon: Bell,
    color: 'bg-red-500',
    description: 'Email, SMS, and system notification preferences'
  },
  {
    id: 'security',
    name: 'Security & Privacy',
    icon: Shield,
    color: 'bg-indigo-500',
    description: 'Security policies, data protection, and privacy settings'
  },
  {
    id: 'system',
    name: 'System Settings',
    icon: Database,
    color: 'bg-gray-500',
    description: 'Database, backups, and system maintenance'
  },
  {
    id: 'appearance',
    name: 'Appearance',
    icon: Palette,
    color: 'bg-pink-500',
    description: 'Theme, branding, and UI customization'
  }
]

export default function AdminSettings() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [activeCategory, setActiveCategory] = useState('general')
  const [settings, setSettings] = useState({
    // General Settings
    schoolName: 'Springfield International School',
    schoolAddress: '123 Education Street, Springfield, ST 12345',
    schoolPhone: '+1 (555) 123-4567',
    schoolEmail: 'info@springfield.edu',
    schoolWebsite: 'https://www.springfield.edu',
    academicYear: '2024-2025',
    timezone: 'America/New_York',

    // User Management
    defaultPassword: 'Welcome123!',
    passwordExpiry: 90,
    sessionTimeout: 30,
    twoFactorAuth: true,
    autoLock: true,

    // Academic Settings
    gradingScale: 'A-F',
    attendanceThreshold: 75,
    maxClassSize: 30,
    academicCalendar: 'Semester',
    reportCardFormat: 'Standard',

    // Financial Settings
    currency: 'USD',
    taxRate: 8.25,
    lateFeeRate: 1.5,
    paymentGateway: 'Stripe',
    autoReminders: true,

    // Notifications
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    reminderFrequency: 'Weekly',
    emergencyAlerts: true,

    // Security
    dataRetention: 7,
    backupFrequency: 'Daily',
    encryptionEnabled: true,
    auditLogging: true,
    ipWhitelist: false,

    // System
    maintenanceMode: false,
    debugMode: false,
    cacheEnabled: true,
    apiRateLimit: 1000,

    // Appearance
    theme: 'Light',
    primaryColor: '#3B82F6',
    logoUrl: '/logo.png',
    faviconUrl: '/favicon.ico'
  })

  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.push("/login")
      return
    }
    if (session.user?.role !== 'ADMIN') {
      router.push("/dashboard")
    }
  }, [session, status, router])

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const handleSave = () => {
    // In a real app, this would save to backend
    console.log('Saving settings:', settings)
    // Show success message
  }

  if (status === "loading" || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <DashboardLayout navigation={navigation} userRole="Admin" title="Admin Portal">
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Administrative Settings</h1>
            <p className="text-gray-500 mt-1">Configure system settings and preferences</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
              <Eye className="h-4 w-4 mr-2" />
              Preview Changes
            </button>
            <button
              onClick={handleSave}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </button>
          </div>
        </div>

        {/* Settings Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {settingCategories.map((category) => {
            const Icon = category.icon
            const isActive = activeCategory === category.id

            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  isActive
                    ? 'border-blue-500 bg-blue-50 shadow-md'
                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                }`}
              >
                <div className={`p-2 rounded-lg w-fit mb-3 ${category.color}`}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <h3 className={`font-medium mb-1 ${isActive ? 'text-blue-900' : 'text-gray-900'}`}>
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500">{category.description}</p>
              </button>
            )
          })}
        </div>

        {/* Settings Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              {settingCategories.find(cat => cat.id === activeCategory)?.name}
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              {settingCategories.find(cat => cat.id === activeCategory)?.description}
            </p>
          </div>

          <div className="p-6">
            {activeCategory === 'general' && <GeneralSettings settings={settings} onChange={handleSettingChange} />}
            {activeCategory === 'users' && <UserSettings settings={settings} onChange={handleSettingChange} />}
            {activeCategory === 'academic' && <AcademicSettings settings={settings} onChange={handleSettingChange} />}
            {activeCategory === 'financial' && <FinancialSettings settings={settings} onChange={handleSettingChange} />}
            {activeCategory === 'notifications' && <NotificationSettings settings={settings} onChange={handleSettingChange} />}
            {activeCategory === 'security' && <SecuritySettings settings={settings} onChange={handleSettingChange} />}
            {activeCategory === 'system' && <SystemSettings settings={settings} onChange={handleSettingChange} />}
            {activeCategory === 'appearance' && <AppearanceSettings settings={settings} onChange={handleSettingChange} />}
          </div>
        </div>

        {/* Save Status */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center">
            <Info className="h-5 w-5 text-blue-400 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-blue-800">Unsaved Changes</h3>
              <p className="text-sm text-blue-700 mt-1">
                You have unsaved changes. Click "Save Changes" to apply your settings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

function GeneralSettings({ settings, onChange }: { settings: any; onChange: (key: string, value: any) => void }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">School Name</label>
          <input
            type="text"
            value={settings.schoolName}
            onChange={(e) => onChange('schoolName', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Academic Year</label>
          <input
            type="text"
            value={settings.academicYear}
            onChange={(e) => onChange('academicYear', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">School Address</label>
        <textarea
          value={settings.schoolAddress}
          onChange={(e) => onChange('schoolAddress', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
          <input
            type="tel"
            value={settings.schoolPhone}
            onChange={(e) => onChange('schoolPhone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input
            type="email"
            value={settings.schoolEmail}
            onChange={(e) => onChange('schoolEmail', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
          <input
            type="url"
            value={settings.schoolWebsite}
            onChange={(e) => onChange('schoolWebsite', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
        <select
          value={settings.timezone}
          onChange={(e) => onChange('timezone', e.target.value)}
          className="w-full md:w-64 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="America/New_York">Eastern Time (ET)</option>
          <option value="America/Chicago">Central Time (CT)</option>
          <option value="America/Denver">Mountain Time (MT)</option>
          <option value="America/Los_Angeles">Pacific Time (PT)</option>
          <option value="UTC">UTC</option>
        </select>
      </div>
    </div>
  )
}

function UserSettings({ settings, onChange }: { settings: any; onChange: (key: string, value: any) => void }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Default Password</label>
          <div className="relative">
            <input
              type="password"
              value={settings.defaultPassword}
              onChange={(e) => onChange('defaultPassword', e.target.value)}
              className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button className="absolute inset-y-0 right-0 pr-3 flex items-center">
              <Eye className="h-4 w-4 text-gray-400" />
            </button>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Password Expiry (days)</label>
          <input
            type="number"
            value={settings.passwordExpiry}
            onChange={(e) => onChange('passwordExpiry', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Session Timeout (minutes)</label>
          <input
            type="number"
            value={settings.sessionTimeout}
            onChange={(e) => onChange('sessionTimeout', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Two-Factor Authentication</label>
            <p className="text-sm text-gray-500">Require 2FA for all admin accounts</p>
          </div>
          <ToggleSwitch
            enabled={settings.twoFactorAuth}
            onChange={(enabled) => onChange('twoFactorAuth', enabled)}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Auto Lock Inactive Sessions</label>
          <p className="text-sm text-gray-500">Automatically lock sessions after timeout</p>
        </div>
        <ToggleSwitch
          enabled={settings.autoLock}
          onChange={(enabled) => onChange('autoLock', enabled)}
        />
      </div>
    </div>
  )
}

function AcademicSettings({ settings, onChange }: { settings: any; onChange: (key: string, value: any) => void }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Grading Scale</label>
          <select
            value={settings.gradingScale}
            onChange={(e) => onChange('gradingScale', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="A-F">A-F Scale</option>
            <option value="4.0">4.0 Scale</option>
            <option value="Percentage">Percentage</option>
            <option value="Custom">Custom Scale</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Attendance Threshold (%)</label>
          <input
            type="number"
            value={settings.attendanceThreshold}
            onChange={(e) => onChange('attendanceThreshold', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Maximum Class Size</label>
          <input
            type="number"
            value={settings.maxClassSize}
            onChange={(e) => onChange('maxClassSize', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Academic Calendar</label>
          <select
            value={settings.academicCalendar}
            onChange={(e) => onChange('academicCalendar', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Semester">Semester System</option>
            <option value="Quarter">Quarter System</option>
            <option value="Trimester">Trimester System</option>
            <option value="Year-round">Year-round</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Report Card Format</label>
        <select
          value={settings.reportCardFormat}
          onChange={(e) => onChange('reportCardFormat', e.target.value)}
          className="w-full md:w-64 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="Standard">Standard Format</option>
          <option value="Detailed">Detailed Format</option>
          <option value="Simple">Simple Format</option>
          <option value="Custom">Custom Template</option>
        </select>
      </div>
    </div>
  )
}

function FinancialSettings({ settings, onChange }: { settings: any; onChange: (key: string, value: any) => void }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
          <select
            value={settings.currency}
            onChange={(e) => onChange('currency', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="CAD">CAD (C$)</option>
            <option value="AUD">AUD (A$)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Tax Rate (%)</label>
          <input
            type="number"
            step="0.01"
            value={settings.taxRate}
            onChange={(e) => onChange('taxRate', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Late Fee Rate (%)</label>
          <input
            type="number"
            step="0.01"
            value={settings.lateFeeRate}
            onChange={(e) => onChange('lateFeeRate', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Payment Gateway</label>
          <select
            value={settings.paymentGateway}
            onChange={(e) => onChange('paymentGateway', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Stripe">Stripe</option>
            <option value="PayPal">PayPal</option>
            <option value="Square">Square</option>
            <option value="Authorize.net">Authorize.net</option>
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Automatic Payment Reminders</label>
          <p className="text-sm text-gray-500">Send automated reminders for overdue payments</p>
        </div>
        <ToggleSwitch
          enabled={settings.autoReminders}
          onChange={(enabled) => onChange('autoReminders', enabled)}
        />
      </div>
    </div>
  )
}

function NotificationSettings({ settings, onChange }: { settings: any; onChange: (key: string, value: any) => void }) {
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Notifications</label>
            <p className="text-sm text-gray-500">Send notifications via email</p>
          </div>
          <ToggleSwitch
            enabled={settings.emailNotifications}
            onChange={(enabled) => onChange('emailNotifications', enabled)}
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">SMS Notifications</label>
            <p className="text-sm text-gray-500">Send notifications via SMS (additional charges may apply)</p>
          </div>
          <ToggleSwitch
            enabled={settings.smsNotifications}
            onChange={(enabled) => onChange('smsNotifications', enabled)}
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Push Notifications</label>
            <p className="text-sm text-gray-500">Send push notifications to mobile devices</p>
          </div>
          <ToggleSwitch
            enabled={settings.pushNotifications}
            onChange={(enabled) => onChange('pushNotifications', enabled)}
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Alerts</label>
            <p className="text-sm text-gray-500">Send critical alerts to all users</p>
          </div>
          <ToggleSwitch
            enabled={settings.emergencyAlerts}
            onChange={(enabled) => onChange('emergencyAlerts', enabled)}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Reminder Frequency</label>
        <select
          value={settings.reminderFrequency}
          onChange={(e) => onChange('reminderFrequency', e.target.value)}
          className="w-full md:w-64 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="Daily">Daily</option>
          <option value="Weekly">Weekly</option>
          <option value="Bi-weekly">Bi-weekly</option>
          <option value="Monthly">Monthly</option>
        </select>
      </div>
    </div>
  )
}

function SecuritySettings({ settings, onChange }: { settings: any; onChange: (key: string, value: any) => void }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Data Retention (years)</label>
          <input
            type="number"
            value={settings.dataRetention}
            onChange={(e) => onChange('dataRetention', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Backup Frequency</label>
          <select
            value={settings.backupFrequency}
            onChange={(e) => onChange('backupFrequency', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Hourly">Hourly</option>
            <option value="Daily">Daily</option>
            <option value="Weekly">Weekly</option>
            <option value="Monthly">Monthly</option>
          </select>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Data Encryption</label>
            <p className="text-sm text-gray-500">Encrypt sensitive data at rest and in transit</p>
          </div>
          <ToggleSwitch
            enabled={settings.encryptionEnabled}
            onChange={(enabled) => onChange('encryptionEnabled', enabled)}
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Audit Logging</label>
            <p className="text-sm text-gray-500">Log all user actions for security auditing</p>
          </div>
          <ToggleSwitch
            enabled={settings.auditLogging}
            onChange={(enabled) => onChange('auditLogging', enabled)}
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">IP Whitelist</label>
            <p className="text-sm text-gray-500">Restrict access to specific IP addresses</p>
          </div>
          <ToggleSwitch
            enabled={settings.ipWhitelist}
            onChange={(enabled) => onChange('ipWhitelist', enabled)}
          />
        </div>
      </div>
    </div>
  )
}

function SystemSettings({ settings, onChange }: { settings: any; onChange: (key: string, value: any) => void }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">API Rate Limit (requests/minute)</label>
          <input
            type="number"
            value={settings.apiRateLimit}
            onChange={(e) => onChange('apiRateLimit', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance Mode</label>
            <p className="text-sm text-gray-500">Put system in maintenance mode</p>
          </div>
          <ToggleSwitch
            enabled={settings.maintenanceMode}
            onChange={(enabled) => onChange('maintenanceMode', enabled)}
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Debug Mode</label>
            <p className="text-sm text-gray-500">Enable detailed logging and error reporting</p>
          </div>
          <ToggleSwitch
            enabled={settings.debugMode}
            onChange={(enabled) => onChange('debugMode', enabled)}
          />
        </div>

        <div className="flex items-center justify-between">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cache Enabled</label>
            <p className="text-sm text-gray-500">Enable caching for improved performance</p>
          </div>
          <ToggleSwitch
            enabled={settings.cacheEnabled}
            onChange={(enabled) => onChange('cacheEnabled', enabled)}
          />
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-center">
          <AlertTriangle className="h-5 w-5 text-yellow-400 mr-3" />
          <div>
            <h3 className="text-sm font-medium text-yellow-800">System Maintenance</h3>
            <p className="text-sm text-yellow-700 mt-1">
              Changes to system settings may require a system restart. Contact technical support if needed.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function AppearanceSettings({ settings, onChange }: { settings: any; onChange: (key: string, value: any) => void }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
          <select
            value={settings.theme}
            onChange={(e) => onChange('theme', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Light">Light</option>
            <option value="Dark">Dark</option>
            <option value="Auto">Auto (System)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Primary Color</label>
          <div className="flex items-center space-x-3">
            <input
              type="color"
              value={settings.primaryColor}
              onChange={(e) => onChange('primaryColor', e.target.value)}
              className="w-12 h-10 border border-gray-300 rounded cursor-pointer"
            />
            <input
              type="text"
              value={settings.primaryColor}
              onChange={(e) => onChange('primaryColor', e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Logo URL</label>
          <input
            type="url"
            value={settings.logoUrl}
            onChange={(e) => onChange('logoUrl', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Favicon URL</label>
          <input
            type="url"
            value={settings.faviconUrl}
            onChange={(e) => onChange('faviconUrl', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center">
          <Info className="h-5 w-5 text-blue-400 mr-3" />
          <div>
            <h3 className="text-sm font-medium text-blue-800">Preview Changes</h3>
            <p className="text-sm text-blue-700 mt-1">
              Use the "Preview Changes" button to see how your appearance settings will look before saving.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function ToggleSwitch({ enabled, onChange }: { enabled: boolean; onChange: (enabled: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        enabled ? 'bg-blue-600' : 'bg-gray-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  )
}