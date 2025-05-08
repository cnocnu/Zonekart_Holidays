
import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getCountryPackageById } from '@/services/countryPackageService';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { ArrowLeft, Check, MapPin } from 'lucide-react';

const CountryPackageDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { data: packageData, isLoading, error } = useQuery({
    queryKey: ['countryPackage', id],
    queryFn: () => getCountryPackageById(id || ''),
    enabled: !!id,
    meta: {
      onError: (err: Error) => {
        console.error('Error fetching country package:', err);
        toast.error('Failed to load package details');
      }
    }
  });
  
  useEffect(() => {
    if (error) {
      navigate('/countries');
    }
  }, [error, navigate]);
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <Button
            variant="outline"
            onClick={() => navigate('/countries')}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to all packages
          </Button>
          
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-lg">Loading package details...</p>
            </div>
          ) : packageData ? (
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              <div className="overflow-hidden rounded-xl shadow-lg">
                <img 
                  src={packageData.image_path} 
                  alt={packageData.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <MapPin className="h-6 w-6 mr-2 text-zonekart-blue" />
                  <h1 className="text-3xl font-bold">{packageData.name}</h1>
                </div>
                
                <div className="bg-zonekart-blue/10 px-5 py-4 rounded-lg">
                  <p className="text-2xl font-bold text-zonekart-dark-blue">
                    {formatPrice(packageData.price)}
                  </p>
                  <p className="text-gray-600">per person</p>
                </div>
                
                <div>
                  <h2 className="text-xl font-semibold mb-3">Description</h2>
                  <p className="text-gray-700 whitespace-pre-line">
                    {packageData.description}
                  </p>
                </div>
                
                <div>
                  <h2 className="text-xl font-semibold mb-3">Package Inclusions</h2>
                  <ul className="space-y-2">
                    {packageData.inclusions.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="h-5 w-5 mr-2 text-zonekart-teal flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="pt-4">
                  <Button 
                    className="w-full md:w-auto bg-zonekart-orange hover:bg-zonekart-orange/90 text-white font-medium py-6"
                    size="lg"
                    onClick={() => {
                      // Scroll to contact form (assuming it has an ID of 'contact')
                      document.getElementById('contact')?.scrollIntoView({ 
                        behavior: 'smooth' 
                      });
                    }}
                  >
                    Book This Package
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-lg text-gray-500">Package not found</p>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CountryPackageDetail;
