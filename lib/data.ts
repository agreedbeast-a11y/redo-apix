import { Business } from "./types";
import {
  UtensilsCrossed,
  Scissors,
  Dumbbell,
  Stethoscope,
  Camera,
  GraduationCap,
  Cake,
  Shirt,
  Home,
  Wrench,
  Sparkles,
  Coffee,
} from "lucide-react";

export const categories = [
  { name: "Restaurants & Cafes", icon: UtensilsCrossed, slug: "restaurants" },
  { name: "Salons & Spas", icon: Scissors, slug: "salons-spas" },
  { name: "Gyms & Fitness", icon: Dumbbell, slug: "gyms-fitness" },
  { name: "Doctors & Clinics", icon: Stethoscope, slug: "doctors-clinics" },
  { name: "Photographers", icon: Camera, slug: "photographers" },
  { name: "Tutors & Coaching", icon: GraduationCap, slug: "tutors-coaching" },
  { name: "Bakeries", icon: Cake, slug: "bakeries" },
  { name: "Clothing Stores", icon: Shirt, slug: "clothing-stores" },
  { name: "Real Estate", icon: Home, slug: "real-estate" },
  { name: "Auto Workshops", icon: Wrench, slug: "auto-workshops" },
  { name: "Home Services", icon: Sparkles, slug: "home-services" },
  { name: "Coffee & Bakes", icon: Coffee, slug: "coffee-bakes" },
];

