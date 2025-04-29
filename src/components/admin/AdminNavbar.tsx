
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

const AdminNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      
      toast.success('Logged out successfully');
      navigate('/admin/login');
    } catch (error) {
      console.error('Error logging out:', error);
      toast.error('Failed to log out');
    }
  };

  return (
    <div className="bg-white shadow-sm border-b sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <img 
            src="/logo.png" 
            alt="Zonekart Holidays" 
            className="h-10"
            onError={(e) => {
              e.currentTarget.src = '/placeholder.svg';
            }}
          />
          <h1 className="text-xl font-heading font-semibold text-zonekart-dark-blue">
            Admin Dashboard
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            onClick={handleLogout}
            className="border-zonekart-blue/20 text-zonekart-blue hover:bg-zonekart-blue/10"
          >
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AdminNavbar;
