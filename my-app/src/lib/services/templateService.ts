import { Template, TemplateListResponse, TemplateQueryParams } from '@/lib/types/template.types';
import { ENHANCED_MOCK_TEMPLATES } from '@/lib/data/enhanced-templates';

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3001/api';
const API_TIMEOUT = 10000; // 10 seconds

// API Response Types
interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

interface ApiError {
  message: string;
  status: number;
  code?: string;
}

class TemplateService {
  private mockDelay = 300; // Simulate API delay

  private async simulateDelay() {
    if (process.env.NODE_ENV === 'development' && !process.env.NEXT_PUBLIC_USE_REAL_API) {
      await new Promise(resolve => setTimeout(resolve, this.mockDelay));
    }
  }

  private async makeApiRequest<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, { ...defaultOptions, ...options });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw new Error(`API request failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Main method to get templates - will use API or fallback to mock data
  async getTemplates(params: TemplateQueryParams): Promise<TemplateListResponse> {
    await this.simulateDelay();

    // Check if we should use real API
    if (process.env.NEXT_PUBLIC_USE_REAL_API === 'true') {
      return this.getTemplatesFromAPI(params);
    }

    // Fallback to mock data
    return this.getTemplatesFromMock(params);
  }

  // API implementation
  private async getTemplatesFromAPI(params: TemplateQueryParams): Promise<TemplateListResponse> {
    try {
      const queryParams = new URLSearchParams();
      
      if (params.category) queryParams.append('category', params.category);
      if (params.subcategory) queryParams.append('subcategory', params.subcategory);
      if (params.page) queryParams.append('page', params.page.toString());
      if (params.limit) queryParams.append('limit', params.limit.toString());
      if (params.sortBy) queryParams.append('sortBy', params.sortBy);
      if (params.search) queryParams.append('search', params.search);
      
      // Add filters
      if (params.filters) {
        Object.entries(params.filters).forEach(([key, value]) => {
          if (value) queryParams.append(`filter_${key}`, value.toString());
        });
      }

      const response = await this.makeApiRequest<TemplateListResponse>(`/templates?${queryParams}`);
      
      if (!response.success) {
        throw new Error(response.message || 'Failed to fetch templates');
      }

      return response.data;
    } catch (error) {
      console.error('Failed to fetch templates from API, falling back to mock data:', error);
      return this.getTemplatesFromMock(params);
    }
  }

  // Mock data implementation
  private async getTemplatesFromMock(params: TemplateQueryParams): Promise<TemplateListResponse> {
    const {
      category = 'cards',
      subcategory = 'birthday',
      page = 1,
      limit = 24,
      sortBy = 'popular',
      filters = {},
      search
    } = params;

    // Filter templates based on parameters
    let templates = ENHANCED_MOCK_TEMPLATES.filter(template => {
      // Category filter
      if (category && template.category !== category) return false;
      
      // Subcategory filter
      if (subcategory && template.subcategory !== subcategory) return false;
      
      // Search filter
      if (search) {
        const searchLower = search.toLowerCase();
        const matchesSearch = 
          template.title.toLowerCase().includes(searchLower) ||
          template.description.toLowerCase().includes(searchLower) ||
          template.tags.some(tag => tag.toLowerCase().includes(searchLower));
        if (!matchesSearch) return false;
      }
      
      // Price filter
      if (filters.priceRange) {
        if (filters.priceRange === 'free' && template.price !== 0) return false;
        if (filters.priceRange === 'premium' && template.price === 0) return false;
      }
      
      // Style filter
      if (filters.style) {
        const styleFilter = Array.isArray(filters.style) ? filters.style : [filters.style];
        if (!styleFilter.includes(template.style)) return false;
      }
      
      // Color filter
      if (filters.color) {
        const colorFilter = Array.isArray(filters.color) ? filters.color : [filters.color];
        if (!template.colors.some(c => colorFilter.some(filterColor => c.toLowerCase().includes(filterColor.toLowerCase())))) return false;
      }
      
      return true;
    });

    // Sort templates
    switch (sortBy) {
      case 'newest':
        templates.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'rating':
        templates.sort((a, b) => b.rating - a.rating);
        break;
      case 'price-low':
        templates.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        templates.sort((a, b) => b.price - a.price);
        break;
      case 'downloads':
        templates.sort((a, b) => b.downloads - a.downloads);
        break;
      default: // popular
        templates.sort((a, b) => (b.downloads + b.likes) - (a.downloads + a.likes));
    }

    // Calculate pagination
    const total = templates.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedTemplates = templates.slice(startIndex, endIndex);

    // Generate filter options
    const availableFilters = this.getAvailableFilters(ENHANCED_MOCK_TEMPLATES);

    return {
      data: paginatedTemplates,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      },
      filters: availableFilters
    };
  }

  // Get template by ID
  async getTemplateById(id: string): Promise<Template | null> {
    await this.simulateDelay();

    if (process.env.NEXT_PUBLIC_USE_REAL_API === 'true') {
      try {
        const response = await this.makeApiRequest<Template>(`/templates/${id}`);
        return response.success ? response.data : null;
      } catch (error) {
        console.error('Failed to fetch template from API, falling back to mock data:', error);
      }
    }

    return ENHANCED_MOCK_TEMPLATES.find(t => t.id === id) || null;
  }

  // Get template by slug
  async getTemplateBySlug(slug: string): Promise<Template | null> {
    await this.simulateDelay();

    if (process.env.NEXT_PUBLIC_USE_REAL_API === 'true') {
      try {
        const response = await this.makeApiRequest<Template>(`/templates/slug/${slug}`);
        return response.success ? response.data : null;
      } catch (error) {
        console.error('Failed to fetch template from API, falling back to mock data:', error);
      }
    }

    return ENHANCED_MOCK_TEMPLATES.find(t => t.slug === slug) || null;
  }

  // Get templates by theme (for the current routing structure)
  async getTemplatesByTheme(category: string, subcategory: string, theme: string): Promise<Template[]> {
    await this.simulateDelay();

    if (process.env.NEXT_PUBLIC_USE_REAL_API === 'true') {
      try {
        const response = await this.makeApiRequest<Template[]>(
          `/templates/theme?category=${category}&subcategory=${subcategory}&theme=${theme}`
        );
        return response.success ? response.data : [];
      } catch (error) {
        console.error('Failed to fetch templates from API, falling back to mock data:', error);
      }
    }

    return ENHANCED_MOCK_TEMPLATES.filter(template => 
      template.category === category && 
      template.subcategory === subcategory &&
      template.style === theme.replace('theme-', '')
    );
  }

  // Generate available filters from templates
  private getAvailableFilters(templates: Template[]) {
    const subcategories = Array.from(new Set(templates.map(t => t.subcategory).filter(Boolean))).map(subcategory => ({
      label: subcategory!.charAt(0).toUpperCase() + subcategory!.slice(1).replace('-', ' '),
      value: subcategory!,
      count: templates.filter(t => t.subcategory === subcategory).length
    }));

    const styles = Array.from(new Set(templates.map(t => t.style))).map(style => ({
      label: style.charAt(0).toUpperCase() + style.slice(1),
      value: style,
      count: templates.filter(t => t.style === style).length
    }));

    const colors = Array.from(new Set(templates.flatMap(t => t.colors))).map(color => ({
      label: color,
      value: color.toLowerCase(),
      hex: color,
      count: templates.filter(t => t.colors.includes(color)).length
    }));

    const priceRanges = [
      { label: 'Free', value: 'free', range: [0, 0] as [number, number], count: templates.filter(t => t.price === 0).length },
      { label: 'Premium', value: 'premium', range: [1, 999] as [number, number], count: templates.filter(t => t.price > 0).length }
    ];

    const orientations = Array.from(new Set(templates.map(t => t.orientation))).map(orientation => ({
      label: orientation.charAt(0).toUpperCase() + orientation.slice(1),
      value: orientation,
      count: templates.filter(t => t.orientation === orientation).length
    }));

    return {
      subcategories,
      styles,
      colors,
      priceRanges
    };
  }

  // Health check method
  async healthCheck(): Promise<boolean> {
    try {
      const response = await this.makeApiRequest<{ status: string }>('/health');
      return response.success && response.data.status === 'ok';
    } catch (error) {
      console.error('API health check failed:', error);
      return false;
    }
  }
}

export const templateService = new TemplateService();