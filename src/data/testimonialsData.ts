
export type TestimonialType = {
  id: number;
  name: string;
  image: string;
  destination: string;
  date: string;
  comment: string;
  rating: number;
};

export const testimonialsData: TestimonialType[] = [
  {
    id: 1,
    name: "Priya Sharma",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    destination: "Bali, Indonesia",
    date: "March 2025",
    comment: "The trip to Bali was absolutely amazing! Zonekart took care of everything and their recommendations were spot on. The resort was beautiful and the activities were well-planned. Can't wait for our next trip!",
    rating: 5
  },
  {
    id: 2,
    name: "Raj Malhotra",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    destination: "Singapore",
    date: "February 2025",
    comment: "Our Singapore family trip was perfectly organized by Zonekart. They accommodated all our requests and the hotel location was perfect for exploring the city. The kids loved Universal Studios!",
    rating: 5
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
