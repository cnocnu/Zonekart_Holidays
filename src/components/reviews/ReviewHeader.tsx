
import React from 'react';
import { Star } from 'lucide-react';

interface ReviewHeaderProps {
  reviewCount: number;
}

const ReviewHeader: React.FC<ReviewHeaderProps> = ({ reviewCount }) => {
  return (
    <div className="text-center mb-12">
      <h2 className="section-title">
        <span className="gradient-text">5.0</span> Star Rating on Google
      </h2>
      <div className="flex justify-center items-center gap-2 my-2">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
        ))}
      </div>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Based on {reviewCount} reviews from our happy travelers
      </p>
      
      <div className="flex flex-wrap justify-center gap-2 mt-6">
        <div className="px-4 py-2 text-sm rounded-full bg-blue-100 text-blue-800 border">
          All
        </div>
        <div className="px-4 py-2 text-sm rounded-full border">
          Planning (9)
        </div>
        <div className="px-4 py-2 text-sm rounded-full border">
          Itinerary (6)
        </div>
        <div className="px-4 py-2 text-sm rounded-full border">
          Accommodation (5)
        </div>
        <div className="px-4 py-2 text-sm rounded-full border">
          Transportation (4)
        </div>
      </div>
    </div>
  );
};

export default ReviewHeader;
