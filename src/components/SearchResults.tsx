
import React from 'react';
import { CountryDestination } from '@/services/destinationsService';
import CountryCard from './CountryCard';

interface SearchResultsProps {
  results: CountryDestination[];
  searchQuery: string;
  duration: string;
  loading: boolean;
}

const SearchResults = ({ results, searchQuery, duration, loading }: SearchResultsProps) => {
  if (loading) {
    return (
      <section className="section-padding bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center py-12">
            <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-solid border-zonekart-coral border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
              <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">Loading...</span>
            </div>
            <p className="mt-4 text-xl text-gray-600">Searching for packages...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!searchQuery || !duration) {
    return null;
  }

  return (
    <section className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">
            Search Results for <span className="gradient-text">{searchQuery}</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Found {results.length} package{results.length !== 1 ? 's' : ''} for {duration} duration
          </p>
        </div>
        
        {results.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-gray-500">
              No packages found for "{searchQuery}" with duration "{duration}".
            </p>
            <p className="text-gray-400 mt-2">
              Try searching with different keywords or duration.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {results.map((country) => (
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

export default SearchResults;
