# CareMed+ Healthcare Platform

A production-ready full-stack healthcare web application built with Next.js, featuring authentication, role-based access control, and appointment management.






<img width="1920" height="1080" alt="Screenshot (209)" src="https://github.com/user-attachments/assets/1276c2f8-0348-44c3-8d02-b8c35b6d528e" />
<img width="1920" height="1080" alt="Screenshot (210)" src="https://github.com/user-attachments/assets/2770129a-8eec-4e38-a662-d0fd63f37915" />
<img width="1920" height="1080" alt="Screenshot (212)" src="https://github.com/user-attachments/assets/4605bb7c-fbf6-4b23-8544-b116ed8eb9ca" />
<img width="1920" height="1080" alt="Screenshot (211)" src="https://github.com/user-attachments/assets/c8260d4a-d12d-42be-bb43-75f34e9286bc" />







## 🚀 Features

- **Authentication & Authorization**
  - NextAuth.js with JWT sessions
  - Secure password hashing with bcrypt
  - Role-based access (Patient & Doctor)
  - Protected routes with middleware

- **Patient Features**
  - Book appointments with doctors
  - View appointment history
  - Real-time appointment status updates

- **Doctor Features**
  - View assigned appointments
  - Update appointment status (Confirm/Complete/Cancel)
  - Patient management dashboard
  - Statistics overview

- **Technical Highlights**
  - MongoDB database with Prisma ORM
  - Server-side rendering with Next.js 14 App Router
  - Responsive design with Tailwind CSS
  - RESTful API routes
  - TypeScript for type safety

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Prisma ORM
- **Authentication**: NextAuth.js
- **Deployment**: Vercel-ready

## 📋 Prerequisites

- Node.js 18+ installed
- MongoDB database (local or cloud)
- npm or yarn package manager

## ⚙️ Installation

1. **Clone the repository**
   ```bash
   cd caremedplus
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Database Configuration
   DATABASE_URL="mongodb://localhost:27017/caremedplus"
   # Or use MongoDB Atlas:
   # DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/caremedplus?retryWrites=true&w=majority"

   # NextAuth Configuration
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   ```

   Generate a secure secret:
   ```bash
   openssl rand -base64 32
   ```

4. **Generate Prisma Client**
   ```bash
   npx prisma generate
   ```

5. **Push database schema**
   ```bash
   npx prisma db push
   ```

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Production Build
```bash
npm run build
npm start
```

## 📱 Usage

### For Patients
1. Register as a Patient
2. Login with your credentials
3. Browse available doctors
4. Book appointments
5. Track appointment status

### For Doctors
1. Register as a Doctor
2. Login with your credentials
3. View patient appointments
4. Confirm/Complete/Cancel appointments
5. View statistics dashboard

## 🗂️ Project Structure

```
caremedplus/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/  # NextAuth configuration
│   │   ├── register/            # User registration
│   │   ├── appointments/        # Appointment CRUD
│   │   └── doctors/             # Doctor listings
│   ├── dashboard/               # Patient dashboard
│   ├── doctor/                  # Doctor dashboard
│   ├── login/                   # Login page
│   ├── register/                # Registration page
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Landing page
├── components/
│   └── Providers.tsx            # SessionProvider wrapper
├── lib/
│   └── prisma.ts                # Prisma client
├── prisma/
│   └── schema.prisma            # Database schema
├── types/
│   └── next-auth.d.ts           # NextAuth type definitions
├── middleware.ts                # Route protection
└── .env                         # Environment variables
```

## 🔒 Security Features

- Password hashing with bcrypt (12 rounds)
- JWT-based session management
- Role-based access control
- Protected API routes
- Environment variable configuration
- CSRF protection via NextAuth

## 🌐 Deployment

### Vercel Deployment

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Add environment variables:
     - `DATABASE_URL`
     - `NEXTAUTH_SECRET`
     - `NEXTAUTH_URL` (your production URL)
   - Deploy!

3. **Post-deployment**
   ```bash
   # Run Prisma migrations on production
   npx prisma db push
   ```

## 🎨 Customization

### Adding New Features
- Modify Prisma schema in `prisma/schema.prisma`
- Create API routes in `app/api/`
- Add pages in `app/` directory
- Update types in `types/` directory

### Styling
- Global styles: `app/globals.css`
- Tailwind config: `tailwind.config.ts`
- Component-level: Inline Tailwind classes

## 📝 API Endpoints

- `POST /api/register` - User registration
- `POST /api/auth/[...nextauth]` - Authentication
- `GET /api/appointments` - Get appointments
- `POST /api/appointments` - Create appointment
- `PATCH /api/appointments/[id]` - Update appointment
- `GET /api/doctors` - Get all doctors

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ for learning and portfolio purposes.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Vercel for hosting platform
- Prisma for the excellent ORM
- NextAuth.js for authentication solution

---

**Note**: This is a portfolio/learning project. For production use, consider adding:
- Email verification
- Password reset functionality
- Two-factor authentication
- Comprehensive error logging
- Rate limiting
- Advanced appointment scheduling
- Payment integration
- Medical records management
