import { Template } from '@/lib/types/template.types';

const weddingSubcategories = [
  'elegant', 'rustic', 'floral-botanical', 'modern', 'simple', 
  'indian', 'vintage', 'beach', 'photo', 'destination', 'premium'
];

const styles = ['Classic', 'Modern', 'Minimalist', 'Romantic', 'Bohemian', 'Traditional', 'Watercolor', 'Geometric'];
const colors = ['Gold', 'Rose Gold', 'Navy', 'Burgundy', 'Sage Green', 'Dusty Blue', 'Blush', 'Black', 'White'];

function generateMockTemplate(index: number, subcategory: string): Template {
  const isEven = index % 2 === 0;
  const isPremium = index % 3 === 0;
  const isNew = index <= 3;
  const isFeatured = index % 5 === 0;
  
  return {
    id: `wedding-template-${subcategory}-${index}`,
    title: `${subcategory.charAt(0).toUpperCase() + subcategory.slice(1)} Wedding Invitation ${index}`,
    slug: `${subcategory}-wedding-invitation-${index}`,
    type: 'invitation',
    category: 'wedding',
    subcategory: subcategory,
    description: `Beautiful ${subcategory} wedding invitation template perfect for your special day. Customizable colors, fonts, and layout.`,
    price: isPremium ? Math.floor(Math.random() * 30) + 10 : 0,
    originalPrice: isPremium && index % 4 === 0 ? Math.floor(Math.random() * 20) + 40 : undefined,
    currency: 'USD',
    thumbnail: `https://picsum.photos/seed/wedding${index}/400/${isEven ? 600 : 500}`,
    images: [
      `https://picsum.photos/seed/wedding${index}/800/1200`,
      `https://picsum.photos/seed/wedding${index}a/800/1200`,
      `https://picsum.photos/seed/wedding${index}b/800/1200`,
    ],
    tags: ['wedding', subcategory, 'invitation', 'printable', 'customizable'],
    colors: colors.slice(index % 4, (index % 4) + 3),
    style: styles[index % styles.length],
    orientation: isEven ? 'portrait' : 'landscape',
    size: {
      width: isEven ? 5 : 7,
      height: isEven ? 7 : 5,
      unit: 'inch'
    },
    downloads: Math.floor(Math.random() * 10000) + 100,
    likes: Math.floor(Math.random() * 5000) + 50,
    rating: 3.5 + (Math.random() * 1.5),
    reviews: Math.floor(Math.random() * 500) + 10,
    isPremium,
    isFeatured,
    isNew,
    createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
    updatedAt: new Date(Date.now() - Math.random() * 1000000000).toISOString(),
  };
}

export const mockWeddingTemplates: Template[] = [];

// Generate 15-20 templates per subcategory
weddingSubcategories.forEach((subcategory) => {
  const templateCount = Math.floor(Math.random() * 6) + 15; // 15-20 templates
  for (let i = 1; i <= templateCount; i++) {
    mockWeddingTemplates.push(generateMockTemplate(i, subcategory));
  }
});

// Shuffle array for more realistic distribution
export const shuffledTemplates = [...mockWeddingTemplates].sort(() => Math.random() - 0.5);

// Helper function to get templates with filters
export function getFilteredTemplates(
  templates: Template[],
  filters: {
    subcategory?: string;
    priceRange?: 'free' | 'premium' | 'all';
    style?: string[];
    color?: string[];
    sortBy?: string;
    search?: string;
  }
): Template[] {
  let filtered = [...templates];

  // Filter by subcategory
  if (filters.subcategory) {
    filtered = filtered.filter(t => t.subcategory === filters.subcategory);
  }

  // Filter by price
  if (filters.priceRange === 'free') {
    filtered = filtered.filter(t => t.price === 0);
  } else if (filters.priceRange === 'premium') {
    filtered = filtered.filter(t => t.price > 0);
  }

  // Filter by style
  if (filters.style && filters.style.length > 0) {
    filtered = filtered.filter(t => filters.style!.includes(t.style));
  }

  // Filter by color
  if (filters.color && filters.color.length > 0) {
    filtered = filtered.filter(t => 
      t.colors.some(c => filters.color!.some(filterColor => 
        c.toLowerCase().replace(/\s+/g, '-') === filterColor.toLowerCase()
      ))
    );
  }

  // Search
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(t => 
      t.title.toLowerCase().includes(searchLower) ||
      t.description.toLowerCase().includes(searchLower) ||
      t.tags.some(tag => tag.toLowerCase().includes(searchLower))
    );
  }

  // Sort
  switch (filters.sortBy) {
    case 'newest':
      filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case 'popular':
      filtered.sort((a, b) => b.downloads - a.downloads);
      break;
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    default:
      // Default to popular
      filtered.sort((a, b) => b.downloads - a.downloads);
  }

  return filtered;
}