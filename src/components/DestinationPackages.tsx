
import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getTourPackages, TourPackageFromDB } from '@/services/tourPackageService';
import { getCountryByName, getAllCountries, CountryDestination } from '@/services/destinationsService';
import PackageCard from './PackageCard';
import CountryCard from './CountryCard';
import { toast } from 'sonner';

interface DestinationPackagesProps {
  selectedDestination: string;
}

const DestinationPackages = ({ selectedDestination }: DestinationPackagesProps) => {
  const [showCountryData, setShowCountryData] = useState(false);

  // Query for tour packages (existing functionality)
  const { 
    data: packages = [], 
    isLoading: packagesLoading, 
    error: packagesError 
  } = useQuery({
    queryKey: ['tourPackages', selectedDestination],
    queryFn: getTourPackages,
    enabled: !showCountryData,
  });

  // Query for country data (new functionality)
  const { 
    data: countryData, 
    isLoading: countryLoading, 
    error: countryError 
  } = useQuery({
    queryKey: ['countryDestination', selectedDestination],
    queryFn: async () => {
      if (selectedDestination === 'all') {
        return await getAllCountries();
      } else {
        const country = await getCountryByName(selectedDestination);
        return country ? [country] : [];
      }
    },
    enabled: showCountryData,
  });

  // Determine which data to show based on destination selection
  useEffect(() => {
    // Show country data for specific destinations that exist in countries table
    const countryDestinations = ['bali', 'singapore', 'thailand', 'vietnam', 'armenia', 'dubai'];
    setShowCountryData(countryDestinations.includes(selectedDestination.toLowerCase()) || selectedDestination === 'all');
  }, [selectedDestination]);

  // Filter packages for tour package display
  const filteredPackages = selectedDestination === "all" 
    ? packages 
    : packages.filter(pkg => 
        pkg.destination.toLowerCase().includes(selectedDestination.toLowerCase())
      );

  // Handle loading states
  const isLoading = showCountryData ? countryLoading : packagesLoading;
  const error = showCountryData ? countryError : packagesError;
  const dataToShow = showCountryData ? countryData : filteredPackages;

  // Handle errors
  useEffect(() => {
    if (error) {
      console.error("Error fetching destination data:", error);
      toast.error("Failed to load destination information");
    }
  }, [error]);

  return (
    <section className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">
            {selectedDestination === 'all' ? 'All' : selectedDestination.charAt(0).toUpperCase() + selectedDestination.slice(1)} <span className="gradient-text">Destinations</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {showCountryData 
              ? "Discover our handpicked destinations with detailed information about what makes each place special."
              : `Explore our curated travel packages for ${selectedDestination === 'all' ? 'all destinations' : selectedDestination}.`
            }
          </p>
        </div>
        
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-zonekart-coral border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
              <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
            </div>
            <p className="mt-4 text-xl text-gray-600">Loading destination information...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-xl text-red-500">Failed to load destination data. Please try again.</p>
          </div>
        ) : !dataToShow || dataToShow.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500">No information available for this destination.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {showCountryData 
              ? (countryData as CountryDestination[])?.map((country) => (
                  <CountryCard key={country.id} country={country} />
                ))
              : (filteredPackages as TourPackageFromDB[]).map((packageItem) => (
                  <PackageCard key={packageItem.id} packageData={packageItem} />
                ))
            }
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