export const businesses: Business[] = [
    {
    id: "9",
    slug: "investors-hub-modi-nagar",
    name: "Investors Hub",
    category: "Real Estate Consultant",
    city: "Modi Nagar",
    area: "Delhi",
    shortDescription: "The Smart Real Estate Solution",
    about: "At Investors Hub, we understand that finding your dream home or investing in the right property can be a daunting task. That’s why we’re committed to making your journey seamless and stress-free.",
    coverImage: "https://raw.githubusercontent.com/agreedbeast-a11y/images/main/IMG_2629.jpeg",
    gallery: ["https://raw.githubusercontent.com/agreedbeast-a11y/images/main/IMG_2630.jpeg", "https://raw.githubusercontent.com/agreedbeast-a11y/images/main/IMG_2633.jpeg", "https://raw.githubusercontent.com/agreedbeast-a11y/images/main/IMG_2610.jpeg", "https://raw.githubusercontent.com/agreedbeast-a11y/images/main/IMG_2611.jpeg", "https://raw.githubusercontent.com/agreedbeast-a11y/images/main/IMG_2612.jpeg", "https://raw.githubusercontent.com/agreedbeast-a11y/images/main/IMG_2613.jpeg", "https://raw.githubusercontent.com/agreedbeast-a11y/images/main/IMG_2614.jpeg", "https://raw.githubusercontent.com/agreedbeast-a11y/images/main/IMG_2616.jpeg"],
    services: [
      { id: "x1", name: "Residential Properties for Sale" },
      { id: "x2", name: "Property Buying Assistance" },
      { id: "x3", name: "Property Investment Consultation" },
    ],
    products: [
      { id: "x1", name: "Radha Kunj Township (Vrindavan)", price: "₹14,000 per sq yard." },
      { id: "x2", name: "Aspire City (Hapur, Nizampur)", price: "₹72,000 - ₹85000 per sq yard." },
      { id: "x3", name: "Omaxe BeTogether Centre Point (Ghaziabad)", price: "₹30,000  ₹50000 per sq. ft." },
      { id: "x4", name: "The Hive Mall (Nizampur, Hapur)", price: "₹15,900 - ₹21900 per sq. ft." },
      { id: "x5", name: "CKS Atom UPSIDA", price: "₹18000 - ₹25000 per sq yard" },

    ],
    offers: [
      { id: "x1", title: "Discounts and Offers Available", description: "" },
    ],
    phone: "9639014916",
    whatsapp: "9639014916",
    email: "investorshubmodinagar@gmail.com",
    instagram: "https://www.instagram.com/investorshub_modinagar?igsh=emZsYWo5d2ViOThl",
    facebook: "https://www.facebook.com/profile.php?id=61591644137830",
    address: "Office No. 11, First Floor, Dr. K. N. Modi Complex, Modinagar – 201204",
    workingHours: [
      { day: "Sunday to Saturday", hours: "10:30 AM – 6:30 PM" },
    ],
    reviews: [
      { id: "x1", name: "Aditya Nair", rating: 5, comment: "Great service and smooth experience.", date: "Recently" },
      { id: "x2", name: "Vivaan Joshi", rating: 4.5, comment: "Very professional team.", date: "Recently" },
      { id: "x3", name: "Siddharth Rao", rating: 5, comment: "Quick responses and helpful guidance.", date: "Recently" },
      { id: "x4", name: "Yash Agarwal", rating: 5, comment: "Made the process simple and hassle-free.", date: "Recently" },
      { id: "x5", name: "Dev Malhotra", rating: 4.5, comment: "Highly satisfied with the overall experience.", date: "Recently" },
      { id: "x6", name: "Nikhil Bansal", rating: 4, comment: "Friendly staff and excellent support.", date: "Recently" },
    ],
    rating: 4.6,
    reviewCount: 341,
    verified: true,
    featured: true,
  },
  {
    id: "1",
    slug: "the-clay-oven-pune",
    name: "The Clay Oven",
    category: "Restaurants & Cafes",
    subCategory: "North Indian",
    city: "Pune",
    area: "Baner",
    shortDescription: "Wood-fired North Indian cuisine in a warm, rustic setting.",
    about:
      "The Clay Oven has been serving handcrafted North Indian dishes since 2016. Every dish is prepared in a traditional clay tandoor, using recipes passed down through generations. Our cozy dining room and rooftop seating make us a favourite for family dinners and celebrations across Baner.",
    coverImage:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
      "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&q=80",
    ],
    services: [
      { id: "s1", name: "Dine In", description: "Air-conditioned hall and rooftop seating" },
      { id: "s2", name: "Home Delivery", description: "Free delivery within 5 km" },
      { id: "s3", name: "Private Party Booking", description: "Up to 60 guests" },
    ],
    products: [
      { id: "p1", name: "Tandoori Platter", price: "₹499" },
      { id: "p2", name: "Butter Chicken", price: "₹329" },
      { id: "p3", name: "Dal Makhani", price: "₹249" },
    ],
    offers: [
      { id: "o1", title: "20% off on weekday lunch", description: "Valid Mon–Fri, 12pm–3pm", validTill: "31 Aug 2026" },
    ],
    phone: "+91 98765 43210",
    whatsapp: "+91 98765 43210",
    email: "hello@theclayoven.example",
    website: "https://theclayoven.example.com",
    instagram: "https://instagram.com/theclayoven",
    facebook: "https://facebook.com/theclayoven",
    address: "Shop 4, Sunrise Arcade, Baner Road, Pune, Maharashtra 411045",
    workingHours: [
      { day: "Monday – Friday", hours: "12:00 PM – 11:00 PM" },
      { day: "Saturday – Sunday", hours: "11:00 AM – 11:30 PM" },
    ],
    reviews: [
      { id: "r1", name: "Aarav Mehta", rating: 5, comment: "Best butter chicken in Baner, hands down.", date: "2 weeks ago" },
      { id: "r2", name: "Sneha Kulkarni", rating: 4, comment: "Lovely rooftop ambience, great for evenings.", date: "1 month ago" },
    ],
    rating: 4.6,
    reviewCount: 214,
    verified: true,
    featured: true,
  },
  {
    id: "2",
    slug: "glow-studio-salon-mumbai",
    name: "Glow Studio Salon & Spa",
    category: "Salons & Spas",
    city: "Mumbai",
    area: "Bandra West",
    shortDescription: "Premium hair, skin and spa treatments for men and women.",
    about:
      "Glow Studio is Bandra's trusted destination for hair styling, skincare and relaxation therapies. Our certified experts use premium products to help you look and feel your best, whether you're prepping for a big event or simply unwinding after a long week.",
    coverImage:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80",
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80",
      "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80",
    ],
    services: [
      { id: "s1", name: "Hair Styling & Colour", price: "From ₹899" },
      { id: "s2", name: "Facial & Skin Care", price: "From ₹1,299" },
      { id: "s3", name: "Full Body Massage", price: "From ₹1,999" },
    ],
    products: [],
    offers: [
      { id: "o1", title: "Bridal package – 15% off", description: "Book 30 days in advance", validTill: "Ongoing" },
    ],
    phone: "+91 91234 56789",
    whatsapp: "+91 91234 56789",
    email: "book@glowstudio.example",
    instagram: "https://instagram.com/glowstudio",
    address: "2nd Floor, Palm Heights, Linking Road, Bandra West, Mumbai 400050",
    workingHours: [
      { day: "Tuesday – Sunday", hours: "10:00 AM – 8:30 PM" },
      { day: "Monday", hours: "Closed" },
    ],
    reviews: [
      { id: "r1", name: "Priya Shah", rating: 5, comment: "My go-to salon, always consistent quality.", date: "3 days ago" },
    ],
    rating: 4.8,
    reviewCount: 342,
    verified: true,
    featured: true,
  },
  {
    id: "3",
    slug: "ironcore-fitness-bengaluru",
    name: "IronCore Fitness Studio",
    category: "Gyms & Fitness",
    city: "Bengaluru",
    area: "Indiranagar",
    shortDescription: "Strength, functional training and personal coaching under one roof.",
    about:
      "IronCore Fitness is a boutique training studio built for real results. With certified trainers, small group sizes and personalised programmes, we help members of every fitness level build strength and confidence.",
    coverImage:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80",
    ],
    services: [
      { id: "s1", name: "Personal Training", price: "₹2,500/session" },
      { id: "s2", name: "Group Classes", price: "₹1,500/month" },
      { id: "s3", name: "Nutrition Coaching", price: "₹999/month" },
    ],
    products: [],
    offers: [{ id: "o1", title: "Free trial class", description: "First-time visitors only" }],
    phone: "+91 90909 12345",
    whatsapp: "+91 90909 12345",
    email: "train@ironcore.example",
    instagram: "https://instagram.com/ironcorefitness",
    address: "12th Main Road, Indiranagar, Bengaluru, Karnataka 560038",
    workingHours: [{ day: "Monday – Saturday", hours: "6:00 AM – 10:00 PM" }, { day: "Sunday", hours: "7:00 AM – 12:00 PM" }],
    reviews: [{ id: "r1", name: "Rahul Nair", rating: 5, comment: "Trainers actually track your progress. Love it.", date: "1 week ago" }],
    rating: 4.7,
    reviewCount: 156,
    verified: true,
    featured: false,
  },
  {
    id: "4",
    slug: "smile-care-dental-delhi",
    name: "Smile Care Dental Clinic",
    category: "Doctors & Clinics",
    subCategory: "Dentist",
    city: "New Delhi",
    area: "Rajouri Garden",
    shortDescription: "Painless, modern dental care for the whole family.",
    about:
      "Smile Care Dental Clinic combines advanced technology with a gentle touch to make every visit comfortable. From routine check-ups to cosmetic dentistry, our experienced dentists are here for your family's smile.",
    coverImage:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80",
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80",
    ],
    services: [
      { id: "s1", name: "Dental Check-up", price: "₹300" },
      { id: "s2", name: "Root Canal Treatment", price: "From ₹3,500" },
      { id: "s3", name: "Teeth Whitening", price: "₹4,999" },
    ],
    products: [],
    offers: [],
    phone: "+91 98111 22334",
    whatsapp: "+91 98111 22334",
    email: "care@smilecare.example",
    address: "B-14, Rajouri Garden, New Delhi 110027",
    workingHours: [{ day: "Monday – Saturday", hours: "9:30 AM – 7:00 PM" }, { day: "Sunday", hours: "Closed" }],
    reviews: [{ id: "r1", name: "Ananya Verma", rating: 5, comment: "Very gentle with kids, highly recommend.", date: "5 days ago" }],
    rating: 4.9,
    reviewCount: 98,
    verified: true,
    featured: true,
  },
  {
    id: "5",
    slug: "framewell-photography-jaipur",
    name: "Framewell Photography",
    category: "Photographers",
    city: "Jaipur",
    area: "C-Scheme",
    shortDescription: "Weddings, portraits and events captured with a candid eye.",
    about:
      "Framewell Photography has told over 500 love stories across Rajasthan. We specialise in candid wedding photography, pre-wedding shoots and corporate event coverage with a cinematic touch.",
    coverImage:
      "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80",
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    ],
    services: [
      { id: "s1", name: "Wedding Photography", price: "From ₹45,000" },
      { id: "s2", name: "Pre-Wedding Shoot", price: "From ₹15,000" },
      { id: "s3", name: "Event Coverage", price: "From ₹10,000/day" },
    ],
    products: [],
    offers: [],
    phone: "+91 99887 65432",
    whatsapp: "+91 99887 65432",
    email: "hello@framewell.example",
    instagram: "https://instagram.com/framewellphoto",
    address: "Shop 7, Gaurav Tower, C-Scheme, Jaipur, Rajasthan 302001",
    workingHours: [{ day: "All Days", hours: "9:00 AM – 8:00 PM" }],
    reviews: [{ id: "r1", name: "Kabir Singh", rating: 5, comment: "Captured our wedding beautifully, so candid!", date: "2 months ago" }],
    rating: 4.9,
    reviewCount: 187,
    verified: true,
    featured: false,
  },
  {
    id: "6",
    slug: "bright-minds-tutoring-hyderabad",
    name: "Bright Minds Tutoring Centre",
    category: "Tutors & Coaching",
    city: "Hyderabad",
    area: "Madhapur",
    shortDescription: "Personalised coaching for grades 6-12 and competitive exams.",
    about:
      "Bright Minds helps students build strong fundamentals through small batch sizes and personal attention. Our experienced faculty covers CBSE, ICSE and state board syllabi, along with JEE/NEET foundation programmes.",
    coverImage:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
    ],
    services: [
      { id: "s1", name: "Group Tuition (Grades 6-10)", price: "₹2,500/month" },
      { id: "s2", name: "JEE/NEET Foundation", price: "₹4,500/month" },
      { id: "s3", name: "One-on-One Coaching", price: "₹6,000/month" },
    ],
    products: [],
    offers: [{ id: "o1", title: "First month 50% off", description: "New enrolments only" }],
    phone: "+91 93456 78901",
    whatsapp: "+91 93456 78901",
    email: "admissions@brightminds.example",
    address: "Plot 22, Ayyappa Society, Madhapur, Hyderabad 500081",
    workingHours: [{ day: "Monday – Saturday", hours: "3:00 PM – 8:30 PM" }],
    reviews: [{ id: "r1", name: "Divya Reddy", rating: 5, comment: "My son's grades improved within 2 months.", date: "3 weeks ago" }],
    rating: 4.7,
    reviewCount: 76,
    verified: false,
    featured: false,
  },
  {
    id: "7",
    slug: "sweet-crumbs-bakery-chennai",
    name: "Sweet Crumbs Bakery",
    category: "Bakeries",
    city: "Chennai",
    area: "Adyar",
    shortDescription: "Fresh artisan cakes, pastries and custom celebration bakes.",
    about:
      "Sweet Crumbs is a home-grown bakery known for eggless cakes, French pastries and custom celebration designs. Every order is baked fresh, using quality ingredients and a whole lot of love.",
    coverImage:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80",
      "https://images.unsplash.com/photo-1464195244916-405fa0a82545?w=800&q=80",
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=800&q=80",
    ],
    services: [{ id: "s1", name: "Custom Cake Orders", description: "48-hour advance notice" }],
    products: [
      { id: "p1", name: "Chocolate Truffle Cake (1kg)", price: "₹699" },
      { id: "p2", name: "Red Velvet Pastry", price: "₹99" },
      { id: "p3", name: "Assorted Cookie Box", price: "₹349" },
    ],
    offers: [],
    phone: "+91 95000 11223",
    whatsapp: "+91 95000 11223",
    email: "orders@sweetcrumbs.example",
    instagram: "https://instagram.com/sweetcrumbsbakery",
    address: "18/2, Gandhi Nagar Main Road, Adyar, Chennai 600020",
    workingHours: [{ day: "Tuesday – Sunday", hours: "10:00 AM – 9:00 PM" }, { day: "Monday", hours: "Closed" }],
    reviews: [{ id: "r1", name: "Meera Iyer", rating: 5, comment: "The best eggless cakes in Adyar!", date: "4 days ago" }],
    rating: 4.8,
    reviewCount: 128,
    verified: true,
    featured: true,
  },
  {
    id: "8",
    slug: "urban-thread-clothing-ahmedabad",
    name: "Urban Thread",
    category: "Clothing Stores",
    city: "Ahmedabad",
    area: "Navrangpura",
    shortDescription: "Contemporary ethnic and fusion wear for men and women.",
    about:
      "Urban Thread curates the latest in ethnic and fusion fashion, blending traditional craftsmanship with modern silhouettes. Visit us for festive wear, everyday staples and custom tailoring.",
    coverImage:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80",
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
    ],
    services: [{ id: "s1", name: "Custom Tailoring", description: "7-10 day turnaround" }],
    products: [
      { id: "p1", name: "Embroidered Kurta Set", price: "₹1,899" },
      { id: "p2", name: "Fusion Indo-Western Dress", price: "₹2,499" },
    ],
    offers: [{ id: "o1", title: "Flat 30% off festive collection", description: "Limited period offer" }],
    phone: "+91 97800 33445",
    whatsapp: "+91 97800 33445",
    email: "store@urbanthread.example",
    instagram: "https://instagram.com/urbanthreadstore",
    address: "Shop 5, Ellisbridge Complex, Navrangpura, Ahmedabad 380009",
    workingHours: [{ day: "All Days", hours: "10:30 AM – 9:00 PM" }],
    reviews: [{ id: "r1", name: "Nikhil Shah", rating: 4, comment: "Great collection, good fabric quality.", date: "2 weeks ago" }],
    rating: 4.5,
    reviewCount: 63,
    verified: false,
    featured: false,
  },
];

