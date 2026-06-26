import { clsx, type ClassValue } from "clsx"

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function debounce<T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}

export function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min
}

export const projects = [
  {
    id: "aurora-island",
    title: "Aurora Island",
    category: "Private Island",
    location: "Maldives",
    description: "A $340M private island development featuring 12 ultra-luxury villas, a world-class spa, and the first underwater residence in the Indian Ocean.",
    image: "https://images.unsplash.com/photo-1573790387438-4da905039392?w=1200&q=80",
    year: "2024",
    status: "Completed",
    architect: "Adrian Delacroix",
  },
  {
    id: "vertigo-tower",
    title: "Vertigo Tower",
    category: "Iconic Landmark",
    location: "Dubai",
    description: "A 142-story residential tower with sky gardens at every 20 floors, featuring the world's highest observation deck and a private heliport.",
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1200&q=80",
    year: "2025",
    status: "In Progress",
    architect: "Elena Voss",
  },
  {
    id: "nebula-residence",
    title: "Nebula Residence",
    category: "Billionaire Residence",
    location: "Beverly Hills",
    description: "A 45,000 sq ft smart residence carved into a hillside with automated systems, a private art gallery, and a submerged car museum.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    year: "2024",
    status: "Completed",
    architect: "Marcus Webb",
  },
  {
    id: "celestial-terminal",
    title: "Celestial Terminal",
    category: "Aviation Infrastructure",
    location: "Singapore",
    description: "A 1.2M sq ft private aviation terminal with biometric security, underground hangars, and VIP suites for heads of state.",
    image: "https://images.unsplash.com/photo-1542296332-2e4473faf563?w=1200&q=80",
    year: "2026",
    status: "In Progress",
    architect: "Adrian Delacroix",
  },
  {
    id: "sierra-sanctuary",
    title: "Sierra Sanctuary",
    category: "Luxury Resort",
    location: "Swiss Alps",
    description: "An ultra-exclusive 20-suite resort at 3,000m elevation with geothermal heating, a Michelin-starred restaurant, and a crystalline infinity pool.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80",
    year: "2025",
    status: "In Progress",
    architect: "Elena Voss",
  },
  {
    id: "opal-embassy",
    title: "Opal Embassy Compound",
    category: "Embassy Compound",
    location: "Geneva",
    description: "A 200,000 sq ft diplomatic compound with state-of-the-art security, sustainable systems, and neo-classical architecture.",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
    year: "2023",
    status: "Completed",
    architect: "Marcus Webb",
  },
]

export const projectCategories = ["All", "Private Island", "Iconic Landmark", "Billionaire Residence", "Aviation Infrastructure", "Luxury Resort", "Embassy Compound"]

export const services = [
  {
    title: "Architecture",
    description: "Iconic structures that redefine skylines and create lasting legacies through innovative design and engineering excellence.",
    image: "https://images.unsplash.com/photo-1464146072230-91cabc968266?w=800&q=80",
    features: ["Concept Design", "Schematic Design", "Design Development", "Construction Documentation", "Construction Administration"],
  },
  {
    title: "Interior Design",
    description: "Immersive interior environments crafted with unparalleled attention to detail, using the finest materials and craftsmanship.",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80",
    features: ["Spatial Planning", "Material Selection", "Custom Furniture", "Lighting Design", "Art Curation"],
  },
  {
    title: "Urban Planning",
    description: "Master-planned communities and urban developments that harmonize luxury living with environmental stewardship.",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80",
    features: ["Master Planning", "Zoning Strategy", "Infrastructure Design", "Sustainability", "Community Development"],
  },
  {
    title: "Luxury Hospitality",
    description: "World-class hotels and resorts that deliver unforgettable experiences through visionary architecture and design.",
    image: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&q=80",
    features: ["Resort Design", "Spa & Wellness", "Fine Dining", "Guest Experience", "Brand Integration"],
  },
  {
    title: "Aviation Infrastructure",
    description: "Private terminals and aviation facilities that embody sophistication while meeting the highest security and operational standards.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
    features: ["Terminal Design", "Hangar Planning", "Security Systems", "VIP Lounges", "Airfield Integration"],
  },
]

