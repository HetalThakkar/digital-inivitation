// src/lib/types/template.ts
export interface Template {
  id: string;                    // "203-47483"
  slug: string;                  // "golden-minimalism"
  name: string;                  // "Golden Minimalism Wedding"
  category: string;              // "invitations"
  subcategory: string;           // "wedding"
  theme: string;                 // "theme-elegant"
  
  // Display
  thumbnail: string;
  description: string;
  tags: string[];
  premium: boolean;
  
  // Canvas data (for future Fabric.js)
  canvas: {
    width: number;
    height: number;
    background: string;
    objects: any[]; // Fabric.js objects
  };
  
  // Metadata
  created: Date;
  popularity: number;
}

export interface Category {
  slug: string;                  // "invitations"
  name: string;                  // "Invitations"
  description: string;
  subcategories: Subcategory[];
}

export interface Subcategory {
  slug: string;                  // "wedding"
  name: string;                  // "Wedding"
  description: string;
  themes: Theme[];
}

export interface Theme {
  slug: string;                  // "theme-elegant"
  name: string;                  // "Elegant"
  description: string;
  templateCount: number;
}