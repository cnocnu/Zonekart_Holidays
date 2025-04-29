
import React, { useState, useEffect } from 'react';
import PackageCard from './PackageCard';
import { PackageType } from '@/data/packagesData';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getTourPackages, TourPackageFromDB } from '@/services/tourPackageService';
import { toast } from 'sonner';

const FeaturedPackages = () => {
  const [activeDestination, setActiveDestination] = useState<string>("all");
  const [packages, setPackages] = useState<TourPackageFromDB[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        const data = await getTourPackages();
        setPackages(data);
      } catch (error) {
        console.error("Error fetching packages:", error);
        toast.error("Failed to load tour packages");
      } finally {
        setLoading(false);
      }
    };
    
    fetchPackages();
  }, []);
  
  const filteredPackages = activeDestination === "all" 
    ? packages 
    : packages.filter(pkg => pkg.destination.toLowerCase().includes(activeDestination.toLowerCase()));
  
  const destinations = [
    { value: "all", label: "All Destinations" },
    { value: "bali", label: "Bali" },
    { value: "singapore", label: "Singapore" },
    { value: "thailand", label: "Thailand" },
    { value: "vietnam", label: "Vietnam" },
    { value: "armenia", label: "Armenia" },
    { value: "araku", label: "Araku Valley" }
  ];

  return (
    <section id="packages" className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">
            Featured <span className="gradient-text">Holiday Packages</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover our handpicked selection of incredible travel experiences across Asia and India.
            From tropical paradises to cultural adventures, we have something for everyone.
          </p>
          <p className="text-md text-zonekart-orange font-medium mt-2">
            Based in Vizianagaram, near Visakhapatnam, we specialize in both international and local tours.
          </p>
        </div>
        
        {loading ? (
          <div className="text-center py-12">
            <p>Loading packages...</p>
          </div>
        ) : (
          <>
            <Tabs defaultValue="all" className="w-full mb-8">
              <div className="flex justify-center overflow-x-auto pb-2">
                <TabsList className="h-10 bg-zonekart-light-gray">
                  {destinations.map(destination => (
                    <TabsTrigger
                      key={destination.value}
                      value={destination.value}
                      onClick={() => setActiveDestination(destination.value)}
                      className="px-4 py-2 data-[state=active]:bg-white whitespace-nowrap"
                    >
                      {destination.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
              
              {destinations.map(destination => (
                <TabsContent key={destination.value} value={destination.value} className="mt-6">
                  {filteredPackages.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                      {filteredPackages.map((packageItem) => (
                        <PackageCard key={packageItem.id} packageData={packageItem} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p>No packages found for this destination.</p>
                    </div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </>
        )}
        
        <div className="text-center mt-8">
          <p className="text-gray-600 mb-4">Looking for a custom package or have special requirements?</p>
          <Button className="bg-zonekart-orange hover:bg-zonekart-orange/90 text-white px-8 py-6 text-lg">
            Contact Us: +91 94935 12158
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPackages;
