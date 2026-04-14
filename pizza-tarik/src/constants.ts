import { Utensils, Car, Truck, Wifi, Users, Accessibility } from 'lucide-react';
import { NavItem, Stat, ExperienceItem, MenuItem, Article, Testimonial } from './types';

export const LOGO_URL = "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=150&q=80";

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Articles', href: '#articles' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export const STATS: Stat[] = [
  { label: 'Rating', value: 4.7, suffix: '', icon: '⭐' },
  { label: 'Reviews', value: 1237, suffix: '', icon: '👥' },
  { label: 'Price Range', value: 25, prefix: 'Rp ', suffix: '–50 rb', icon: '💰' },
];

export const EXPERIENCES: ExperienceItem[] = [
  { title: 'Dine-in', icon: Utensils, description: 'Elegant indoor and outdoor seating' },
  { title: 'Drive-thru', icon: Car, description: 'Quick and convenient pickup' },
  { title: 'Delivery', icon: Truck, description: 'Fresh to your doorstep' },
  { title: 'Wi-Fi', icon: Wifi, description: 'High-speed internet for guests' },
  { title: 'Family Friendly', icon: Users, description: 'Perfect for all generations' },
  { title: 'Accessible', icon: Accessibility, description: 'Inclusive environment for all' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Beef Supreme Pizza',
    description: 'Pizza panjang 25cm dengan topping daging sapi premium dan limpahan keju mozzarella.',
    price: 'Rp 35.000',
    category: 'Makanan Nusantara',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80',
  },
  {
    id: '2',
    name: 'Chicken Mushroom',
    description: 'Paduan ayam panggang dan jamur segar dengan saus spesial Pizza Tarik.',
    price: 'Rp 32.000',
    category: 'Makanan Nusantara',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
  },
  {
    id: '3',
    name: 'Cheese Lover',
    description: 'Ekstra keju mozzarella yang super melimpah, dijamin puas tarikannya!',
    price: 'Rp 30.000',
    category: 'Makanan Nusantara',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80',
  },
  {
    id: '4',
    name: 'Spicy Tuna',
    description: 'Topping ikan tuna pedas gurih yang cocok untuk pecinta makanan pedas.',
    price: 'Rp 34.000',
    category: 'Makanan Nusantara',
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&q=80',
  },
  {
    id: '5',
    name: 'Meat Craver',
    description: 'Kombinasi sosis, pepperoni, dan daging sapi cincang yang melimpah.',
    price: 'Rp 38.000',
    category: 'Makanan Nusantara',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&q=80',
  },
  {
    id: '6',
    name: 'Veggie Garden',
    description: 'Pilihan sehat dengan topping sayuran segar, jagung manis, dan paprika.',
    price: 'Rp 28.000',
    category: 'Makanan Nusantara',
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&q=80',
  },
  {
    id: '7',
    name: 'Korean BBQ Beef',
    description: 'Sensasi rasa Korea dengan irisan daging sapi bumbu bulgogi manis gurih.',
    price: 'Rp 36.000',
    category: 'Makanan Nusantara',
    image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&q=80',
  },
  {
    id: '8',
    name: 'Hawaiian Chicken',
    description: 'Perpaduan unik ayam panggang dan potongan nanas segar yang asam manis.',
    price: 'Rp 32.000',
    category: 'Makanan Nusantara',
    image: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=400&q=80',
  },
  {
    id: '9',
    name: 'Choco Cheese',
    description: 'Pizza manis dengan taburan cokelat leleh dan keju mozzarella.',
    price: 'Rp 25.000',
    category: 'Dessert',
    image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=400&q=80',
  },
  {
    id: '10',
    name: 'Matcha Tarik',
    description: 'Minuman segar rasa matcha premium dengan susu segar.',
    price: 'Rp 15.000',
    category: 'Minuman',
    image: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=400&q=80',
  },
  {
    id: '11',
    name: 'Lemon Tea',
    description: 'Es teh lemon segar yang cocok untuk menemani makan pizza.',
    price: 'Rp 12.000',
    category: 'Minuman',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80',
  },
  {
    id: '12',
    name: 'French Fries',
    description: 'Kentang goreng renyah dengan taburan bumbu rahasia Pizza Tarik.',
    price: 'Rp 18.000',
    category: 'Snack',
    image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=400&q=80',
  }
];

export const ARTICLES: Article[] = [
  {
    id: '1',
    title: 'Inovasi Pizza Panjang 25cm',
    excerpt: 'Mengenal lebih dekat inovasi Korean Long Pizza yang sedang viral...',
    content: 'Pizza Tarik hadir dengan inovasi unik yang belum pernah ada sebelumnya di Indonesia: Korean Long Pizza sepanjang 25cm! Bentuknya yang memanjang tidak hanya unik secara visual, tetapi juga sangat praktis untuk dinikmati sendiri maupun berbagi dengan teman. Dibuat dengan adonan yang lembut di dalam dan renyah di luar, setiap gigitan memberikan sensasi yang tak terlupakan. Keju mozzarella yang melimpah memastikan setiap tarikan keju (cheese pull) selalu memuaskan para pecinta keju.',
    date: 'Oct 12, 2023',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    title: 'Rahasia Keju Mozzarella Kami',
    excerpt: 'Mengapa keju di Pizza Tarik bisa ditarik begitu panjang?',
    content: 'Rahasia utama dari "tarikan" ikonik Pizza Tarik terletak pada pemilihan keju mozzarella premium kami. Kami menggunakan campuran khusus dari beberapa jenis keju mozzarella berkualitas tinggi yang dilelehkan pada suhu yang tepat. Proses pemanggangan yang sempurna memastikan keju meleleh dengan merata tanpa menjadi keras, sehingga menghasilkan tekstur yang sangat elastis dan rasa gurih yang kaya. Itulah mengapa setiap porsi Pizza Tarik selalu menjanjikan pengalaman cheese pull yang spektakuler.',
    date: 'Nov 05, 2023',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    title: 'Ekspansi ke 40+ Cabang',
    excerpt: 'Perjalanan Pizza Tarik dari satu gerai hingga puluhan cabang...',
    content: 'Berawal dari satu gerai kecil di Surabaya pada tahun 2023, Pizza Tarik kini telah berkembang pesat dengan lebih dari 40 cabang yang tersebar di Jawa Timur, Jawa Tengah, Bali, hingga Jabodetabek. Kesuksesan ini tidak lepas dari antusiasme luar biasa masyarakat terhadap konsep Korean Long Pizza kami. Kami terus berkomitmen untuk menjaga kualitas rasa dan pelayanan di setiap cabang, serta berinovasi dengan menu-menu baru yang disesuaikan dengan selera lokal. Target kami adalah membawa kebahagiaan Pizza Tarik ke seluruh penjuru Indonesia.',
    date: 'Dec 01, 2023',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Food Critic',
    content: 'The best Indonesian dining experience in the city. The atmosphere is unmatched.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    id: '2',
    name: 'Budi Santoso',
    role: 'Local Resident',
    content: 'Authentic flavors that remind me of home, but with a beautiful modern twist.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=budi',
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'Travel Blogger',
    content: 'A must-visit for anyone looking for premium Indonesian cuisine.',
    rating: 4,
    avatar: 'https://i.pravatar.cc/150?u=elena',
  },
];
