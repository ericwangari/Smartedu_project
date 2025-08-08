# SmartEdu - University Management System

A comprehensive university management system built with React, TypeScript, and Tailwind CSS.

## Features

- **Multi-role Authentication**: Students, Lecturers, Administrators, and Accountants
- **Course Management**: Course registration, assignment management, and grade tracking
- **User Management**: Add, modify, and delete user accounts with role-based permissions
- **Fee Management**: Track student fees, record payments, and generate receipts
- **Attendance Tracking**: Mark and monitor student attendance
- **Reporting System**: Generate comprehensive reports for all aspects of the system

## User Roles & Credentials

### Demo Accounts
- **Student**: student@smartedu.com / password123
- **Lecturer**: lecturer@smartedu.com / password123
- **Admin**: admin@smartedu.com / password123
- **Accountant**: accountant@smartedu.com / password123

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone or download this project
2. Open the project folder in Visual Studio Code
3. Open the integrated terminal (Ctrl+` or View > Terminal)
4. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

1. Start the development server:
   ```bash
   npm run dev
   ```
2. Open your browser and navigate to `http://localhost:5173`
3. Use any of the demo accounts to log in and explore the system

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## Project Structure

```
src/
├── components/          # React components
│   ├── Layout.tsx      # Main layout wrapper
│   ├── LoginForm.tsx   # Authentication form
│   ├── StudentDashboard.tsx
│   ├── LecturerDashboard.tsx
│   ├── AdminDashboard.tsx
│   └── AccountantDashboard.tsx
├── contexts/           # React contexts
│   └── AuthContext.tsx # Authentication context
├── lib/               # Utility libraries
│   └── supabase.ts    # Database configuration
├── types/             # TypeScript type definitions
│   └── index.ts       # Application types
├── App.tsx            # Main application component
├── main.tsx          # Application entry point
└── index.css         # Global styles
```

## Technologies Used

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Context API
- **Build Tool**: Vite
- **Database**: Supabase (with mock authentication fallback)

## Features by Role

### Students
- View and register for courses
- Access assignments and submit work
- View grades and academic progress
- Check fee statements and payment history
- Track attendance records

### Lecturers
- Manage assigned courses
- Create and manage assignments
- Input student grades
- Mark student attendance
- View course performance analytics

### Administrators
- Complete user management (CRUD operations)
- Course management and assignment
- Generate system reports
- Monitor system usage and performance
- Manage user roles and permissions

### Accountants
- Manage student fee structures
- Record and track payments
- Generate financial reports
- Handle payment receipts
- Monitor outstanding balances

## Customization

### Adding New Features
1. Create new components in the `src/components` folder
2. Add new types to `src/types/index.ts`
3. Update the relevant dashboard components
4. Add navigation items in `src/components/Layout.tsx`

### Styling
- The project uses Tailwind CSS for styling
- Global styles are in `src/index.css`
- Component-specific styles are inline using Tailwind classes

### Database Integration
- Currently uses mock data for demonstration
- To connect to a real database, update `src/lib/supabase.ts`
- Add your Supabase credentials to the `.env` file

## Support

For issues or questions, please refer to the documentation or create an issue in the project repository.