import React from 'react';
import { Calendar, Settings, LogOut, User } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { authService } from '../lib/auth';
import { Button } from './ui/Button';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [location] = useLocation();
  const user = authService.getCurrentUser();
  const isAuthenticated = authService.isAuthenticated();

  const handleLogout = async () => {
    await authService.logout();
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer group">
              <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-700 transition-colors">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                Outlook Calendar Viewer
              </h1>
            </div>
          </Link>

          <nav className="flex items-center space-x-4">
            {!location.startsWith('/admin') && (
              <Link href="/">
                <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
                  Calendar View
                </Button>
              </Link>
            )}

            {isAuthenticated ? (
              <>
                {!location.startsWith('/admin') && (
                  <Link href="/admin">
                    <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
                      <Settings className="h-4 w-4 mr-2" />
                      Admin Panel
                    </Button>
                  </Link>
                )}
                
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <User className="h-4 w-4" />
                  <span>Welcome, {user?.username}</span>
                </div>
                
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="text-gray-600 hover:text-gray-700"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <Link href="/login">
                <Button variant="primary">
                  Admin Login
                </Button>
              </Link>
            )}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  );
};