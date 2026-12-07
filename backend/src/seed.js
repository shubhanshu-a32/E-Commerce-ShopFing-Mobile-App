const Product = require('./models/Product');

const sampleProducts = [
  {
    title: 'Sony WH-1000XM5 Wireless Headphones',
    description: 'Industry-leading noise cancellation with crystal-clear hands-free calling, 30-hour battery life, and ultra-comfortable lightweight design.',
    price: 24999,
    originalPrice: 29999,
    category: 'Audio',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80'
    ],
    rating: 4.9,
    reviewsCount: 342,
    stock: 18,
    featured: true,
    trending: true,
    offerTag: '17% OFF'
  },
  {
    title: 'Apple Watch Ultra Titanium',
    description: 'Rugged aerospace-grade titanium case, precision dual-frequency GPS, and up to 36 hours of battery life for daily fitness and adventure.',
    price: 64999,
    originalPrice: 69999,
    category: 'Watches',
    images: [
      'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80'
    ],
    rating: 4.8,
    reviewsCount: 215,
    stock: 12,
    featured: true,
    trending: false,
    offerTag: 'SAVE ₹5,000'
  },
  {
    title: 'Nike Air Max Pulse Sneakers',
    description: 'Point-loaded Air cushioning meets street-ready breathable mesh for effortless all-day comfort and bold athletic style.',
    price: 8999,
    originalPrice: 10999,
    category: 'Footwear',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&q=80'
    ],
    rating: 4.7,
    reviewsCount: 189,
    stock: 30,
    featured: true,
    trending: true,
    offerTag: '18% OFF'
  },
  {
    title: 'Minimalist Leather Crossbody Bag',
    description: 'Crafted from full-grain vegetable-tanned leather with brushed brass hardware and dedicated organizer pockets.',
    price: 4499,
    originalPrice: 5499,
    category: 'Fashion',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80',
      'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80'
    ],
    rating: 4.6,
    reviewsCount: 94,
    stock: 22,
    featured: false,
    trending: true,
    offerTag: ''
  },
  {
    title: 'MacBook Pro Mechanical Desk Keyboard',
    description: 'Compact 75% wireless mechanical keyboard with hot-swappable tactile switches, aluminum frame, and multi-device Bluetooth.',
    price: 7999,
    originalPrice: 9999,
    category: 'Electronics',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80'
    ],
    rating: 4.8,
    reviewsCount: 167,
    stock: 25,
    featured: true,
    trending: true,
    offerTag: '20% OFF'
  },
  {
    title: 'Fujifilm X100V Compact Camera',
    description: 'Classic rangefinder-inspired design paired with a sharp 23mm f/2 lens, 4K video, and iconic film simulations.',
    price: 94999,
    originalPrice: 104999,
    category: 'Electronics',
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80'
    ],
    rating: 4.9,
    reviewsCount: 128,
    stock: 7,
    featured: true,
    trending: false,
    offerTag: ''
  },
  {
    title: 'Nordic Ceramic Espresso Set',
    description: 'Hand-glazed stoneware espresso cups and matching saucers designed for heat retention and timeless countertop elegance.',
    price: 1999,
    originalPrice: 2699,
    category: 'Home',
    images: [
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80',
      'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=800&q=80'
    ],
    rating: 4.5,
    reviewsCount: 73,
    stock: 40,
    featured: false,
    trending: true,
    offerTag: '26% OFF'
  },
  {
    title: 'Polarized Aviator Sunglasses',
    description: 'Lightweight titanium frames with anti-reflective UV400 polarized lenses for sharp clarity in bright sunlight.',
    price: 3499,
    originalPrice: 4499,
    category: 'Fashion',
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80'
    ],
    rating: 4.6,
    reviewsCount: 112,
    stock: 35,
    featured: false,
    trending: false,
    offerTag: 'HOT DEAL'
  },
  {
    title: 'Studio Monitor Bluetooth Speaker',
    description: 'Rich 360-degree spatial sound with deep bass, woven acoustic fabric, and 24-hour portable playback.',
    price: 9999,
    originalPrice: 12999,
    category: 'Audio',
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&q=80'
    ],
    rating: 4.7,
    reviewsCount: 156,
    stock: 19,
    featured: false,
    trending: true,
    offerTag: '23% OFF'
  },
  {
    title: 'Chronograph Steel Dress Watch',
    description: 'Sapphire crystal glass, brushed 316L stainless steel bracelet, and precision Japanese quartz chronograph movement.',
    price: 12999,
    originalPrice: 15999,
    category: 'Watches',
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80',
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=800&q=80'
    ],
    rating: 4.8,
    reviewsCount: 84,
    stock: 15,
    featured: true,
    trending: false,
    offerTag: ''
  },
  {
    title: 'CloudRunner Knit Running Shoes',
    description: 'Featherweight engineered knit upper with dual-density foam midsole built for effortless road miles.',
    price: 6499,
    originalPrice: 7999,
    category: 'Footwear',
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&q=80',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=800&q=80'
    ],
    rating: 4.6,
    reviewsCount: 138,
    stock: 27,
    featured: false,
    trending: true,
    offerTag: ''
  },
  {
    title: 'Smart Ambient Desk Lamp',
    description: 'Touch-dimmable warm-to-cool LED task lamp with wireless phone charging pad and anodized aluminum arm.',
    price: 2999,
    originalPrice: 3999,
    category: 'Home',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80'
    ],
    rating: 4.7,
    reviewsCount: 62,
    stock: 28,
    featured: false,
    trending: false,
    offerTag: '25% OFF'
  }
];

const seedProducts = async () => {
  const count = await Product.countDocuments();
  if (count === 0) {
    await Product.insertMany(sampleProducts);
    console.log('Seeded initial products');
  }
};

module.exports = seedProducts;
