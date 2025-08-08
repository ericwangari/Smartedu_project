import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  BookOpen, 
  Users, 
  FileText, 
  DollarSign, 
  LogOut, 
  User,
  GraduationCap,
  ClipboardList,
  Calendar
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { profile, signOut } = useAuth();

  const getNavItems = () => {
    switch (profile?.role) {
      case 'student':
        return [
          { icon: BookOpen, label: 'Courses', path: 'courses' },
          { icon: FileText, label: 'Assignments', path: 'assignments' },
          { icon: GraduationCap, label: 'Grades', path: 'grades' },
          { icon: DollarSign, label: 'Fees', path: 'fees' },
        ];
      case 'lecturer':
        return [
          { icon: BookOpen, label: 'My Courses', path: 'courses' },
          { icon: FileText, label: 'Assignments', path: 'assignments' },
          { icon: GraduationCap, label: 'Grades', path: 'grades' },
          { icon: Calendar, label: 'Attendance', path: 'attendance' },
        ];
      case 'admin':
        return [
          { icon: Users, label: 'User Management', path: 'users' },
          { icon: BookOpen, label: 'Course Management', path: 'courses' },
          { icon: ClipboardList, label: 'Reports', path: 'reports' },
        ];
      case 'accountant':
        return [
          { icon: DollarSign, label: 'Fee Management', path: 'fees' },
          { icon: FileText, label: 'Payments', path: 'payments' },
          { icon: ClipboardList, label: 'Reports', path: 'reports' },
        ];
      default:
        return [];
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <GraduationCap className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">SmartEdu</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">
                  {profile?.full_name}
                </span>
                <span className="text-xs text-gray-500 capitalize">
                  ({profile?.role})
                </span>
              </div>
              <button
                onClick={signOut}
                className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 hover:text-red-600 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-64 bg-white shadow-sm min-h-screen border-r">
          <div className="p-4">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-800">Dashboard</h2>
              <p className="text-sm text-gray-600 capitalize">{profile?.role} Portal</p>
            </div>
            
            <ul className="space-y-2">
              {getNavItems().map((item) => (
                <li key={item.path}>
                  <button className="w-full flex items-center space-x-3 px-3 py-2 text-left text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;