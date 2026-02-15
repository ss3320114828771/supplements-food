// Product Data
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  badge?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Whey Protein",
    description: "High-quality whey protein isolate for muscle building and recovery. 25g protein per serving.",
    price: 4999,
    originalPrice: 5999,
    image: "/n1.jpeg",
    category: "Protein",
    rating: 4.8,
    reviews: 256,
    inStock: true,
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "Mass Gainer Complex",
    description: "Advanced mass gaining formula with 50g protein and complex carbs for serious gains.",
    price: 6499,
    originalPrice: 7999,
    image: "/n2.jpeg",
    category: "Mass Gainer",
    rating: 4.7,
    reviews: 189,
    inStock: true,
    badge: "Popular"
  },
  {
    id: 3,
    name: "BCAA Energy Formula",
    description: "Branched-chain amino acids with natural caffeine for enhanced workout performance.",
    price: 2999,
    originalPrice: 3999,
    image: "/n3.jpeg",
    category: "Amino Acids",
    rating: 4.6,
    reviews: 142,
    inStock: true
  },
  {
    id: 4,
    name: "Creatine Monohydrate",
    description: "Pure creatine monohydrate for explosive strength and power output.",
    price: 1999,
    originalPrice: 2499,
    image: "/n4.jpeg",
    category: "Creatine",
    rating: 4.9,
    reviews: 312,
    inStock: true,
    badge: "Top Rated"
  },
  {
    id: 5,
    name: "Multivitamin Complex",
    description: "Complete daily vitamin and mineral support for active individuals.",
    price: 1499,
    originalPrice: 1999,
    image: "/n5.jpeg",
    category: "Vitamins",
    rating: 4.5,
    reviews: 178,
    inStock: true
  },
  {
    id: 6,
    name: "Pre-Workout Ignition",
    description: "Powerful pre-workout formula for maximum energy, focus, and pump.",
    price: 3499,
    originalPrice: 4499,
    image: "/n6.jpeg",
    category: "Pre-Workout",
    rating: 4.7,
    reviews: 203,
    inStock: true,
    badge: "New"
  }
];

// Categories
export const categories = [
  { name: "All Products", count: 24 },
  { name: "Protein", count: 8 },
  { name: "Mass Gainer", count: 4 },
  { name: "Amino Acids", count: 5 },
  { name: "Creatine", count: 3 },
  { name: "Vitamins", count: 6 },
  { name: "Pre-Workout", count: 4 }
];

// Testimonials
export interface Testimonial {
  id: number;
  name: string;
  location: string;
  text: string;
  rating: number;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ahmed Khan",
    location: "Lahore, Pakistan",
    text: "Best quality supplements I've ever used. The whey protein is amazing and delivery was super fast!",
    rating: 5,
    image: "/n1.jpeg"
  },
  {
    id: 2,
    name: "Muhammad Ali",
    location: "Karachi, Pakistan",
    text: "Hafiz Sajid bhai provides excellent customer service and genuine products. Highly recommended!",
    rating: 5,
    image: "/n2.jpeg"
  },
  {
    id: 3,
    name: "Bilal Hussain",
    location: "Islamabad, Pakistan",
    text: "The pre-workout gives amazing energy! Great prices and authentic supplements.",
    rating: 5,
    image: "/n3.jpeg"
  }
];

// Owner Information
export const ownerInfo = {
  name: "Hafiz Syed Sajid Hussain",
  phone: "0308 4591993",
  email: "sajidsyedhafizsajidsyed@gmail.com",
  village: "Village Adlana",
  tehsil: "Tehsil Bhawana",
  district: "District Chiniot",
  fullAddress: "Village Adlana, Tehsil Bhawana, District Chiniot, Punjab, Pakistan"
};

// Stats
export const stats = [
  { label: "Happy Customers", value: "5000+" },
  { label: "Products", value: "100+" },
  { label: "Years Experience", value: "10+" },
  { label: "Cities Served", value: "50+" }
];