export const stats = [
  { label: "Businesses Onboarded", value: "1,200+" },
  { label: "Cities Covered", value: "45+" },
  { label: "Leads Generated Monthly", value: "18,000+" },
  { label: "Average Rating", value: "4.8 / 5" },
];

export const testimonials = [
  {
    name: "Rohan Deshmukh",
    business: "Owner, The Clay Oven",
    quote:
      "RedoApix gave our restaurant a proper online identity. We now get table bookings directly through WhatsApp every single day.",
  },
  {
    name: "Anjali Kapoor",
    business: "Founder, Glow Studio Salon",
    quote:
      "The QR code on our counter has become our biggest source of new clients. Setup took less than a day.",
  },
  {
    name: "Vikram Rao",
    business: "IronCore Fitness Studio",
    quote:
      "Simple, elegant, and it actually works. Our free trial sign-ups doubled after listing on RedoApix.",
  },
];

export const faqs = [
  {
    question: "What exactly does RedoApix do?",
    answer:
      "We build a premium mini-website for your business inside our directory, complete with a shareable QR code, lead capture form, and everything customers need to contact and visit you.",
  },
  {
    question: "Do I need any technical knowledge to get listed?",
    answer:
      "None at all. Our team collects your business details, photos and offers, and we set up your page for you.",
  },
  {
    question: "How much does it cost?",
    answer:
      "We offer flexible plans for small businesses. Book a free meeting with our team and we'll recommend the best plan for your goals and budget.",
  },
  {
    question: "Can I update my business page after it's live?",
    answer:
      "Yes, you can request updates anytime — new photos, offers, working hours or services — through our support team.",
  },
  {
    question: "What is the QR code lead form for?",
    answer:
      "Every business gets a unique QR code. When customers scan it, they enter their name and phone number before viewing your page, so you capture a lead with every scan.",
  },
];
