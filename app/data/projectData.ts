// Project Information
export const PROJECT_INFO = {
  name: 'SOBHAof Greater Noida',
  tagline: 'Where Location, Elevation & Perfection Come Together',
  location: 'Sector-01, Greater Noida, Uttar Pradesh',
  reraNumber: 'UPRERAPRJ106523/01/2026',
  developer: 'SOBHA',
  totalArea: '12 Acres',
  totalTowers: 8,
  totalUnits: 1360,
  apartmentsPerFloor: 4,
  possessionDate: 'February 2026',
  priceRange: '₹17,000* per sq ft',
  paymentPlan: 'Construction Linked (CLP)',
  contact: {
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+91 88009 82328',
    whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || '+91 88009 82328',
    address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS || 'Sector-01, Greater Noida, Uttar Pradesh 201310',
  },
};

// Apartment Types
export const APARTMENT_TYPES = [
  {
    id: '2bhk',
    type: '2 BR',
    area: '1,300',
    areaUnit: 'Sq.Ft',
    price: '₹17,000* per sq ft',
    description: 'Spacious 2 bedroom apartment',
    features: ['Master Bedroom', 'Premium Kitchen', 'Large Balcony', 'Modern Interiors'],
    image: '/images/living-room.jpg',
    floorPlan: '/images/floor-plan-1.jpg',
  },
  {
    id: '3bhk-2t',
    type: '3 BR + 2T',
    area: '1,650',
    areaUnit: 'Sq.Ft',
    price: '₹17,000* per sq ft',
    description: 'Premium 3 bedroom apartment with 2 toilets',
    features: ['Master Bedroom with Attached Bathroom', 'Premium Kitchen', 'Large Balcony', 'Spacious Living'],
    image: '/images/bedroom.jpg',
    floorPlan: '/images/floor-plan-2.jpg',
  },
  {
    id: '3bhk-3t',
    type: '3 BR + 3T',
    area: '1,900',
    areaUnit: 'Sq.Ft',
    price: '₹17,000* per sq ft',
    description: 'Luxurious 3 bedroom apartment with 3 toilets',
    features: ['Master Bedroom with Attached Bathroom', 'Premium Kitchen', 'Large Balcony', 'Modern Interiors'],
    image: '/images/kitchen.jpg',
    floorPlan: '/images/floor-plan-3.jpg',
  },
  {
    id: '4bhk',
    type: '4 BR',
    area: '2,300–2,600',
    areaUnit: 'Sq.Ft',
    price: '₹17,000* per sq ft',
    description: 'Luxurious 4 bedroom apartment for large families',
    features: ['2 Master Bedrooms with Attached Bathrooms', 'Premium Kitchen', 'Multiple Balconies', 'Spacious Living'],
    image: '/images/lobby.jpg',
    floorPlan: '/images/floor-plan-4.jpg',
  },
];

// Project Highlights
export const PROJECT_HIGHLIGHTS = [
  {
    icon: 'Building2',
    title: '12-Acre Premium Development',
    description: 'Sprawling campus with meticulously planned infrastructure',
  },
  {
    icon: 'Building',
    title: '8 High-Rise Towers',
    description: 'Phase 1 & Phase 2 with all standalone towers for maximum privacy',
  },
  {
    icon: 'LayoutGrid',
    title: '4 Units per Floor',
    description: '4 High-Speed Lifts per tower for convenience',
  },
  {
    icon: 'Maximize',
    title: 'Bigger Balconies',
    description: 'Enhanced sunlight, ventilation & openness',
  },
  {
    icon: 'Sparkles',
    title: 'Floating River-Themed Landscaping',
    description: 'Unique and beautiful landscape design',
  },
  {
    icon: 'Home',
    title: 'Luxury Clubhouse',
    description: "Segment's luxury clubhouse with world-class amenities",
  },
  {
    icon: 'DoorOpen',
    title: '3-Level Basement Parking',
    description: 'Ample parking space for all residents',
  },
  {
    icon: 'MapPin',
    title: 'Prime Location - Sector 01',
    description: 'Strategic location in Greater Noida with excellent connectivity',
  },
];

