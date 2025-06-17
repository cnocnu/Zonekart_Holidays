
import React from 'react';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Star, ThumbsUp, Share2, MapPin, Calendar } from 'lucide-react';
import { FormattedReview } from '@/services/reviewsService';

interface TestimonialCardProps {
  review: FormattedReview;
}

// Sample destination images for visual enhancement
const destinationImages = [
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=250&fit=crop',
  'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=400&h=250&fit=crop',
  'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400&h=250&fit=crop',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&h=250&fit=crop',
  'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?w=400&h=250&fit=crop',
];

const TestimonialCard: React.FC<TestimonialCardProps> = ({ review }) => {
  const destinationImage = destinationImages[review.id % destinationImages.length];
  const reviewDate = review.date || '15 June 2025';
  const willRecommend = review.rating >= 4;
  
  const handleShare = () => {
    const shareText = `Check out this amazing review: "${review.comment.slice(0, 100)}..." - ${review.name}`;
    const shareUrl = window.location.href;
    
    if (navigator.share) {
      navigator.share({
        title: 'Travel Review',
        text: shareText,
        url: shareUrl,
      });
    } else {
      // Fallback to Facebook share
      const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareText)}`;
      window.open(facebookUrl, '_blank', 'width=600,height=400');
    }
  };

  return (
    <Card className="group h-full overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0">
      {/* Destination Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={destinationImage}
          alt="Travel destination"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        
        {/* Rating Badge */}
        <div className="absolute top-4 left-4">
          <div className="bg-white/95 backdrop-blur-sm rounded-full px-3 py-2 shadow-lg">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
                />
              ))}
              <span className="ml-1 font-semibold text-gray-800">{review.rating}.0</span>
            </div>
          </div>
        </div>

        {/* Will Recommend Badge */}
        {willRecommend && (
          <div className="absolute top-4 right-4">
            <Badge className="bg-green-500 hover:bg-green-600 text-white border-0 shadow-lg">
              <ThumbsUp className="w-3 h-3 mr-1" />
              Will Recommend
            </Badge>
          </div>
        )}
      </div>

      <div className="p-6">
        {/* Review Date */}
        <div className="flex items-center gap-2 mb-4 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>On {reviewDate}</span>
          {review.destination && (
            <>
              <span>•</span>
              <MapPin className="w-4 h-4" />
              <span>{review.destination}</span>
            </>
          )}
        </div>

        {/* Review Text */}
        <blockquote className="text-gray-700 leading-relaxed mb-6 line-clamp-4">
          "{review.comment || 'Amazing experience with Zonekart Holidays! Highly recommended for anyone looking for a memorable travel experience.'}"
        </blockquote>

        {/* Reviewer Info */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="w-12 h-12 border-2 border-zonekart-blue/20">
              <AvatarImage src={review.image} alt={review.name} />
              <AvatarFallback className="bg-zonekart-blue/10 text-zonekart-blue font-semibold">
                {review.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-gray-800">{review.name}</p>
                {review.isNew && (
                  <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-800 border-blue-200">
                    NEW
                  </Badge>
                )}
              </div>
              {(review.reviewCount > 0 || review.photoCount > 0) && (
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  {review.reviewCount > 0 && <span>{review.reviewCount} reviews</span>}
                  {review.reviewCount > 0 && review.photoCount > 0 && <span>•</span>}
                  {review.photoCount > 0 && <span>{review.photoCount} photos</span>}
                </div>
              )}
            </div>
          </div>

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="p-2 rounded-full bg-gray-100 hover:bg-zonekart-blue/10 hover:text-zonekart-blue transition-colors duration-200 group/share"
            title="Share this review"
          >
            <Share2 className="w-4 h-4 transition-transform duration-200 group-hover/share:scale-110" />
          </button>
        </div>
      </div>
    </Card>
  );
};

export default TestimonialCard;
