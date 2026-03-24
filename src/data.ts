import headphonesImg from './headphones_product_1770143876132.png';
import smartwatchImg from './smartwatch_product_1770143892171.png';
import cameraImg from './camera_product_1770143909204.png';
import laptopImg from './laptop_product_1770143923213.png';

export interface Review {
  id: number;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  description: string;
  longDescription: string;
  specs: { label: string; value: string }[];
  stock: number;
  badge?: string;
  reviews: Review[];
}

export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  name: string;
  avatar: string;
}

export const USERS: User[] = [
  {
    id: 'u1',
    username: 'alex',
    email: 'alex@luxestore.com',
    password: 'Alex@123',
    name: 'Alex Johnson',
    avatar: 'AJ',
  },
  {
    id: 'u2',
    username: 'sophia',
    email: 'sophia@luxestore.com',
    password: 'Sophia@123',
    name: 'Sophia Williams',
    avatar: 'SW',
  },
  {
    id: 'u3',
    username: 'marcus',
    email: 'marcus@luxestore.com',
    password: 'Marcus@123',
    name: 'Marcus Chen',
    avatar: 'MC',
  },
  {
    id: 'u4',
    username: 'isabella',
    email: 'isabella@luxestore.com',
    password: 'Isabella@123',
    name: 'Isabella Torres',
    avatar: 'IT',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    price: 299.99,
    originalPrice: 399.99,
    image: headphonesImg,
    category: 'Audio',
    rating: 4.8,
    reviewCount: 124,
    description: 'High-fidelity sound with active noise cancellation',
    longDescription:
      'Experience music like never before with our Premium Wireless Headphones. Featuring industry-leading Active Noise Cancellation, 30-hour battery life, and custom-tuned 40mm drivers that deliver deep bass and crystal-clear highs. The premium memory foam ear cushions and adjustable headband ensure all-day comfort.',
    specs: [
      { label: 'Driver Size', value: '40mm' },
      { label: 'Frequency Response', value: '20Hz – 20kHz' },
      { label: 'Battery Life', value: '30 hours' },
      { label: 'Connectivity', value: 'Bluetooth 5.2' },
      { label: 'Weight', value: '250g' },
      { label: 'Noise Cancellation', value: 'Active (ANC)' },
    ],
    stock: 15,
    badge: 'SALE',
    reviews: [
      {
        id: 1,
        userId: 'u2',
        userName: 'Sophia Williams',
        rating: 5,
        comment: 'Absolutely incredible sound quality. The noise cancellation is top-notch!',
        date: '2025-12-15',
      },
      {
        id: 2,
        userId: 'u3',
        userName: 'Marcus Chen',
        rating: 4,
        comment: 'Great headphones but the ear cups feel slightly warm after long sessions.',
        date: '2025-11-28',
      },
      {
        id: 3,
        userId: 'u4',
        userName: 'Isabella Torres',
        rating: 5,
        comment: 'Best investment ever. The battery life is phenomenal!',
        date: '2025-10-03',
      },
    ],
  },
  {
    id: 2,
    name: 'Luxury Smart Watch',
    price: 599.99,
    image: smartwatchImg,
    category: 'Wearables',
    rating: 4.9,
    reviewCount: 89,
    description: 'Premium fitness tracker with stunning AMOLED display',
    longDescription:
      'Redefine your wrist experience with the Luxury Smart Watch. The always-on AMOLED display delivers vibrant colors in any lighting. Advanced health sensors track your heart rate, SpO2, stress levels, and sleep patterns. With 5ATM water resistance and a titanium case, it\'s built for every adventure.',
    specs: [
      { label: 'Display', value: '1.4" AMOLED' },
      { label: 'Battery Life', value: '7 days' },
      { label: 'Water Resistance', value: '5ATM' },
      { label: 'GPS', value: 'Built-in GPS' },
      { label: 'Health Sensors', value: 'HR, SpO2, ECG' },
      { label: 'Case Material', value: 'Titanium' },
    ],
    stock: 8,
    badge: 'BESTSELLER',
    reviews: [
      {
        id: 1,
        userId: 'u1',
        userName: 'Alex Johnson',
        rating: 5,
        comment: 'Stunning watch. The health monitoring is incredibly accurate.',
        date: '2026-01-10',
      },
      {
        id: 2,
        userId: 'u3',
        userName: 'Marcus Chen',
        rating: 5,
        comment: 'Battery lasts way longer than advertised. Love it!',
        date: '2026-01-02',
      },
    ],
  },
  {
    id: 3,
    name: 'Professional Camera',
    price: 1299.99,
    image: cameraImg,
    category: 'Photography',
    rating: 4.7,
    reviewCount: 57,
    description: 'Mirrorless camera with 4K video and incredible autofocus',
    longDescription:
      'Capture the world with breathtaking precision using our Professional Camera. The full-frame sensor with 45MP resolution and blazing-fast phase-detection autofocus ensures every shot is perfect. Record stunning 4K/60fps footage with 10-bit color depth for professional-grade results every time.',
    specs: [
      { label: 'Sensor', value: '45MP Full-Frame' },
      { label: 'Video', value: '4K/60fps 10-bit' },
      { label: 'Autofocus', value: '567-point Phase Detection' },
      { label: 'ISO Range', value: '100–51,200' },
      { label: 'Shutter Speed', value: '1/8000s' },
      { label: 'Body Weight', value: '580g' },
    ],
    stock: 5,
    reviews: [
      {
        id: 1,
        userId: 'u4',
        userName: 'Isabella Torres',
        rating: 5,
        comment: 'Professional quality results. My clients cannot believe the detail in photos!',
        date: '2025-12-20',
      },
      {
        id: 2,
        userId: 'u1',
        userName: 'Alex Johnson',
        rating: 4,
        comment: 'Excellent camera but the menu system takes time to learn.',
        date: '2025-11-14',
      },
    ],
  },
  {
    id: 4,
    name: 'Ultra-Thin Laptop',
    price: 1899.99,
    originalPrice: 2199.99,
    image: laptopImg,
    category: 'Computers',
    rating: 4.9,
    reviewCount: 203,
    description: 'Powerful performance in a sleek, portable design',
    longDescription:
      'The Ultra-Thin Laptop packs incredible power into a 12mm slim chassis weighing just 1.2kg. Powered by the latest-gen processor with dedicated GPU, 32GB RAM, and a 2TB NVMe SSD. The 4K OLED display covers 100% DCI-P3 color gamut, making it perfect for creatives and professionals alike.',
    specs: [
      { label: 'Processor', value: 'Intel Core Ultra 9' },
      { label: 'RAM', value: '32GB LPDDR5' },
      { label: 'Storage', value: '2TB NVMe SSD' },
      { label: 'Display', value: '14" 4K OLED 120Hz' },
      { label: 'Battery', value: '86Wh – 20hr life' },
      { label: 'Weight', value: '1.2kg' },
    ],
    stock: 12,
    badge: 'SALE',
    reviews: [
      {
        id: 1,
        userId: 'u2',
        userName: 'Sophia Williams',
        rating: 5,
        comment: 'Replaced my old workstation. This thin laptop handles everything!',
        date: '2026-02-01',
      },
      {
        id: 2,
        userId: 'u3',
        userName: 'Marcus Chen',
        rating: 5,
        comment: 'The OLED display is jaw-dropping. Worth every penny.',
        date: '2026-01-25',
      },
      {
        id: 3,
        userId: 'u4',
        userName: 'Isabella Torres',
        rating: 5,
        comment: 'Battery life is insane. I barely charge it once a day now.',
        date: '2026-01-18',
      },
    ],
  },
];
