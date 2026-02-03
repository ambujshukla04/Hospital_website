# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment
Copy `.env.example` to `.env` and update:
```bash
cp .env.example .env
```

For quick local testing, the default MongoDB local connection will work:
```env
DATABASE_URL="mongodb://localhost:27017/caremedplus"
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"
```

### 3. Generate Prisma Client
```bash
npx prisma generate
```

### 4. Start Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📝 Test Accounts

Create these accounts to test:

**Doctor Account:**
- Name: Dr. Sarah Johnson
- Email: doctor@caremedplus.com
- Password: doctor123
- Role: Doctor

**Patient Account:**
- Name: John Doe
- Email: patient@caremedplus.com
- Password: patient123
- Role: Patient

## 🎯 Quick Test Flow

1. Register a doctor account
2. Register a patient account
3. Login as patient → Book appointment
4. Login as doctor → Confirm appointment
5. Check status updates

## 📚 Full Documentation

- [README.md](./README.md) - Complete setup guide
- [DEPLOYMENT.md](./.gemini/antigravity/brain/d4c6813a-be8d-4bc4-b45d-e540ec5f3da7/DEPLOYMENT.md) - Production deployment

## ⚡ Tech Stack

- Next.js 14 + React + TypeScript
- MongoDB + Prisma ORM
- NextAuth.js + bcrypt
- Tailwind CSS

---

**Built for portfolio, placements, and production use** 🚀
