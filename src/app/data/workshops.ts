export interface Workshop {
  id: string;
  title: string;
  category: string;
  instructor: string;
  instructorAvatar: string;
  rating: number;
  reviews: number;
  price: number;
  duration: string;
  level: string;
  image: string;
  description: string;
  location: string;
  date: string;
  time: string;
  maxParticipants: number;
  currentParticipants: number;
  skills: string[];
  materials: string[];
}

export const workshops: Workshop[] = [
  {
    id: "1",
    title: "Introduction to Pottery: Hand-Building Basics",
    category: "Pottery",
    instructor: "Sarah Chen",
    instructorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    rating: 4.8,
    reviews: 124,
    price: 65,
    duration: "3 hours",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&h=600&fit=crop",
    description: "Learn the fundamentals of hand-building pottery techniques including pinch pots, coil building, and slab construction. Perfect for complete beginners who want to explore ceramic arts.",
    location: "Clay Studio, Downtown Arts District",
    date: "2026-04-05",
    time: "2:00 PM - 5:00 PM",
    maxParticipants: 12,
    currentParticipants: 8,
    skills: ["Hand-building", "Clay preparation", "Basic shaping", "Surface decoration"],
    materials: ["All clay and tools provided", "Apron", "Firing included"]
  },
  {
    id: "2",
    title: "JavaScript for Beginners: Build Your First App",
    category: "Coding",
    instructor: "Marcus Johnson",
    instructorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    rating: 4.9,
    reviews: 203,
    price: 55,
    duration: "4 hours",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop",
    description: "Build a real interactive web application from scratch! Learn JavaScript fundamentals, DOM manipulation, and event handling through hands-on project work.",
    location: "TechHub Workspace, Silicon Valley",
    date: "2026-04-08",
    time: "6:00 PM - 10:00 PM",
    maxParticipants: 20,
    currentParticipants: 15,
    skills: ["JavaScript basics", "DOM manipulation", "Event handling", "Debugging"],
    materials: ["Laptop required", "Code editor installed", "All resources provided"]
  },
  {
    id: "3",
    title: "Italian Cuisine: Fresh Pasta Making",
    category: "Cooking",
    instructor: "Isabella Romano",
    instructorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    rating: 5.0,
    reviews: 89,
    price: 75,
    duration: "2.5 hours",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop",
    description: "Master the art of making authentic Italian pasta from scratch. Learn to make fettuccine, ravioli, and perfect pasta dough. Enjoy your creations at the end!",
    location: "Culinary Kitchen, Little Italy",
    date: "2026-04-12",
    time: "11:00 AM - 1:30 PM",
    maxParticipants: 16,
    currentParticipants: 12,
    skills: ["Dough making", "Rolling techniques", "Pasta shaping", "Sauce pairing"],
    materials: ["All ingredients provided", "Take-home recipes", "Apron included"]
  },
  {
    id: "4",
    title: "Advanced Wheel Throwing Techniques",
    category: "Pottery",
    instructor: "David Kim",
    instructorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
    rating: 4.7,
    reviews: 67,
    price: 85,
    duration: "3.5 hours",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=800&h=600&fit=crop",
    description: "Take your pottery skills to the next level. Focus on throwing larger pieces, advanced centering, and creating uniform sets. Previous wheel experience required.",
    location: "Clay Studio, Downtown Arts District",
    date: "2026-04-15",
    time: "1:00 PM - 4:30 PM",
    maxParticipants: 10,
    currentParticipants: 6,
    skills: ["Advanced centering", "Large form throwing", "Trimming", "Glazing techniques"],
    materials: ["All clay and tools provided", "Apron", "Firing and glazing included"]
  },
  {
    id: "5",
    title: "React & TypeScript: Modern Web Development",
    category: "Coding",
    instructor: "Emily Watson",
    instructorAvatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&h=150&fit=crop",
    rating: 4.9,
    reviews: 156,
    price: 95,
    duration: "5 hours",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop",
    description: "Build modern, type-safe web applications with React and TypeScript. Learn hooks, state management, and best practices for professional development.",
    location: "TechHub Workspace, Silicon Valley",
    date: "2026-04-18",
    time: "10:00 AM - 3:00 PM",
    maxParticipants: 18,
    currentParticipants: 14,
    skills: ["React hooks", "TypeScript basics", "Component design", "State management"],
    materials: ["Laptop required", "Node.js installed", "GitHub account"]
  },
  {
    id: "6",
    title: "French Pastry: Croissants & Éclairs",
    category: "Cooking",
    instructor: "Pierre Dubois",
    instructorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    rating: 4.8,
    reviews: 112,
    price: 89,
    duration: "4 hours",
    level: "Intermediate",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=600&fit=crop",
    description: "Master the delicate techniques of French pastry making. Create flaky croissants and elegant éclairs with proper lamination and choux pastry methods.",
    location: "Culinary Kitchen, Little Italy",
    date: "2026-04-20",
    time: "9:00 AM - 1:00 PM",
    maxParticipants: 14,
    currentParticipants: 10,
    skills: ["Lamination", "Choux pastry", "Pastry cream", "Glazing"],
    materials: ["All ingredients provided", "Recipe booklet", "Apron and storage containers"]
  },
  {
    id: "7",
    title: "Ceramic Glazing & Surface Design",
    category: "Pottery",
    instructor: "Sarah Chen",
    instructorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    rating: 4.9,
    reviews: 78,
    price: 70,
    duration: "3 hours",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800&h=600&fit=crop",
    description: "Explore the world of ceramic glazes and decorative techniques. Learn layering, wax resist, sgraffito, and more to create stunning finished pieces.",
    location: "Clay Studio, Downtown Arts District",
    date: "2026-04-22",
    time: "3:00 PM - 6:00 PM",
    maxParticipants: 12,
    currentParticipants: 7,
    skills: ["Glaze application", "Layering techniques", "Surface decoration", "Color theory"],
    materials: ["Bisque pieces provided", "All glazes and tools", "Firing included"]
  },
  {
    id: "8",
    title: "Python for Data Science",
    category: "Coding",
    instructor: "Alex Rodriguez",
    instructorAvatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop",
    rating: 4.7,
    reviews: 134,
    price: 79,
    duration: "4.5 hours",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=600&fit=crop",
    description: "Get started with Python for data analysis. Learn pandas, numpy, and data visualization basics through real-world datasets and practical exercises.",
    location: "TechHub Workspace, Silicon Valley",
    date: "2026-04-25",
    time: "1:00 PM - 5:30 PM",
    maxParticipants: 20,
    currentParticipants: 16,
    skills: ["Python basics", "Pandas", "Data visualization", "Data cleaning"],
    materials: ["Laptop required", "Python installed", "Course materials provided"]
  },
  {
    id: "9",
    title: "Asian Fusion: Sushi & Dim Sum",
    category: "Cooking",
    instructor: "Yuki Tanaka",
    instructorAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop",
    rating: 5.0,
    reviews: 145,
    price: 85,
    duration: "3.5 hours",
    level: "Beginner",
    image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop",
    description: "Learn the art of sushi rolling and dim sum creation. Master knife skills, rice preparation, and traditional folding techniques for dumplings.",
    location: "Culinary Kitchen, Little Italy",
    date: "2026-04-28",
    time: "5:00 PM - 8:30 PM",
    maxParticipants: 16,
    currentParticipants: 13,
    skills: ["Sushi rolling", "Rice preparation", "Dumpling folding", "Knife skills"],
    materials: ["All ingredients provided", "Chef's knife available", "Take-home containers"]
  }
];

export const categories = ["All", "Pottery", "Coding", "Cooking"];
export const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];
