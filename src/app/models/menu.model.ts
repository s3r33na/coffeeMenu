export interface MenuItem {
  id?: string;          // Optional but recommended for tracking
  name: string;
  price: string;
  image: string;        // Added to match your new JSON structure
  description?: string; 
}

export interface MenuCategory {
  category: string;
  items: MenuItem[];
}

export interface MenuData {
  business_name: string;
  tagline: string;
  menu_categories: MenuCategory[];
}

export interface StoreInfo {
  name: string;
  cuisine: string;
  rating: number;
  ratingCount: number;
  time: string;
  distance: string;
  cashback?: string;    // Made optional with "?"
  coverImage: string;
  logoImage: string;
}