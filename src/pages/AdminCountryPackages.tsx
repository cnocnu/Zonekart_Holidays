
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import AdminNavbar from '@/components/admin/AdminNavbar';
import CountryPackageForm from '@/components/admin/CountryPackageForm';
import CountryPackageList from '@/components/admin/CountryPackageList';
import CountryPackageEditForm from '@/components/admin/CountryPackageEditForm';
import { getCountryPackages, deleteCountryPackage } from '@/services/countryPackageService';
import type { CountryPackage } from '@/services/countryPackageService';

const AdminCountryPackages = () => {
  const [packages, setPackages] = useState<CountryPackage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState<CountryPackage | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const navigate = useNavigate();
  
  // Check if user is logged in
  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) {
        toast.error('Please login to access the admin area');
        navigate('/admin/login');
        return;
      }
      
      fetchPackages();
    };
    
    checkAuth();
  }, [navigate]);
  
  const fetchPackages = async () => {
    setIsLoading(true);
    try {
      const packagesData = await getCountryPackages();
      setPackages(packagesData);
    } catch (error) {
      console.error('Error fetching packages:', error);
      toast.error('Failed to load country packages');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handlePackageCreated = () => {
    toast.success('Package created successfully');
    fetchPackages();
  };
  
  const handleDeletePackage = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this package?')) {
      try {
        await deleteCountryPackage(id);
        toast.success('Package deleted successfully');
        fetchPackages();
      } catch (error) {
        console.error('Error deleting package:', error);
        toast.error('Failed to delete package');
      }
    }
  };

  const handleEditPackage = (pkg: CountryPackage) => {
    setSelectedPackage(pkg);
    setIsEditModalOpen(true);
  };

  const handleEditSuccess = () => {
    toast.success('Package updated successfully');
    fetchPackages();
    setIsEditModalOpen(false);
    setSelectedPackage(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <AdminNavbar />
      
      <div className="container px-4 py-8 mx-auto">
        <h1 className="text-3xl font-bold mb-8">Country Package Management</h1>
        
        <div className="grid md:grid-cols-12 gap-8">
          {/* Package Form */}
          <div className="md:col-span-5">
            <Card>
              <CardHeader>
                <CardTitle>Create New Package</CardTitle>
              </CardHeader>
              <CardContent>
                <CountryPackageForm onSuccess={handlePackageCreated} />
              </CardContent>
            </Card>
          </div>
          
          {/* Package List */}
          <div className="md:col-span-7">
            <Card>
              <CardHeader>
                <CardTitle>Existing Packages</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <p className="text-center py-8">Loading packages...</p>
                ) : (
                  <CountryPackageList 
                    packages={packages}
                    onDelete={handleDeletePackage}
                    onEdit={handleEditPackage}
                  />
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <CountryPackageEditForm 
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedPackage(null);
        }}
        onSuccess={handleEditSuccess}
        packageData={selectedPackage}
      />
    </div>
  );
};

export default AdminCountryPackages;
