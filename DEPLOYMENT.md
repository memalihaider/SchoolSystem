# 🚀 Deployment Guide

## Production Deployment Checklist

### Pre-Deployment

- [ ] All environment variables configured
- [ ] Database migrations completed
- [ ] Initial super admin user created
- [ ] SSL certificate obtained
- [ ] Domain name configured
- [ ] Email service configured (optional)
- [ ] SMS service configured (optional)
- [ ] File storage configured (optional)

---

## Option 1: Deploy to Vercel (Recommended)

### Why Vercel?
- Optimized for Next.js
- Auto-scaling
- Global CDN
- Free SSL
- Serverless functions
- Easy deployment

### Steps:

#### 1. Prepare Your Repository

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit"

# Push to GitHub
git remote add origin <your-repo-url>
git push -u origin main
```

#### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click "New Project"
4. Import your repository
5. Configure environment variables:
   - `DATABASE_URL`
   - `NEXTAUTH_URL` (your production URL)
   - `NEXTAUTH_SECRET`
6. Click "Deploy"

#### 3. Setup Database

For production database, use one of these:

**Option A: Vercel Postgres**
```bash
# Install Vercel Postgres
npm i @vercel/postgres
```

**Option B: Supabase**
1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Copy connection string
4. Add to Vercel environment variables

**Option C: Railway**
1. Go to [railway.app](https://railway.app)
2. Create PostgreSQL database
3. Copy connection string
4. Add to Vercel environment variables

#### 4. Run Migrations

```bash
# Using Vercel CLI
vercel env pull .env.production
npx prisma migrate deploy
```

Or run from Vercel deployment:
1. Go to your project settings
2. Add build command: `prisma migrate deploy && next build`

---

## Option 2: Deploy to AWS

### Prerequisites
- AWS account
- AWS CLI installed
- Basic AWS knowledge

### Architecture

```
┌─────────────────┐
│   Route 53      │ → DNS
└─────────────────┘
         │
┌─────────────────┐
│  CloudFront     │ → CDN
└─────────────────┘
         │
┌─────────────────┐
│   Amplify       │ → Next.js App
└─────────────────┘
         │
┌─────────────────┐
│   RDS           │ → PostgreSQL
└─────────────────┘
```

### Steps:

#### 1. Setup RDS Database

```bash
# Create RDS PostgreSQL instance
aws rds create-db-instance \
  --db-instance-identifier school-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --master-username admin \
  --master-user-password <password> \
  --allocated-storage 20
```

#### 2. Deploy with Amplify

1. Go to AWS Amplify Console
2. Connect your GitHub repository
3. Configure build settings:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
        - npx prisma generate
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

4. Add environment variables
5. Deploy

---

## Option 3: Self-Hosted (Ubuntu Server)

### Server Requirements
- Ubuntu 20.04 LTS or higher
- 2GB RAM minimum (4GB recommended)
- 20GB storage
- Node.js 18+
- PostgreSQL 14+
- Nginx

### Steps:

#### 1. Setup Server

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Install Nginx
sudo apt install nginx

# Install PM2
sudo npm install -g pm2
```

#### 2. Setup PostgreSQL

```bash
# Login to PostgreSQL
sudo -u postgres psql

# Create database and user
CREATE DATABASE schoolsystem;
CREATE USER schooladmin WITH ENCRYPTED PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE schoolsystem TO schooladmin;
\q
```

#### 3. Deploy Application

```bash
# Clone repository
git clone <your-repo-url>
cd schoolsystem

# Install dependencies
npm install

# Setup environment
cp .env.example .env
nano .env  # Edit with production values

# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate deploy

# Build application
npm run build

# Start with PM2
pm2 start npm --name "schoolsystem" -- start
pm2 save
pm2 startup
```

#### 4. Configure Nginx

```bash
sudo nano /etc/nginx/sites-available/schoolsystem
```

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/schoolsystem /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 5. Setup SSL with Let's Encrypt

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get SSL certificate
sudo certbot --nginx -d yourdomain.com

# Auto-renewal
sudo systemctl enable certbot.timer
```

---

## Environment Variables for Production

```env
# Database
DATABASE_URL="postgresql://user:password@host:5432/dbname?sslmode=require"

# Authentication
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="<generate-with-openssl-rand-base64-32>"

# Email (Optional)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="your-app-password"
SMTP_FROM="noreply@yourdomain.com"

# SMS (Optional - Twilio)
TWILIO_ACCOUNT_SID="your-account-sid"
TWILIO_AUTH_TOKEN="your-auth-token"
TWILIO_PHONE_NUMBER="+1234567890"

