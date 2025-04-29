
export type PackageType = {
  id: number;
  package_name: string;
  destination: string;
  price_in_inr: number;
  room_basis: string;
  hotel: string;
  duration_nights: string;
  travel_dates: string;
  min_pax: string;
  inclusions: string[];
  exclusions: string[];
  transfer_type: string;
  contact_info: string;
  terms_conditions: string;
  image: string;
};

export const packagesData: PackageType[] = [
  {
    id: 1,
    package_name: "Bali Bliss",
    destination: "Bali, Indonesia",
    price_in_inr: 45000,
    room_basis: "Double Occupancy",
    hotel: "Luxury Beach Resort & Spa",
    duration_nights: "5 Nights / 6 Days",
    travel_dates: "Apr 2025 - Oct 2025",
    min_pax: "2",
    inclusions: [
      "Return Flights",
      "Airport Transfers",
      "Daily Breakfast",
      "Ubud Tour",
      "Water Sports Activity"
    ],
    exclusions: [
      "Visa Fee",
      "Travel Insurance",
      "Personal Expenses",
      "Additional Activities"
    ],
    transfer_type: "Private",
    contact_info: "+91 9876543210",
    terms_conditions: "Standard cancellation policy applies",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800"
  },
  {
    id: 2,
    package_name: "Singapore Explorer",
    destination: "Singapore",
    price_in_inr: 65000,
    room_basis: "Double Occupancy",
    hotel: "Marina Bay Grand",
    duration_nights: "4 Nights / 5 Days",
    travel_dates: "Jan 2025 - Dec 2025",
    min_pax: "2",
    inclusions: [
      "Return Flights",
      "Airport Transfers",
      "Daily Breakfast",
      "Universal Studios",
      "Night Safari"
    ],
    exclusions: [
      "Visa Fee",
      "Travel Insurance",
      "Personal Expenses",
      "Additional Activities"
    ],
    transfer_type: "Shared",
    contact_info: "+91 9876543210",
    terms_conditions: "Standard cancellation policy applies",
    image: "https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=800"
  },
  {
    id: 3,
    package_name: "Armenian Discovery",
    destination: "Armenia",
    price_in_inr: 75000,
    room_basis: "Double Occupancy",
    hotel: "Heritage Yerevan",
    duration_nights: "7 Nights / 8 Days",
    travel_dates: "May 2025 - Sep 2025",
    min_pax: "4",
    inclusions: [
      "Return Flights",
      "Airport Transfers",
      "Daily Breakfast and Dinner",
      "Guided Tours",
      "Local Transportation"
    ],
    exclusions: [
      "Visa Fee",
      "Travel Insurance",
      "Personal Expenses",
      "Additional Activities"
    ],
    transfer_type: "Private",
    contact_info: "+91 9876543210",
    terms_conditions: "Standard cancellation policy applies",
    image: "https://images.unsplash.com/photo-1589229483983-777c06f1fd2a?auto=format&fit=crop&w=800"
  },
  {
    id: 4,
    package_name: "Vietnam Adventure",
    destination: "Vietnam",
    price_in_inr: 55000,
    room_basis: "Double Occupancy",
    hotel: "Hanoi Heritage & Halong Bay Cruise",
    duration_nights: "6 Nights / 7 Days",
    travel_dates: "Mar 2025 - Nov 2025",
    min_pax: "2",
    inclusions: [
      "Return Flights",
      "Airport Transfers",
      "Daily Breakfast",
      "Halong Bay Cruise",
      "Cu Chi Tunnels Tour"
    ],
    exclusions: [
      "Visa Fee",
      "Travel Insurance",
      "Personal Expenses",
      "Additional Activities"
    ],
    transfer_type: "Private",
    contact_info: "+91 9876543210",
    terms_conditions: "Standard cancellation policy applies",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800"
  },
  {
    id: 5,
    package_name: "Thailand Delight",
    destination: "Thailand",
    price_in_inr: 50000,
    room_basis: "Double Occupancy",
    hotel: "Bangkok City Center & Phuket Beach Resort",
    duration_nights: "6 Nights / 7 Days",
    travel_dates: "Jan 2025 - Dec 2025",
    min_pax: "2",
    inclusions: [
      "Return Flights",
      "Airport Transfers",
      "Daily Breakfast",
      "City Tour",
      "Island Hopping"
    ],
    exclusions: [
      "Visa Fee",
      "Travel Insurance",
      "Personal Expenses",
      "Additional Activities"
    ],
    transfer_type: "Private",
    contact_info: "+91 9876543210",
    terms_conditions: "Standard cancellation policy applies",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800"
  },
  {
    id: 6,
    package_name: "Malaysian Getaway",
    destination: "Malaysia",
    price_in_inr: 58000,
    room_basis: "Double Occupancy",
    hotel: "Kuala Lumpur Skyline & Langkawi Resort",
    duration_nights: "5 Nights / 6 Days",
    travel_dates: "Feb 2025 - Nov 2025",
    min_pax: "2",
    inclusions: [
      "Return Flights",
      "Airport Transfers",
      "Daily Breakfast",
      "Petronas Towers Tour",
      "Langkawi Cable Car"
    ],
    exclusions: [
      "Visa Fee",
      "Travel Insurance",
      "Personal Expenses",
      "Additional Activities"
    ],
    transfer_type: "Shared",
    contact_info: "+91 9876543210",
    terms_conditions: "Standard cancellation policy applies",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=800"
  }
];
