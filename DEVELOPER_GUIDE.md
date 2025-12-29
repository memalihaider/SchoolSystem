# 🛠️ Developer Guide - Extending the ESMS

## Adding a New Portal

### Example: Creating the Parent Portal

#### 1. Create Portal Layout

**File:** `app/parent/layout.tsx`

```typescript
"use client"

import DashboardLayout from "@/components/DashboardLayout"
import { 
  LayoutDashboard, 
  User, 
  Calendar, 
  DollarSign,
  MessageSquare,
  FileText
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/parent", icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: "My Children", href: "/parent/children", icon: <User className="w-5 h-5" /> },
  { name: "Attendance", href: "/parent/attendance", icon: <Calendar className="w-5 h-5" /> },
  { name: "Fees", href: "/parent/fees", icon: <DollarSign className="w-5 h-5" /> },
  { name: "Messages", href: "/parent/messages", icon: <MessageSquare className="w-5 h-5" /> },
  { name: "Reports", href: "/parent/reports", icon: <FileText className="w-5 h-5" /> },
]

export default function ParentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <DashboardLayout navigation={navigation} title="Parent Portal">
      {children}
    </DashboardLayout>
  )
}
```

#### 2. Create Dashboard Page

**File:** `app/parent/page.tsx`

```typescript
"use client"

import { User, TrendingUp, Calendar, CheckCircle } from "lucide-react"

export default function ParentDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Welcome, Parent!</h1>
        <p className="text-slate-600 mt-1">Monitor your child's progress</p>
      </div>

      {/* Add your dashboard content here */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Stats cards */}
      </div>
    </div>
  )
}
```

#### 3. Update Middleware

Ensure role routing in `middleware.ts`:

```typescript
const roleRoutes: Record<string, string> = {
  // ... existing routes
  PARENT: '/parent',
}
```

---

## Creating API Endpoints

### Example: Student Attendance API

**File:** `app/api/students/[id]/attendance/route.ts`

```typescript
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/app/api/auth/[...nextauth]/route'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await auth()
  
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const attendance = await prisma.attendanceRecord.findMany({
      where: {
        studentId: params.id
      },
      include: {
        attendance: {
          include: {
            class: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 30
    })

    return NextResponse.json(attendance)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch attendance' },
      { status: 500 }
    )
  }
}
```

---

## Adding New Database Models

### Example: Adding a Library Model

**File:** `prisma/schema.prisma`

```prisma
model Book {
  id            String   @id @default(cuid())
  isbn          String   @unique
  title         String
  author        String
  publisher     String?
  category      String
  totalCopies   Int
  availableCopies Int
  
  schoolId      String
  school        School   @relation(fields: [schoolId], references: [id])
  
  borrowRecords BorrowRecord[]
  
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
  
  @@index([schoolId])
  @@index([isbn])
}

model BorrowRecord {
  id            String    @id @default(cuid())
  bookId        String
  book          Book      @relation(fields: [bookId], references: [id])
  
  studentId     String
  student       Student   @relation(fields: [studentId], references: [id])
  
  borrowDate    DateTime  @default(now())
  dueDate       DateTime
  returnDate    DateTime?
  status        String    // BORROWED, RETURNED, OVERDUE
  
  fine          Decimal?  @db.Decimal(10, 2)
  
  @@index([bookId])
  @@index([studentId])
  @@index([status])
}
```

After modifying schema:

```bash
npx prisma generate
npx prisma db push
```

---

## Creating Reusable Components

### Example: Stats Card Component

**File:** `components/StatsCard.tsx`

```typescript
import { ReactNode } from "react"

interface StatsCardProps {
  title: string
  value: string | number
  icon: ReactNode
  color: string
  change?: string
  trend?: 'up' | 'down'
}

export function StatsCard({ 
  title, 
  value, 
  icon, 
  color,
  change,
  trend 
}: StatsCardProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600">{title}</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{value}</p>
          {change && (
            <div className="flex items-center mt-2">
              <span className={`text-sm font-medium ${
                trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {change}
              </span>
            </div>
          )}
        </div>
        <div className={`${color} text-white p-3 rounded-lg`}>
          {icon}
        </div>
      </div>
    </div>
  )
}
```

Usage:

```typescript
import { StatsCard } from "@/components/StatsCard"
import { Users } from "lucide-react"

<StatsCard 
  title="Total Students"
  value="1,245"
  icon={<Users className="w-6 h-6" />}
  color="bg-blue-500"
  change="+12%"
  trend="up"
/>
```

---

## Implementing Form Handling

### Example: Create Student Form

**File:** `app/admin/students/new/page.tsx`

```typescript
"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

const studentSchema = z.object({
  firstName: z.string().min(2, "First name required"),
  lastName: z.string().min(2, "Last name required"),
  email: z.string().email("Invalid email"),
  dateOfBirth: z.string(),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]),
  classId: z.string(),
  admissionNumber: z.string(),
})

type StudentForm = z.infer<typeof studentSchema>

