
export type TestimonialType = {
  id: number;
  name: string;
  image: string;
  destination: string;
  date: string;
  comment: string;
  rating: number;
  reviewCount?: number;
  photoCount?: number;
  isNew?: boolean;
};

export const testimonialsData: TestimonialType[] = [
  {
    id: 1,
    name: "Srinivas Rao",
    image: "public/lovable-uploads/a96b3a1f-f8b1-4c57-92be-064e06897087.png",
    destination: "Bali Trip",
    date: "",
    comment: "I really like the way the team organised the things and I highly recommend bali trip with zonekart..",
    rating: 5,
    reviewCount: 3,
    photoCount: 7
  },
  {
    id: 2,
    name: "Sudhir Suz",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    destination: "",
    date: "3 weeks ago",
    comment: "Our experience with this tour and travel service was nothing short of amazing. Right from the start, everything was planned to near perfection. The itinerary was thoughtfully structured, with solid timings that allowed us to reach every...",
    rating: 5,
    reviewCount: 5,
    photoCount: 1,
    isNew: true
  },
  {
    id: 3,
    name: "Anita and Sumit Patel",
    image: "https://randomuser.me/api/portraits/women/66.jpg",
    destination: "Thailand",
    date: "January 2025",
    comment: "Zonekart made our honeymoon in Thailand truly special. From the romantic dinner on the beach to the private island tour, everything was magical. Thank you for these unforgettable memories!",
    rating: 5
  },
  {
    id: 4,
    name: "Vikram Mehta",
    image: "https://randomuser.me/api/portraits/men/11.jpg",
    destination: "Vietnam",
    date: "December 2024",
    comment: "Great experience with Zonekart for our Vietnam adventure. The guides were knowledgeable and the Halong Bay cruise was the highlight of our trip. Good value for money and excellent service.",
    rating: 4
  },
  {
    id: 5,
    name: "Meera Gupta",
    image: "https://randomuser.me/api/portraits/women/89.jpg",
    destination: "Armenia",
    date: "October 2024",
    comment: "Armenia was an unexplored gem that Zonekart helped us discover. The itinerary was well-balanced with cultural experiences and natural beauty. Highly recommend their services for off-beat destinations!",
    rating: 5
  }
];