export const team = [
  {
    name: "Adrian Delacroix",
    role: "Founder & Principal Architect",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    bio: "With over 30 years of experience, Adrian has designed landmark projects across 40 countries. His vision shapes every aspect of Obsidian Atelier's creative direction.",
  },
  {
    name: "Elena Voss",
    role: "Director of Design",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    bio: "Elena brings a decade of experience from Zaha Hadid Architects, specializing in parametric design and organic architectural forms.",
  },
  {
    name: "Marcus Webb",
    role: "Head of Interiors",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    bio: "Marcus has curated interiors for royalty, heads of state, and Fortune 100 billionaires, creating spaces that transcend trends.",
  },
  {
    name: "Selene Park",
    role: "Director of Sustainability",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    bio: "Selene pioneered the Net-Positive framework now adopted by the UN for luxury developments, balancing opulence with ecological responsibility.",
  },
]

export const journalArticles = [
  {
    id: "future-of-luxury-architecture",
    title: "The Future of Luxury Architecture: Beyond 2030",
    category: "Design Philosophy",
    excerpt: "Exploring how artificial intelligence, sustainable materials, and changing client expectations are reshaping the landscape of ultra-luxury architecture.",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80",
    date: "2024-12-15",
    author: "Adrian Delacroix",
    readTime: "8 min read",
  },
  {
    id: "art-of-private-island-design",
    title: "The Art of Private Island Design",
    category: "Projects",
    excerpt: "An inside look at the extraordinary challenges and opportunities of creating paradise on Earth — where nature meets uncompromising luxury.",
    image: "https://images.unsplash.com/photo-1573790387438-4da905039392?w=800&q=80",
    date: "2024-11-28",
    author: "Elena Voss",
    readTime: "12 min read",
  },
  {
    id: "sustainable-opulence",
    title: "Sustainable Opulence: Redefining Responsible Luxury",
    category: "Sustainability",
    excerpt: "How we're proving that the most luxurious buildings can also be the most sustainable through innovative technology and design.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
    date: "2024-11-10",
    author: "Selene Park",
    readTime: "10 min read",
  },
  {
    id: "craftsmanship-digital-age",
    title: "Craftsmanship in the Digital Age",
    category: "Craftsmanship",
    excerpt: "Why the most advanced digital tools are bringing us back to the fundamental principles of handcrafted excellence.",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80",
    date: "2024-10-22",
    author: "Marcus Webb",
    readTime: "6 min read",
  },
  {
    id: "designing-for-legacy",
    title: "Designing for Legacy: Architecture That Endures",
    category: "Design Philosophy",
    excerpt: "What it truly means to create buildings that will be admired for centuries, not just decades.",
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&q=80",
    date: "2024-10-05",
    author: "Adrian Delacroix",
    readTime: "9 min read",
  },
  {
    id: "psychology-of-space",
    title: "The Psychology of Space in Ultra-Luxury Design",
    category: "Design Philosophy",
    excerpt: "How spatial design influences human emotion, decision-making, and well-being at the highest levels of luxury.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
    date: "2024-09-18",
    author: "Elena Voss",
    readTime: "7 min read",
  },
]

export const journalCategories = ["All", "Design Philosophy", "Projects", "Sustainability", "Craftsmanship"]

export const awards = [
  { title: "World Architecture Festival", year: "2024", category: "Best Private Residence", project: "Nebula Residence" },
  { title: "International Design Awards", year: "2024", category: "Platinum — Architecture", project: "Aurora Island" },
  { title: "AIA Gold Medal", year: "2023", category: "Firm of the Year", project: "Obsidian Atelier" },
  { title: "Pritzker Prize Nomination", year: "2023", category: "Architecture", project: "Adrian Delacroix" },
  { title: "Dezeen Awards", year: "2023", category: "Luxury Interior of the Year", project: "Nebula Residence" },
  { title: "ArchDaily Building of the Year", year: "2023", category: "Cultural Architecture", project: "Opal Embassy Compound" },
]

export const testimonials = [
  {
    quote: "Obsidian Atelier didn't just build us a home — they created a living masterpiece that continues to reveal new layers of brilliance years later.",
    name: "Alexander Chen",
    title: "CEO, Horizon Capital",
    project: "Nebula Residence",
  },
  {
    quote: "Working with Adrian and his team was the most extraordinary creative collaboration of my life. They understood our vision better than we did.",
    name: "Victoria Ashford",
    title: "Founder, Ashford Collection",
    project: "Aurora Island",
  },
  {
    quote: "The attention to detail is almost obsessive. Every material, every junction, every shadow has been considered. That's what makes them the best.",
    name: "Sultan Al-Rashid",
    title: "Chairman, Al-Rashid Holdings",
    project: "Vertigo Tower",
  },
]