export default function NewStudentPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<StudentForm>({
    resolver: zodResolver(studentSchema)
  })

  const onSubmit = async (data: StudentForm) => {
    try {
      const response = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      
      if (response.ok) {
        // Handle success
      }
    } catch (error) {
      // Handle error
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-700">
          First Name
        </label>
        <input
          {...register("firstName")}
          className="mt-1 block w-full rounded-md border-slate-300"
        />
        {errors.firstName && (
          <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
        )}
      </div>
      
      {/* Add more fields */}
      
      <button type="submit" className="btn-primary">
        Create Student
      </button>
    </form>
  )
}
```

---

## Adding Charts and Analytics

### Example: Attendance Chart

```typescript
"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { month: 'Jan', attendance: 94 },
  { month: 'Feb', attendance: 92 },
  { month: 'Mar', attendance: 96 },
  // ...
]

export function AttendanceChart() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <h3 className="text-lg font-semibold mb-4">Attendance Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="attendance" stroke="#3b82f6" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
```

---

## Database Query Patterns

### Example: Complex Queries

```typescript
// Get students with their attendance percentage
const studentsWithAttendance = await prisma.student.findMany({
  where: {
    classId: classId
  },
  include: {
    attendances: {
      where: {
        attendance: {
          date: {
            gte: startDate,
            lte: endDate
          }
        }
      }
    },
    class: true,
    user: true
  }
})

// Calculate percentage for each student
const studentsData = studentsWithAttendance.map(student => {
  const totalDays = 30 // or calculate from date range
  const presentDays = student.attendances.filter(
    a => a.status === 'PRESENT'
  ).length
  
  return {
    id: student.id,
    name: `${student.user.firstName} ${student.user.lastName}`,
    attendancePercentage: (presentDays / totalDays) * 100
  }
})
```

---

## Authentication Helpers

### Example: Server Component Auth Check

```typescript
import { auth } from '@/app/api/auth/[...nextauth]/route'
import { redirect } from 'next/navigation'

export default async function ProtectedPage() {
  const session = await auth()
  
  if (!session) {
    redirect('/login')
  }
  
  // Check specific role
  if (session.user.role !== 'TEACHER') {
    redirect('/dashboard')
  }
  
  return (
    <div>
      <h1>Welcome, {session.user.name}</h1>
    </div>
  )
}
```

### Example: Client Component Auth

```typescript
"use client"

import { useSession } from "next-auth/react"

export default function ClientComponent() {
  const { data: session, status } = useSession()
  
  if (status === "loading") {
    return <div>Loading...</div>
  }
  
  if (!session) {
    return <div>Please login</div>
  }
  
  return (
    <div>
      <p>Logged in as: {session.user.email}</p>
    </div>
  )
}
```

---

## Error Handling Patterns

### Example: API Error Handling

```typescript
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    // Validate data
    const validated = schema.parse(data)
    
    // Perform operation
    const result = await prisma.student.create({
      data: validated
    })
    
    return NextResponse.json(result, { status: 201 })
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }
    
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Record already exists' },
        { status: 409 }
      )
    }
    
    console.error('Unexpected error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
```

---

## Testing Examples

### Example: API Route Test

```typescript
// __tests__/api/students.test.ts
import { POST } from '@/app/api/students/route'
import { NextRequest } from 'next/server'

describe('POST /api/students', () => {
  it('creates a new student', async () => {
    const request = new NextRequest('http://localhost/api/students', {
      method: 'POST',
      body: JSON.stringify({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com'
      })
    })
    
    const response = await POST(request)
    const data = await response.json()
    
    expect(response.status).toBe(201)
    expect(data.firstName).toBe('John')
  })
})
```

---

## Performance Optimization

### Example: Pagination

```typescript
export async function GET(request: NextRequest) {
  const url = new URL(request.url)
  const page = parseInt(url.searchParams.get('page') || '1')
  const limit = parseInt(url.searchParams.get('limit') || '20')
  const skip = (page - 1) * limit
  
  const [students, total] = await Promise.all([
    prisma.student.findMany({
      skip,
      take: limit,
      include: { user: true, class: true }
    }),
    prisma.student.count()
  ])
  
  return NextResponse.json({
    data: students,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit)
    }
  })
}
```

---

## Common Patterns

### Loading States

```typescript
"use client"

import { useState, useEffect } from 'react'

export default function DataList() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])
  
  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>
  
  return (
    <div>
      {data.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  )
}
```

---

## Best Practices

1. **Always validate input** - Use Zod for runtime validation
2. **Use TypeScript** - Leverage type safety
3. **Handle errors gracefully** - User-friendly error messages
4. **Optimize queries** - Use includes sparingly, index properly
5. **Secure API routes** - Always check authentication
6. **Test thoroughly** - Unit tests for critical paths
7. **Document code** - Clear comments for complex logic
8. **Use transactions** - For multi-step database operations
9. **Cache when appropriate** - Use React Query or SWR
10. **Mobile-first** - Design responsive from the start

---

## Useful Commands

```bash
# Development
npm run dev                    # Start dev server
npm run build                  # Build for production
npm start                      # Start production server

# Database
npx prisma studio              # Open database GUI
npx prisma generate            # Generate client
npx prisma db push             # Push schema changes
npx prisma migrate dev         # Create migration
npx prisma db seed             # Seed database

# Testing
npm test                       # Run tests
npm run test:watch             # Watch mode
npm run test:coverage          # Coverage report

# Code Quality
npm run lint                   # Run ESLint
npm run format                 # Format with Prettier
npm run type-check             # TypeScript check
```

---

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Documentation](https://next-auth.js.org)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Hook Form](https://react-hook-form.com)
- [Zod Documentation](https://zod.dev)

---

**Happy Coding! 🚀**
