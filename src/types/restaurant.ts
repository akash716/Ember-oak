export interface MenuItem {
  id: string;
  name: string;
  category: 'starters' | 'mains' | 'desserts' | 'drinks';
  price: number;
  description: string;
  tags: string[]; // e.g., 'Vegetarian', 'Vegan', 'Spicy', 'Kitchen favorite'
  allergens?: string[];
  pairing?: string;
  calories?: string;
  image?: string;
  isHouseFavorite?: boolean;
}

export interface StoryBeat {
  id: string;
  number: string;
  title: string;
  kicker: string;
  description: string;
  image: string;
  quote: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  location: string;
  rating: number;
}

export interface ReservationData {
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  seatingZone: string;
  specialRequests?: string;
  dietaryNotes?: string;
  confirmationCode?: string;
  createdAt?: string;
}

export interface RestaurantConfig {
  name: string;
  tagline: string;
  cuisine: string;
  address: string;
  cityStateZip: string;
  neighborhood: string;
  phone: string;
  email: string;
  rating: number;
  reviewCount: number;
  hours: {
    weekday: string;
    weekend: string;
    sunday: string;
  };
  socialLinks: {
    instagram: string;
    facebook: string;
  };
}
