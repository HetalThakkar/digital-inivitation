// src/lib/data/templates.ts
import { Template } from '@/lib/types/template';

export const MOCK_TEMPLATES: Template[] = [
  {
    id: "203-47483",
    slug: "golden-minimalism",
    name: "Golden Minimalism Wedding",
    category: "invitations",
    subcategory: "wedding",
    theme: "theme-elegant",
    thumbnail: "/templates/golden-minimalism-thumb.jpg",
    description: "Elegant gold and white wedding invitation with minimalist design",
    tags: ["elegant", "gold", "minimalist", "luxury"],
    premium: false,
    canvas: { width: 800, height: 1000, background: "#ffffff", objects: [] },
    created: new Date("2024-01-15"),
    popularity: 85
  },
  {
    id: "105-23891",
    slug: "elegant-floral",
    name: "Elegant Floral Wedding",
    category: "invitations",
    subcategory: "wedding",
    theme: "theme-elegant",
    thumbnail: "/templates/elegant-floral-thumb.jpg",
    description: "Beautiful floral wedding invitation with elegant typography",
    tags: ["floral", "elegant", "romantic", "classic"],
    premium: true,
    canvas: { width: 800, height: 1000, background: "#f8f9fa", objects: [] },
    created: new Date("2024-02-20"),
    popularity: 92
  },
  {
    id: "301-55672",
    slug: "modern-rustic",
    name: "Modern Rustic Wedding",
    category: "invitations",
    subcategory: "wedding",
    theme: "theme-rustic",
    thumbnail: "/templates/modern-rustic-thumb.jpg",
    description: "Rustic charm meets modern design in this wedding invitation",
    tags: ["rustic", "modern", "wood", "natural"],
    premium: false,
    canvas: { width: 800, height: 1000, background: "#f5f3f0", objects: [] },
    created: new Date("2024-03-10"),
    popularity: 78
  },
  // Birthday Card Templates
  {
    id: "401-78234",
    slug: "birthday-blast",
    name: "Birthday Blast Fun",
    category: "cards",
    subcategory: "birthday",
    theme: "theme-fun",
    thumbnail: "/templates/birthday-blast-thumb.jpg",
    description: "Colorful and energetic birthday card design",
    tags: ["fun", "colorful", "party", "celebration"],
    premium: false,
    canvas: { width: 600, height: 800, background: "#ff6b6b", objects: [] },
    created: new Date("2024-01-20"),
    popularity: 88
  },
  {
    id: "402-91245",
    slug: "kids-party",
    name: "Kids Party Special",
    category: "cards",
    subcategory: "birthday",
    theme: "theme-kids",
    thumbnail: "/templates/kids-party-thumb.jpg",
    description: "Perfect for children's birthday celebrations",
    tags: ["kids", "cartoon", "playful", "bright"],
    premium: true,
    canvas: { width: 600, height: 800, background: "#ffeaa7", objects: [] },
    created: new Date("2024-02-15"),
    popularity: 91
  },
  // Graduation Announcements
  {
    id: "501-33456",
    slug: "graduation-formal",
    name: "Formal Graduation",
    category: "announcements",
    subcategory: "graduation",
    theme: "theme-formal",
    thumbnail: "/templates/graduation-formal-thumb.jpg",
    description: "Elegant graduation announcement design",
    tags: ["formal", "academic", "elegant", "achievement"],
    premium: false,
    canvas: { width: 700, height: 900, background: "#2d3436", objects: [] },
    created: new Date("2024-03-05"),
    popularity: 76
  }
];

// Helper functions
export function getTemplateById(id: string): Template | undefined {
  return MOCK_TEMPLATES.find(template => template.id === id);
}

export function getTemplatesByTheme(category: string, subcategory: string, theme: string): Template[] {
  return MOCK_TEMPLATES.filter(template => 
    template.category === category && 
    template.subcategory === subcategory && 
    template.theme === theme
  );
}

export function getTemplatesBySubcategory(category: string, subcategory: string): Template[] {
  return MOCK_TEMPLATES.filter(template => 
    template.category === category && 
    template.subcategory === subcategory
  );
}

export function getTemplatesByCategory(category: string): Template[] {
  return MOCK_TEMPLATES.filter(template => template.category === category);
}