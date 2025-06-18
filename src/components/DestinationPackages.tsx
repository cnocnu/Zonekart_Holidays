import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getTourPackages, getTourPackagesByDestination } from '@/services/tourPackageService';
import PackageCard from './PackageCard';
import Hero from './Hero';
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowUpDown, Filter, MapPin } from 'lucide-react';

interface DestinationPackagesProps {
  selectedDestination: string;
}

const DestinationPackages: React.FC<DestinationPackagesProps> = ({ selectedDestination }) => {
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'duration'>('price-asc');
  const [filterDuration, setFilterDuration] = useState<string>('all');

  // Fetch packages based on selected destination
  const { data: packages = [], isLoading, error } = useQuery({
    queryKey: ['tourPackages', selectedDestination],
    queryFn: () => {
      if (selectedDestination === 'all') {
        return getTourPackages();
      } else {
        return getTourPackagesByDestination(selectedDestination);
      }
    },
  });

  // Filter and sort packages
  const filteredAndSortedPackages = React.useMemo(() => {
    let filtered = [...packages];

    // Filter by duration
    if (filterDuration !== 'all') {
      filtered = filtered.filter(pkg => {
        const nights = parseInt(pkg.duration_nights);
        switch (filterDuration) {
          case '2-4':
            return nights >= 2 && nights <= 4;
          case '4-6':
            return nights >= 4 && nights <= 6;
          case '6+':
            return nights >= 6;
          default:
            return true;
        }
      });
    }

    // Sort packages
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price_in_inr - b.price_in_inr;
        case 'price-desc':
          return b.price_in_inr - a.price_in_inr;
        case 'duration':
          return parseInt(a.duration_nights) - parseInt(b.duration_nights);
        default:
          return 0;
      }
    });

    return filtered;
  }, [packages, sortBy, filterDuration]);

  if (isLoading) {
    return (
      <div>
        <Hero />
        <section className="py-16 bg-gradient-to-br from-zonekart-light-blue/30 to-white">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-zonekart-blue mx-auto"></div>
              <p className="mt-4 text-zonekart-dark-gray">Loading tour packages...</p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Hero />
        <section className="py-16 bg-gradient-to-br from-zonekart-light-blue/30 to-white">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <p className="text-red-600">Error loading tour packages. Please try again.</p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section with Search Bar and Background Slideshow */}
      <Hero />
      
      {/* All Destinations Content */}
      <section className="py-16 bg-gradient-to-br from-zonekart-light-blue/30 to-white min-h-screen">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <MapPin className="h-8 w-8 text-zonekart-coral mr-3" />
              <h2 className="text-4xl font-bold text-zonekart-dark-blue">
                {selectedDestination === 'all' ? 'All Destinations' : `${selectedDestination} Tours`}
              </h2>
            </div>
            <p className="text-lg text-zonekart-dark-gray max-w-2xl mx-auto">
              {selectedDestination === 'all' 
                ? 'Explore our complete collection of amazing travel packages'
                : `Discover the best tour packages for ${selectedDestination}`
              }
            </p>
          </div>

          {/* Filters and Sorting */}
          {packages.length > 0 && (
            <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl shadow-md">
              <div className="flex items-center gap-2 text-sm text-zonekart-dark-gray">
                <Filter className="h-4 w-4" />
                <span>Showing {filteredAndSortedPackages.length} of {packages.length} packages</span>
              </div>
              
              <div className="flex gap-4">
                {/* Duration Filter */}
                <Select value={filterDuration} onValueChange={setFilterDuration}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Durations</SelectItem>
                    <SelectItem value="2-4">2-4 Nights</SelectItem>
                    <SelectItem value="4-6">4-6 Nights</SelectItem>
                    <SelectItem value="6+">6+ Nights</SelectItem>
                  </SelectContent>
                </Select>

                {/* Sort Options */}
                <Select value={sortBy} onValueChange={(value: 'price-asc' | 'price-desc' | 'duration') => setSortBy(value)}>
                  <SelectTrigger className="w-[180px]">
                    <ArrowUpDown className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                    <SelectItem value="duration">Duration</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {/* Package Grid */}
          {filteredAndSortedPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAndSortedPackages.map((pkg) => (
                <PackageCard key={pkg.id} packageData={pkg} />
              ))}
            </div>
          ) : packages.length > 0 ? (
            // No packages match filters
            <div className="text-center py-16">
              <div className="bg-white rounded-2xl p-8 shadow-lg max-w-md mx-auto">
                <div className="w-16 h-16 bg-zonekart-light-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="h-8 w-8 text-zonekart-blue" />
                </div>
                <h3 className="text-xl font-semibold text-zonekart-dark-blue mb-2">
                  No packages match your filters
                </h3>
                <p className="text-zonekart-dark-gray mb-6">
                  Try adjusting your filter criteria to see more options.
                </p>
                <Button 
                  onClick={() => {
                    setFilterDuration('all');
                    setSortBy('price-asc');
                  }}
                  className="bg-zonekart-blue hover:bg-zonekart-blue/90"
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          ) : (
            // No packages for destination
            <div className="text-center py-16">
              <div className="bg-white rounded-2xl p-8 shadow-lg max-w-md mx-auto">
                <div className="w-16 h-16 bg-zonekart-light-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-zonekart-coral" />
                </div>
                <h3 className="text-xl font-semibold text-zonekart-dark-blue mb-2">
                  No tours currently available
                </h3>
                <p className="text-zonekart-dark-gray mb-6">
                  {selectedDestination === 'all' 
                    ? 'No tour packages are currently available. Please check back soon!'
                    : `No tours currently available for ${selectedDestination}. Check back soon or explore other destinations!`
                  }
                </p>
                <Button 
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="bg-zonekart-coral hover:bg-zonekart-coral/90"
                >
                  Explore Other Destinations
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default DestinationPackages;
