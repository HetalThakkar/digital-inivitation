export interface Template {
  id: string;
  title: string;
  slug: string;
  type: 'invitation' | 'card' | 'announcement' | 'save-the-date';
  category: string;
  subcategory?: string;
  description: string;
  price: number;
  originalPrice?: number;
  currency: string;
  thumbnail: string;
  images: string[];
  tags: string[];
  colors: string[];
  style: string;
  orientation: 'portrait' | 'landscape' | 'square';
  size: {
    width: number;
    height: number;
    unit: 'inch' | 'cm';
  };
  downloads: number;
  likes: number;
  rating: number;
  reviews: number;
  isPremium: boolean;
  isFeatured: boolean;
  isNew: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TemplateFilter {
  subcategory?: string[];
  priceRange?: 'free' | 'premium' | 'all';
  style?: string[];
  color?: string | string[];
  orientation?: string[];
  sortBy?: 'popular' | 'newest' | 'price-low' | 'price-high' | 'rating';
}

export interface TemplateListResponse {
  data: Template[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  filters: {
    subcategories: Array<{ label: string; value: string; count: number }>;
    styles: Array<{ label: string; value: string; count: number }>;
    colors: Array<{ label: string; value: string; hex: string }>;
    priceRanges: Array<{ label: string; value: string; range: [number, number] }>;
  };
}

export interface TemplateQueryParams {
  type?: string;
  category?: string;
  subcategory?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  filters?: TemplateFilter;
  search?: string;
}