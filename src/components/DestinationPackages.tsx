
import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCountriesByName, getAllCountries, CountryDestination } from '@/services/destinationsService';
import CountryCard from './CountryCard';
import { toast } from 'sonner';

interface DestinationPackagesProps {
  selectedDestination: string;
}

const DestinationPackages = ({ selectedDestination }: DestinationPackagesProps) => {
  // Query for country data
  const { 
    data: countryData = [], 
    isLoading: countryLoading, 
    error: countryError 
  } = useQuery({
    queryKey: ['countryDestination', selectedDestination],
    queryFn: async () => {
      if (selectedDestination === 'all') {
        return await getAllCountries();
      } else {
        return await getCountriesByName(selectedDestination);
      }
    },
  });

  // Handle errors
  useEffect(() => {
    if (countryError) {
      console.error("Error fetching destination data:", countryError);
      toast.error("Failed to load destination information");
    }
  }, [countryError]);

  return (
    <section className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">
            {selectedDestination === 'all' ? 'All' : selectedDestination.charAt(0).toUpperCase() + selectedDestination.slice(1)} <span className="gradient-text">Destinations</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover our handpicked destinations with detailed information about what makes each place special.
          </p>
        </div>
        
        {countryLoading ? (
          <div className="text-center py-12">
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-zonekart-coral border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
              <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
            </div>
            <p className="mt-4 text-xl text-gray-600">Loading destination information...</p>
          </div>
        ) : countryError ? (
          <div className="text-center py-12">
            <p className="text-xl text-red-500">Failed to load destination data. Please try again.</p>
          </div>
        ) : !countryData || countryData.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500">No information available for this destination.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {countryData.map((country) => (
              <CountryCard key={country.id} country={country} />
            ))}
          </div>
        )}
        
        <div className="text-center mt-8">
          <p className="text-gray-600 mb-4">Need a custom package or have special requirements?</p>
          <button className="bg-zonekart-orange hover:bg-zonekart-orange/90 text-white px-8 py-6 text-lg rounded-lg font-medium transition-colors">
            Contact Us: +91 94935 12158
          </button>
        </div>
      </div>
    </section>
  );
};

export default DestinationPackages;
