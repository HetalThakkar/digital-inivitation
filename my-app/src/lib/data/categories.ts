// src/lib/data/categories.ts
import { Category } from '@/lib/types/template';

export const CATEGORIES: Category[] = [
  {
    slug: "invitations",
    name: "Invitations",
    description: "Beautiful invitation templates for every occasion",
    subcategories: [
      {
        slug: "wedding",
        name: "Wedding",
        description: "Elegant wedding invitations",
        themes: [
          { slug: "theme-elegant", name: "Elegant", description: "Classic and sophisticated", templateCount: 2 },
          { slug: "theme-rustic", name: "Rustic", description: "Natural and vintage-inspired", templateCount: 1 },
          { slug: "theme-modern", name: "Modern", description: "Clean contemporary styles", templateCount: 0 }
        ]
      },
      {
        slug: "birthday",
        name: "Birthday",
        description: "Fun birthday party invitations",
        themes: [
          { slug: "theme-fun", name: "Fun", description: "Colorful and energetic", templateCount: 0 },
          { slug: "theme-kids", name: "Kids", description: "Perfect for children", templateCount: 0 }
        ]
      }
    ]
  },
  {
    slug: "cards",
    name: "Cards", 
    description: "Greeting cards for all occasions",
    subcategories: [
      {
        slug: "birthday",
        name: "Birthday",
        description: "Birthday greeting cards",
        themes: [
          { slug: "theme-fun", name: "Fun", description: "Colorful and energetic", templateCount: 1 },
          { slug: "theme-kids", name: "Kids", description: "Perfect for children", templateCount: 1 }
        ]
      }
    ]
  },
  {
    slug: "announcements",
    name: "Announcements",
    description: "Share your special moments", 
    subcategories: [
      {
        slug: "graduation",
        name: "Graduation",
        description: "Celebrate graduation milestones",
        themes: [
          { slug: "theme-formal", name: "Formal", description: "Elegant academic design", templateCount: 1 }
        ]
      }
    ]
  }
];

// Helper functions
export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find(cat => cat.slug === slug);
}

export function getSubcategory(categorySlug: string, subcategorySlug: string) {
  const category = getCategoryBySlug(categorySlug);
  return category?.subcategories.find(sub => sub.slug === subcategorySlug);
}

export function getTheme(categorySlug: string, subcategorySlug: string, themeSlug: string) {
  const subcategory = getSubcategory(categorySlug, subcategorySlug);
  return subcategory?.themes.find(theme => theme.slug === themeSlug);
}