
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const AdminNavbar = () => {
  const navigate = useNavigate();
  
  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      toast.success('Logged out successfully');
      navigate('/admin/login');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Failed to log out');
    }
  };
  
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/admin/dashboard" className="font-bold text-xl text-zonekart-dark-blue">
              Zonekart Admin
            </Link>
            <nav className="ml-10 hidden md:flex space-x-4">
              <Link to="/admin/dashboard" className="text-gray-600 hover:text-zonekart-blue px-3 py-2 rounded-md">
                Dashboard
              </Link>
              <Link to="/admin/country-packages" className="text-gray-600 hover:text-zonekart-blue px-3 py-2 rounded-md">
                Country Packages
              </Link>
              {/* Add other admin navigation links here */}
            </nav>
          </div>
          <div className="flex items-center">
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="text-gray-600 hover:text-red-500"
            >
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
