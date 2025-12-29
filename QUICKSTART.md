# Quick Start Guide

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- npm or yarn package manager

## Installation Steps

### 1. Clone and Install

```bash
cd schoolsystem
npm install
```

### 2. Configure Environment

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and update the following:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/schoolsystem"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-random-secret-here"
```

To generate a secure NextAuth secret:

```bash
openssl rand -base64 32
```

### 3. Setup Database

Generate Prisma Client:

```bash
npx prisma generate
```

Push the schema to your database:

```bash
npx prisma db push
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Initial Setup

### Create First Super Admin (via Prisma Studio)

```bash
npx prisma studio
```

This will open Prisma Studio at http://localhost:5555

1. Go to the `User` table
2. Click "Add record"
3. Fill in:
   - email: admin@school.com
   - password: (use bcrypt hash - see below)
   - role: SUPER_ADMIN
   - status: ACTIVE
   - firstName: Admin
   - lastName: User

To generate a password hash:

```javascript
// Run in Node.js console or create a script
const bcrypt = require('bcryptjs');
const hash = await bcrypt.hash('admin123', 12);
console.log(hash);
```

Or use this pre-hashed password for "admin123":
```
$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5WXb8HN.6p8li
```

### Access the System

1. Go to http://localhost:3000/login
2. Login with:
   - Email: admin@school.com
   - Password: admin123
3. You'll be redirected to the Super Admin portal

## Database Management

### View Database

```bash
npx prisma studio
```

### Reset Database

```bash
npx prisma db push --force-reset
```

### Generate SQL Migration

```bash
npx prisma migrate dev --name init
```

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Generate Prisma client
npx prisma generate

# Open Prisma Studio
npx prisma studio
```

## Troubleshooting

### Database Connection Issues

- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Ensure database exists
- Check firewall/network settings

### Prisma Client Not Generated

```bash
npx prisma generate
```

### Port Already in Use

Change port in package.json:

```json
"dev": "next dev -p 3001"
```

## Project Structure

```
schoolsystem/
├── app/              # Next.js app directory
├── components/       # React components
├── lib/              # Utility functions
├── prisma/           # Database schema
├── public/           # Static files
└── types/            # TypeScript types
```

## Features Overview

### Implemented ✅

- Public landing page
- Authentication system
- Role-based access control
- Super Admin Portal
- Teacher Portal
- Student Portal
- School management
- Dashboard layouts

### Coming Soon 🚧

- Principal Portal
- Admin Portal
- Parent Portal
- Finance Portal
- HR Portal
- Attendance management
- Examination system
- Fee collection
- Communication center

## Support

For issues or questions:
- Check documentation
- Review schema in `prisma/schema.prisma`
- Consult README.md

## Security Notes

- Never commit .env file
- Change default passwords immediately
- Use strong NEXTAUTH_SECRET
- Enable HTTPS in production
- Regular database backups recommended