# File Storage (Optional - AWS S3)
AWS_ACCESS_KEY_ID="your-access-key"
AWS_SECRET_ACCESS_KEY="your-secret-key"
AWS_REGION="us-east-1"
AWS_BUCKET_NAME="school-uploads"

# Analytics (Optional)
GOOGLE_ANALYTICS_ID="G-XXXXXXXXXX"

# Monitoring (Optional)
SENTRY_DSN="your-sentry-dsn"
```

---

## Post-Deployment Tasks

### 1. Create Initial Super Admin

Using Prisma Studio:

```bash
npx prisma studio
```

Or via SQL:

```sql
-- Generate password hash first (bcrypt "admin123")
-- Hash: $2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5WXb8HN.6p8li

INSERT INTO "User" (
  id,
  email,
  password,
  role,
  status,
  "firstName",
  "lastName",
  "createdAt",
  "updatedAt"
) VALUES (
  'admin-001',
  'admin@yourschool.com',
  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5WXb8HN.6p8li',
  'SUPER_ADMIN',
  'ACTIVE',
  'System',
  'Administrator',
  NOW(),
  NOW()
);
```

### 2. Configure Email Service

For Gmail:
1. Enable 2-factor authentication
2. Generate app password
3. Use in SMTP_PASSWORD

For SendGrid:
1. Create account
2. Verify domain
3. Get API key

### 3. Setup Monitoring

**Vercel Analytics:**
```bash
npm i @vercel/analytics
```

**Sentry:**
```bash
npm i @sentry/nextjs
npx @sentry/wizard -i nextjs
```

### 4. Configure Backups

**Automated Database Backups:**

```bash
# Create backup script
cat > /home/ubuntu/backup-db.sh << 'EOF'
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -U schooladmin schoolsystem > /backups/db_$DATE.sql
# Upload to S3 (optional)
aws s3 cp /backups/db_$DATE.sql s3://your-bucket/backups/
# Delete old backups (keep last 30 days)
find /backups -type f -mtime +30 -delete
EOF

# Make executable
chmod +x /home/ubuntu/backup-db.sh

# Add to crontab (daily at 2 AM)
crontab -e
# Add: 0 2 * * * /home/ubuntu/backup-db.sh
```

### 5. Security Hardening

```bash
# Setup firewall
sudo ufw allow ssh
sudo ufw allow http
sudo ufw allow https
sudo ufw enable

# Disable root login
sudo nano /etc/ssh/sshd_config
# Set: PermitRootLogin no
sudo systemctl restart sshd

# Setup fail2ban
sudo apt install fail2ban
sudo systemctl enable fail2ban
```

---

## Performance Optimization

### 1. Enable Caching

```typescript
// next.config.ts
const nextConfig = {
  images: {
    domains: ['your-cdn.com'],
  },
  headers: async () => [
    {
      source: '/static/:path*',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ],
}
```

### 2. Database Connection Pooling

```typescript
// lib/prisma.ts
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: ['error'],
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
})

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
```

### 3. Enable Compression

```bash
# In Nginx config
gzip on;
gzip_vary on;
gzip_min_length 10240;
gzip_proxied any;
gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;
```

---

## Monitoring & Logging

### Application Logs

```bash
# View PM2 logs
pm2 logs

# View Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### Database Monitoring

```sql
-- Check active connections
SELECT count(*) FROM pg_stat_activity;

-- Check slow queries
SELECT pid, now() - query_start as duration, query 
FROM pg_stat_activity 
WHERE state = 'active' 
ORDER BY duration DESC;
```

---

## Troubleshooting

### Common Issues

**Database Connection Failed:**
```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Check connection
psql -U schooladmin -d schoolsystem -h localhost
```

**Application Not Starting:**
```bash
# Check PM2 status
pm2 status

# View logs
pm2 logs schoolsystem

# Restart application
pm2 restart schoolsystem
```

**Nginx Issues:**
```bash
# Test configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

---

## Maintenance

### Regular Tasks

**Daily:**
- Monitor error logs
- Check disk space
- Review user activity

**Weekly:**
- Database backup verification
- Performance review
- Security updates

**Monthly:**
- Full system backup
- Dependency updates
- Security audit

### Updates

```bash
# Pull latest code
git pull origin main

# Install dependencies
npm install

# Run migrations
npx prisma migrate deploy

# Rebuild
npm run build

# Restart
pm2 restart schoolsystem
```

---

## Support Resources

- [Next.js Deployment](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [Prisma Deploy](https://www.prisma.io/docs/guides/deployment)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

---

**Deployment Status:** Ready for production with proper configuration

*Last Updated: December 28, 2025*
