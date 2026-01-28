
import { Product } from './types';

export const STORE_NAME = "Kalpesh Medicals";
export const OWNER_NAME = "Dheeraj Goyal";
export const ESTABLISHED_YEAR = 1992;
export const LOCATION = "Bhilwara, Rajasthan";
export const WHATSAPP_NUMBER = "919000000000"; // Placeholder

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Multivitamin Supplements',
    price: 450,
    category: 'Supplements',
    description: 'A complete daily formula for boosting immunity and energy levels.',
    image: 'https://picsum.photos/seed/med1/400/400',
    usageInstructions: 'Take one capsule daily after breakfast.',
    safetyInfo: 'Consult your doctor before use if pregnant.',
    inStock: true,
    featured: true
  },
  {
    id: '2',
    name: 'Digital Thermometer',
    price: 250,
    category: 'Equipment',
    description: 'Fast and accurate digital temperature reading with memory function.',
    image: 'https://picsum.photos/seed/med2/400/400',
    usageInstructions: 'Clean before and after each use.',
    safetyInfo: 'Keep out of reach of children.',
    inStock: true,
    featured: true
  },
  {
    id: '3',
    name: 'Anti-Septic Liquid (500ml)',
    price: 180,
    category: 'First Aid',
    description: 'Effective germ protection for cuts, scratches, and insect bites.',
    image: 'https://picsum.photos/seed/med3/400/400',
    usageInstructions: 'Dilute with water before applying to skin.',
    safetyInfo: 'For external use only.',
    inStock: true,
    featured: true
  },
  {
    id: '4',
    name: 'Cotton Crepe Bandage',
    price: 120,
    category: 'First Aid',
    description: 'High-quality elastic bandage for supporting joints and muscles.',
    image: 'https://picsum.photos/seed/med4/400/400',
    inStock: true,
    featured: true
  },
  {
    id: '5',
    name: 'Face Masks (N95) - Pack of 5',
    price: 350,
    category: 'Protection',
    description: 'Certified N95 masks for respiratory protection.',
    image: 'https://picsum.photos/seed/med5/400/400',
    inStock: true
  },
  {
    id: '6',
    name: 'Hand Sanitizer (1L)',
    price: 500,
    category: 'Hygiene',
    description: 'Alcohol-based sanitizer kills 99.9% of germs instantly.',
    image: 'https://picsum.photos/seed/med6/400/400',
    inStock: true
  },
  {
    id: '7',
    name: 'Pain Relief Spray',
    price: 150,
    category: 'Medication',
    description: 'Rapid relief from backache, neck pain, and muscle soreness.',
    image: 'https://picsum.photos/seed/med7/400/400',
    inStock: true
  },
  {
    id: '8',
    name: 'Omeprazole Capsules (Strip of 15)',
    price: 95,
    category: 'Medication',
    description: 'Effective relief from acidity and heartburn.',
    image: 'https://picsum.photos/seed/med8/400/400',
    inStock: true
  },
  {
    id: '9',
    name: 'Paracetamol 650mg (Strip of 10)',
    price: 30,
    category: 'Medication',
    description: 'Trusted fever reducer and pain killer.',
    image: 'https://picsum.photos/seed/med9/400/400',
    inStock: true
  },
  {
    id: '10',
    name: 'Vitamin C Chewables',
    price: 75,
    category: 'Supplements',
    description: 'Boosts immunity with high-potency Vitamin C.',
    image: 'https://picsum.photos/seed/med10/400/400',
    inStock: true
  },
  {
    id: '11',
    name: 'Surgical Tape (1 inch)',
    price: 45,
    category: 'First Aid',
    description: 'Hypoallergenic adhesive tape for medical use.',
    image: 'https://picsum.photos/seed/med11/400/400',
    inStock: true
  },
  {
    id: '12',
    name: 'Glucometer Test Strips (Pack of 50)',
    price: 850,
    category: 'Equipment',
    description: 'High-precision blood glucose monitoring strips.',
    image: 'https://picsum.photos/seed/med12/400/400',
    inStock: true
  },
  {
    id: '13',
    name: 'Moisturizing Skin Lotion',
    price: 280,
    category: 'Personal Care',
    description: 'Dermatologist tested lotion for dry and sensitive skin.',
    image: 'https://picsum.photos/seed/med13/400/400',
    inStock: true
  },
  {
    id: '14',
    name: 'Antiseptic Cream (30g)',
    price: 65,
    category: 'First Aid',
    description: 'Soothing cream for minor burns and skin infections.',
    image: 'https://picsum.photos/seed/med14/400/400',
    inStock: true
  },
  {
    id: '15',
    name: 'Blood Pressure Monitor',
    price: 1850,
    category: 'Equipment',
    description: 'Automatic digital BP monitor with large display.',
    image: 'https://picsum.photos/seed/med15/400/400',
    inStock: true
  },
  {
    id: '16',
    name: 'Oral Rehydration Salts (ORS)',
    price: 15,
    category: 'Supplements',
    description: 'Quickly replenishes body fluids and electrolytes.',
    image: 'https://picsum.photos/seed/med16/400/400',
    inStock: true
  },
  {
    id: '17',
    name: 'Ayurvedic Cough Syrup',
    price: 110,
    category: 'Medication',
    description: 'Natural herbal remedy for dry and wet cough.',
    image: 'https://picsum.photos/seed/med17/400/400',
    inStock: true
  },
  {
    id: '18',
    name: 'Sterilized Cotton (100g)',
    price: 55,
    category: 'First Aid',
    description: 'Highly absorbent medical grade cotton.',
    image: 'https://picsum.photos/seed/med18/400/400',
    inStock: true
  },
  {
    id: '19',
    name: 'Vaporub Chest Rub',
    price: 85,
    category: 'Medication',
    description: 'Effective relief from nasal congestion and cold symptoms.',
    image: 'https://picsum.photos/seed/med19/400/400',
    inStock: true
  },
  {
    id: '20',
    name: 'Epsom Salt (500g)',
    price: 130,
    category: 'Personal Care',
    description: 'Ideal for therapeutic baths and muscle relaxation.',
    image: 'https://picsum.photos/seed/med20/400/400',
    inStock: true
  }
];
