
import React, { useState } from 'react';
import PackageCard from './PackageCard';
import { packagesData, PackageType } from '@/data/packagesData';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const FeaturedPackages = () => {
  const [activeDestination, setActiveDestination] = useState<string>("all");
  
  const filteredPackages = activeDestination === "all" 
    ? packagesData 
    : packagesData.filter(pkg => pkg.destination.toLowerCase().includes(activeDestination.toLowerCase()));
  
  const destinations = [
    { value: "all", label: "All Destinations" },
    { value: "bali", label: "Bali" },
    { value: "singapore", label: "Singapore" },
    { value: "thailand", label: "Thailand" },
    { value: "vietnam", label: "Vietnam" },
    { value: "armenia", label: "Armenia" }
  ];

  return (
    <section id="packages" className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">
            Featured <span className="gradient-text">Holiday Packages</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover our handpicked selection of incredible travel experiences across Asia.
            From tropical paradises to cultural adventures, we have something for everyone.
          </p>
        </div>
        
        <Tabs defaultValue="all" className="w-full mb-8">
          <div className="flex justify-center">
            <TabsList className="h-10 bg-zonekart-light-gray">
              {destinations.map(destination => (
                <TabsTrigger
                  key={destination.value}
                  value={destination.value}
                  onClick={() => setActiveDestination(destination.value)}
                  className="px-4 py-2 data-[state=active]:bg-white"
                >
                  {destination.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          
          {destinations.map(destination => (
            <TabsContent key={destination.value} value={destination.value} className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {(destination.value === "all" ? packagesData : filteredPackages).map((packageItem) => (
                  <PackageCard key={packageItem.id} packageData={packageItem} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
        
        <div className="text-center mt-8">
          <Button className="bg-zonekart-orange hover:bg-zonekart-orange/90 text-white px-8 py-6 text-lg">
            View All Packages
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPackages;
