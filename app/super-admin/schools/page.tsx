"use client"

import { Building2, Plus, Search, MoreVertical, Eye, Edit, Trash } from "lucide-react"
import Link from "next/link"

export default function SchoolsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Schools Management</h1>
          <p className="text-slate-600 mt-1">Manage all schools in the system</p>
        </div>
        <Link
          href="/super-admin/schools/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add New School
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search schools..."
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
          <select className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
            <option>All Status</option>
            <option>Active</option>
            <option>Trial</option>
            <option>Inactive</option>
          </select>
          <select className="px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
            <option>All Locations</option>
            <option>Mumbai</option>
            <option>Delhi</option>
            <option>Bangalore</option>
          </select>
        </div>
      </div>

      {/* Schools Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SchoolCard 
          name="Greenwood International School"
          code="GWS001"
          location="Mumbai, Maharashtra"
          status="active"
          students={1245}
          teachers={78}
          branches={3}
        />
        <SchoolCard 
          name="St. Mary's Academy"
          code="SMA002"
          location="Delhi, NCR"
          status="active"
          students={892}
          teachers={56}
          branches={2}
        />
        <SchoolCard 
          name="Tech Valley School"
          code="TVS003"
          location="Bangalore, Karnataka"
          status="trial"
          students={456}
          teachers={34}
          branches={1}
        />
        <SchoolCard 
          name="Riverside Public School"
          code="RPS004"
          location="Pune, Maharashtra"
          status="inactive"
          students={0}
          teachers={0}
          branches={1}
        />
      </div>
    </div>
  )
}

function SchoolCard({
  name,
  code,
  location,
  status,
  students,
  teachers,
  branches
}: {
  name: string
  code: string
  location: string
  status: 'active' | 'trial' | 'inactive'
  students: number
  teachers: number
  branches: number
}) {
  const statusColors = {
    active: 'bg-green-100 text-green-700',
    trial: 'bg-blue-100 text-blue-700',
    inactive: 'bg-slate-100 text-slate-700'
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <Building2 className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{name}</h3>
            <p className="text-sm text-slate-500">{code}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <MoreVertical className="w-4 h-4 text-slate-600" />
          </button>
        </div>
      </div>

      <p className="text-sm text-slate-600 mb-4 flex items-center gap-2">
        <span>📍</span> {location}
      </p>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <p className="text-2xl font-bold text-slate-900">{students}</p>
          <p className="text-xs text-slate-500">Students</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-900">{teachers}</p>
          <p className="text-xs text-slate-500">Teachers</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-900">{branches}</p>
          <p className="text-xs text-slate-500">Branches</p>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="flex-1 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center gap-2 text-sm font-medium">
          <Eye className="w-4 h-4" />
          View
        </button>
        <button className="flex-1 px-4 py-2 bg-slate-50 text-slate-700 rounded-lg hover:bg-slate-100 transition-colors flex items-center justify-center gap-2 text-sm font-medium">
          <Edit className="w-4 h-4" />
          Edit
        </button>
      </div>
    </div>
  )
}