// Amenities
export const AMENITIES = [
  {
    id: 1,
    name: "Swimming Pool",
    description: 'Temperature controlled swimming pool with kids pool area',
    image: '/images/amenity-pool.jpg',
    category: 'Recreation',
  },
  {
    id: 2,
    name: 'Basketball Court',
    description: 'Professional basketball court for sports enthusiasts',
    image: '/images/amenity-basketball.jpg',
    category: 'Sports',
  },
  {
    id: 3,
    name: 'Banquet Hall | Restaurant | Party Lounge',
    description: 'Beautifully landscaped party lawn for celebrations',
    image: '/images/amenity-party-lawn.jpg',
    category: 'Recreation',
  },
  {
    id: 4,
    name: 'Jogging Track',
    description: 'Dedicated jogging track amidst greenery',
    image: '/images/amenity-jogging.jpg',
    category: 'Fitness',
  },
  {
    id: 5,
    name: 'Mini Theatre | Library | Business Lounge',
    description: 'Open-air amphitheatre for community events',
    image: '/images/amenity-amphitheatre.jpg',
    category: 'Recreation',
  },
  {
    id: 6,
    name: 'Tennis Court',
    description: 'Professional tennis court with floodlights',
    image: '/images/amenity-tennis.jpg',
    category: 'Sports',
  },
  {
    id: 7,
    name: "Creche & Indoor Kids Play Area | Kids Pool with Sand Beach",
    description: 'Safe and fun play area for kids',
    image: '/images/amenity-play-area.jpg',
    category: 'Kids',
  },
  {
    id: 8,
    name: 'Cricket Net',
    description: 'Indoor cricket practice net facility',
    image: '/images/amenity-cricket.jpg',
    category: 'Sports',
  },
  {
    id: 9,
    name: 'Fitness Center | Spa & Salon | Gym | Yoga & Meditation Zone',
    description: 'State-of-the-art gym with modern equipment',
    image: '/images/amenity-gym.jpg',
    category: 'Fitness',
  },
  {
    id: 10,
    name: 'Club House | Music Room I dance Room I Art & Craft Room',
    description: 'Exclusive clubhouse with multiple facilities',
    image: '/images/lobby.jpg',
    category: 'Recreation',
  },
];

// Location Advantages
export const LOCATION_ADVANTAGES = [
  {
    title: 'Connectivity',
    items: [
      '3.5 km from Gaur Chowk',
      '1 km from FNG',
      'NH-24: 10 km',
      'Nearest metro station: 6 km (Sector 76)',
      '60 minutes to Noida International Airport',
    ],
  },
  {
    title: 'Educational Institutions',
    items: [
      'GD Goenka School: 4.5 km',
      'Lotus Valley School: 3 km',
    ],
  },
  {
    title: 'Healthcare',
    items: [
      'Yatharth Hospital: 1 km',
      'Fortis Hospital: 12 km',
      'Kailash Hospital: 10 km',
    ],
  },
  {
    title: 'Shopping & Entertainment',
    items: [
      'D-Mart: 1 km',
      'Noida Golf Course: 11 km',
      'F1 Track: 35 km',
    ],
  },
];

// Gallery Images
export const GALLERY_IMAGES = [
  {
    id: 1,
    src: '/images/hy.webp',
    alt: 'SOBHAof Greater Noida - Exterior View',
    category: 'Exterior',
  },
  {
    id: 2,
    src: '/images/living-room.jpg',
    alt: 'Luxury Living Room Interior',
    category: 'Interior',
  },
  {
    id: 3,
    src: '/images/bedroom.jpg',
    alt: 'Master Bedroom Interior',
    category: 'Interior',
  },
  {
    id: 4,
    src: '/images/kitchen.jpg',
    alt: 'Modern Kitchen Design',
    category: 'Interior',
  },
  {
    id: 5,
    src: '/images/bathroom.jpg',
    alt: 'Luxury Bathroom',
    category: 'Interior',
  },
  {
    id: 6,
    src: '/images/lobby.jpg',
    alt: 'Grand Entrance Lobby',
    category: 'Common Areas',
  },
  {
    id: 7,
    src: '/images/amenity-pool.jpg',
    alt: 'Swimming Pool',
    category: 'Amenities',
  },
  {
    id: 8,
    src: '/images/amenity-gym.jpg',
    alt: 'Fitness Center',
    category: 'Amenities',
  },
  {
    id: 9,
    src: '/images/location-map.jpg',
    alt: 'Location Aerial View',
    category: 'Location',
  },
];

// SEO Keywords
export const SEO_KEYWORDS = {
  primary: [
    'SOBHAGreater Noida',
    'SOBHA Sector 01 Greater Noida',
    'Luxury Apartments in Greater Noida',
    'RERA Approved Projects in Greater Noida',
    '2 BHK Flats in Sector 01',
    '3 BHK Flats in Sector 01',
    '4 BHK Flats in Greater Noida',
    'SOBHA New Launch Greater Noida',
  ],
  secondary: [
    'Flats near Gaur Chowk',
    'Apartments near FNG',
    'Luxury homes in Sector 01',
    'SOBHA Projects Greater Noida',
    'New launch projects Greater Noida',
    'Under construction projects Greater Noida',
    'Property in Sector 01 Greater Noida',
    'Backward Integrated Real Estate',
  ],
  longTail: [
    'Best 2 BHK apartments in Greater Noida with amenities',
    'RERA approved luxury flats near Gaur Chowk',
    'Premium residential projects with clubhouse',
    '4 BHK luxury apartments SOBHA',
    'SOBHAnew launch February 2026',
    'SOBHA Sector 01 Greater Noida apartments',
  ],
};

// Navigation Links (Single Page - Anchor Links)
export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About Project', href: '#about' },
  { name: 'Price List', href: '#price-list' },
  { name: 'Amenities', href: '#amenities' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Location', href: '#location' },
  { name: 'Contact Us', href: '#contact' },
];

// Footer Links (Single Page - Anchor Links)
export const FOOTER_LINKS = {
  quickLinks: [
    { name: 'Home', href: '#home' },
    { name: 'About Project', href: '#about' },
    { name: 'Price List', href: '#price-list' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Gallery', href: '#gallery' },
  ],
};
