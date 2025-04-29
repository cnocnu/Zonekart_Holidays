
import React from 'react';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Star, MessageSquare, Image as ImageIcon } from 'lucide-react';
import { FormattedReview } from '@/services/reviewsService';

interface ReviewCardProps {
  review: FormattedReview;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <Card className="testimonial-card h-full overflow-hidden">
      <div className="p-6">
        <div className="flex items-start mb-4">
          <div className="mr-4">
            <Avatar className="w-14 h-14">
              <AvatarImage src={review.image} alt={review.name} />
              <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
            </Avatar>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-lg">{review.name}</h4>
              {review.isNew && (
                <div className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">NEW</div>
              )}
            </div>
            
            {review.reviewCount > 0 && (
              <div className="flex items-center text-sm text-gray-600 gap-1">
                <MessageSquare className="w-4 h-4" />
                <span>{review.reviewCount} reviews</span>
                {review.photoCount > 0 && (
                  <>
                    <span>•</span>
                    <ImageIcon className="w-4 h-4" />
                    <span>{review.photoCount} photos</span>
                  </>
                )}
              </div>
            )}
            
            {(review.destination || review.date) && (
              <div className="flex items-center text-sm text-gray-600">
                {review.destination && <span className="mr-2">{review.destination}</span>}
                {review.destination && review.date && <span>•</span>}
                {review.date && <span className="ml-2">{review.date}</span>}
              </div>
            )}
          </div>
        </div>
        
        <div className="mb-3">
          <div className="flex mb-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
              />
            ))}
          </div>
        </div>
        
        <p className="text-gray-700 italic">
          "{review.comment}"
        </p>
      </div>
    </Card>
  );
};

export default ReviewCard;
