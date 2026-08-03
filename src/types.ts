export interface MenuItem {
  id: string;
  name: string;
  category: 'signature' | 'coffee' | 'pizza' | 'starters' | 'mains' | 'beverages' | 'desserts';
  price: number;
  description: string;
  image: string;
  tags?: string[];
  isVeg: boolean;
  isBestseller?: boolean;
  isChefSpecial?: boolean;
  calories?: string;
  prepTime?: string;
}

export interface Review {
  id: string;
  author: string;
  role?: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  source: 'Google' | 'Zomato' | 'TripAdvisor';
  verified: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'food' | 'coffee' | 'interiors' | 'night' | 'workspace' | 'events';
  image: string;
  caption: string;
}

export interface MatchEvent {
  id: string;
  title: string;
  league: string;
  teams: { name: string; logo: string }[];
  date: string;
  time: string;
  comboOffer: string;
  featured?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'reservation' | 'dining' | 'workspace' | 'timings';
}

export interface ReservationFormData {
  name: string;
  phone: string;
  email: string;
  guests: number;
  date: string;
  time: string;
  seating: 'rooftop' | 'indoor' | 'workspace' | 'sports_lounge';
  specialRequest?: string;
}
