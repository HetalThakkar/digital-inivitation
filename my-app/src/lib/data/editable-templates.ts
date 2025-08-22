// src/lib/data/editable-templates.ts
import { Template } from '@/lib/types/template.types';

// Editable template data structure for Fabric.js editor
export interface EditableTemplateData {
  version: string;
  objects: any[];
  background: string;
  backgroundImage?: string; // URL to background image
  width: number;
  height: number;
  metadata?: {
    title: string;
    description: string;
    tags: string[];
    colors: string[];
    style: string;
  };
}

// Editable template definitions
export const EDITABLE_TEMPLATES: EditableTemplateData[] = [
  // Birthday Card - Fun Theme
  {
    version: '5.3.0',
    width: 480,
    height: 672,
    background: '#FFE6F2',
    backgroundImage: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=480&h=672&fit=crop&crop=center',
    objects: [
      // Background decorative elements
      {
        type: 'circle',
        left: 50,
        top: 50,
        radius: 30,
        fill: '#FFB6C1',
        opacity: 0.3,
        selectable: false,
        evented: false
      },
      {
        type: 'circle',
        left: 430,
        top: 100,
        radius: 25,
        fill: '#FFC0CB',
        opacity: 0.4,
        selectable: false,
        evented: false
      },
      {
        type: 'circle',
        left: 80,
        top: 600,
        radius: 20,
        fill: '#FFB6C1',
        opacity: 0.3,
        selectable: false,
        evented: false
      },
      {
        type: 'circle',
        left: 400,
        top: 620,
        radius: 35,
        fill: '#FFC0CB',
        opacity: 0.4,
        selectable: false,
        evented: false
      },
      
      // Main headline text
      {
        type: 'textbox',
        left: 240,
        top: 150,
        width: 400,
        height: 80,
        fontSize: 48,
        fontFamily: 'Comic Sans MS',
        fontWeight: 'bold',
        fill: '#FF1493',
        text: 'HAPPY BIRTHDAY!',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Subtitle text
      {
        type: 'textbox',
        left: 240,
        top: 250,
        width: 350,
        height: 60,
        fontSize: 24,
        fontFamily: 'Arial',
        fill: '#FF69B4',
        text: 'Wishing you a fantastic day filled with joy and laughter!',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Decorative border
      {
        type: 'rect',
        left: 40,
        top: 40,
        width: 400,
        height: 592,
        fill: 'transparent',
        stroke: '#FF69B4',
        strokeWidth: 3,
        strokeDashArray: [10, 5],
        selectable: false,
        evented: false
      },
      
      // Balloon decorations
      {
        type: 'circle',
        left: 120,
        top: 350,
        radius: 25,
        fill: '#FF6B6B',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 360,
        top: 380,
        radius: 30,
        fill: '#4ECDC4',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 200,
        top: 420,
        radius: 28,
        fill: '#45B7D1',
        selectable: true,
        evented: true
      },
      
      // Bottom message
      {
        type: 'textbox',
        left: 240,
        top: 550,
        width: 300,
        height: 50,
        fontSize: 20,
        fontFamily: 'Arial',
        fontStyle: 'italic',
        fill: '#FF1493',
        text: 'May all your dreams come true!',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      }
    ],
    metadata: {
      title: 'Fun Birthday Celebration',
      description: 'Colorful and energetic birthday card with editable text and decorative elements',
      tags: ['birthday', 'fun', 'colorful', 'celebration', 'balloons'],
      colors: ['#FFE6F2', '#FFB6C1', '#FFC0CB', '#FF1493', '#FF69B4', '#FF6B6B', '#4ECDC4', '#45B7D1'],
      style: 'fun'
    }
  },

  // Fun Animal Birthday Card
  {
    version: '5.3.0',
    width: 480,
    height: 672,
    background: '#E8F5E8',
    backgroundImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=480&h=672&fit=crop&crop=center',
    objects: [
      // Background grass pattern
      {
        type: 'rect',
        left: 0,
        top: 500,
        width: 480,
        height: 172,
        fill: '#90EE90',
        selectable: false,
        evented: false
      },
      
      // Animal ears (cute bunny style)
      {
        type: 'circle',
        left: 180,
        top: 80,
        radius: 35,
        fill: '#FFB6C1',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 260,
        top: 80,
        radius: 35,
        fill: '#FFB6C1',
        selectable: true,
        evented: true
      },
      
      // Animal face
      {
        type: 'circle',
        left: 240,
        top: 150,
        radius: 60,
        fill: '#FFE4B5',
        selectable: true,
        evented: true
      },
      
      // Eyes
      {
        type: 'circle',
        left: 220,
        top: 140,
        radius: 8,
        fill: '#000000',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 260,
        top: 140,
        radius: 8,
        fill: '#000000',
        selectable: true,
        evented: true
      },
      
      // Nose
      {
        type: 'circle',
        left: 240,
        top: 160,
        radius: 5,
        fill: '#FF69B4',
        selectable: true,
        evented: true
      },
      
      // Main title
      {
        type: 'textbox',
        left: 240,
        top: 280,
        width: 400,
        height: 60,
        fontSize: 36,
        fontFamily: 'Comic Sans MS',
        fontWeight: 'bold',
        fill: '#FF6B6B',
        text: 'HAPPY BIRTHDAY!',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Fun message
      {
        type: 'textbox',
        left: 240,
        top: 350,
        width: 350,
        height: 80,
        fontSize: 20,
        fontFamily: 'Comic Sans MS',
        fill: '#4A90E2',
        text: 'You\'re as cute as a button and twice as fun! Have a wonderful birthday!',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Decorative flowers
      {
        type: 'circle',
        left: 100,
        top: 450,
        radius: 15,
        fill: '#FFB6C1',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 380,
        top: 470,
        radius: 12,
        fill: '#98FB98',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 120,
        top: 520,
        radius: 18,
        fill: '#87CEEB',
        selectable: true,
        evented: true
      }
    ],
    metadata: {
      title: 'Fun Animal Birthday Card',
      description: 'Adorable animal-themed birthday card perfect for animal lovers',
      tags: ['animals', 'cute', 'fun', 'kids', 'playful'],
      colors: ['#E8F5E8', '#FFB6C1', '#FFE4B5', '#90EE90', '#FF6B6B', '#4A90E2', '#98FB98', '#87CEEB'],
      style: 'fun'
    }
  },

  // Balloon Party Fun Card
  {
    version: '5.3.0',
    width: 480,
    height: 672,
    background: '#F0F8FF',
    backgroundImage: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=480&h=672&fit=crop&crop=center',
    objects: [
      // Multiple balloons
      {
        type: 'circle',
        left: 100,
        top: 100,
        radius: 40,
        fill: '#FF6B6B',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 200,
        top: 80,
        radius: 35,
        fill: '#4ECDC4',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 300,
        top: 120,
        radius: 45,
        fill: '#45B7D1',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 380,
        top: 90,
        radius: 30,
        fill: '#96CEB4',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 150,
        top: 180,
        radius: 38,
        fill: '#FFE66D',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 250,
        top: 160,
        radius: 42,
        fill: '#FF8A80',
        selectable: true,
        evented: true
      },
      
      // Balloon strings
      {
        type: 'line',
        left: 100,
        top: 140,
        x2: 100,
        y2: 200,
        stroke: '#666666',
        strokeWidth: 2,
        selectable: false,
        evented: false
      },
      {
        type: 'line',
        left: 200,
        top: 115,
        x2: 200,
        y2: 175,
        stroke: '#666666',
        strokeWidth: 2,
        selectable: false,
        evented: false
      },
      {
        type: 'line',
        left: 300,
        top: 165,
        x2: 300,
        y2: 225,
        stroke: '#666666',
        strokeWidth: 2,
        selectable: false,
        evented: false
      },
      {
        type: 'line',
        left: 380,
        top: 120,
        x2: 380,
        y2: 180,
        stroke: '#666666',
        strokeWidth: 2,
        selectable: false,
        evented: false
      },
      {
        type: 'line',
        left: 150,
        top: 218,
        x2: 150,
        y2: 278,
        stroke: '#666666',
        strokeWidth: 2,
        selectable: false,
        evented: false
      },
      {
        type: 'line',
        left: 250,
        top: 202,
        x2: 250,
        y2: 262,
        stroke: '#666666',
        strokeWidth: 2,
        selectable: false,
        evented: false
      },
      
      // Main title
      {
        type: 'textbox',
        left: 240,
        top: 320,
        width: 400,
        height: 70,
        fontSize: 42,
        fontFamily: 'Comic Sans MS',
        fontWeight: 'bold',
        fill: '#FF6B6B',
        text: 'BIRTHDAY PARTY!',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Subtitle
      {
        type: 'textbox',
        left: 240,
        top: 400,
        width: 350,
        height: 60,
        fontSize: 22,
        fontFamily: 'Comic Sans MS',
        fill: '#4ECDC4',
        text: 'Let\'s celebrate with balloons and cake!',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Bottom message
      {
        type: 'textbox',
        left: 240,
        top: 500,
        width: 300,
        height: 50,
        fontSize: 18,
        fontFamily: 'Comic Sans MS',
        fontStyle: 'italic',
        fill: '#45B7D1',
        text: 'Wishing you a day filled with joy!',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      }
    ],
    metadata: {
      title: 'Balloon Party Fun Card',
      description: 'Colorful balloon-themed birthday card with festive design',
      tags: ['balloons', 'party', 'fun', 'colorful', 'celebration'],
      colors: ['#F0F8FF', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFE66D', '#FF8A80'],
      style: 'fun'
    }
  },

  // Cake Celebration Fun Card
  {
    version: '5.3.0',
    width: 480,
    height: 672,
    background: '#FFF8DC',
    backgroundImage: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=480&h=672&fit=crop&crop=center',
    objects: [
      // Cake base
      {
        type: 'rect',
        left: 140,
        top: 200,
        width: 200,
        height: 120,
        fill: '#FFB6C1',
        rx: 10,
        ry: 10,
        selectable: true,
        evented: true
      },
      
      // Cake top layer
      {
        type: 'rect',
        left: 160,
        top: 160,
        width: 160,
        height: 80,
        fill: '#F7DC6F',
        rx: 8,
        ry: 8,
        selectable: true,
        evented: true
      },
      
      // Cake decorations (sprinkles)
      {
        type: 'circle',
        left: 180,
        top: 180,
        radius: 3,
        fill: '#FF69B4',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 220,
        top: 175,
        radius: 3,
        fill: '#98FB98',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 260,
        top: 185,
        radius: 3,
        fill: '#87CEEB',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 300,
        top: 180,
        radius: 3,
        fill: '#FF69B4',
        selectable: true,
        evented: true
      },
      
      // Candles
      {
        type: 'rect',
        left: 200,
        top: 140,
        width: 4,
        height: 20,
        fill: '#FFD700',
        selectable: true,
        evented: true
      },
      {
        type: 'rect',
        left: 240,
        top: 140,
        width: 4,
        height: 20,
        fill: '#FFD700',
        selectable: true,
        evented: true
      },
      {
        type: 'rect',
        left: 280,
        top: 140,
        width: 4,
        height: 20,
        fill: '#FFD700',
        selectable: true,
        evented: true
      },
      
      // Candle flames
      {
        type: 'circle',
        left: 202,
        top: 135,
        radius: 6,
        fill: '#FF4500',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 242,
        top: 135,
        radius: 6,
        fill: '#FF4500',
        selectable: true,
        evented: true
      },
      {
        type: 'circle',
        left: 282,
        top: 135,
        radius: 6,
        fill: '#FF4500',
        selectable: true,
        evented: true
      },
      
      // Main title
      {
        type: 'textbox',
        left: 240,
        top: 80,
        width: 400,
        height: 60,
        fontSize: 38,
        fontFamily: 'Comic Sans MS',
        fontWeight: 'bold',
        fill: '#FF69B4',
        text: 'HAPPY BIRTHDAY!',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Cake message
      {
        type: 'textbox',
        left: 240,
        top: 380,
        width: 350,
        height: 80,
        fontSize: 20,
        fontFamily: 'Comic Sans MS',
        fill: '#E8B4CB',
        text: 'Make a wish and blow out the candles! Here\'s to another sweet year!',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Bottom decoration
      {
        type: 'rect',
        left: 40,
        top: 40,
        width: 400,
        height: 592,
        fill: 'transparent',
        stroke: '#F7DC6F',
        strokeWidth: 2,
        strokeDashArray: [8, 4],
        selectable: false,
        evented: false
      }
    ],
    metadata: {
      title: 'Cake Celebration Fun Card',
      description: 'Delicious cake-themed birthday card perfect for sweet celebrations',
      tags: ['cake', 'sweet', 'fun', 'celebration', 'dessert'],
      colors: ['#FFF8DC', '#FFB6C1', '#F7DC6F', '#FF69B4', '#98FB98', '#87CEEB', '#FFD700', '#FF4500', '#E8B4CB'],
      style: 'fun'
    }
  },

  // Elegant Birthday Card
  {
    version: '5.3.0',
    width: 480,
    height: 672,
    background: '#F8F9FA',
    objects: [
      // Elegant border
      {
        type: 'rect',
        left: 30,
        top: 30,
        width: 420,
        height: 612,
        fill: 'transparent',
        stroke: '#2C3E50',
        strokeWidth: 2,
        selectable: false,
        evented: false
      },
      
      // Inner border
      {
        type: 'rect',
        left: 50,
        top: 50,
        width: 380,
        height: 572,
        fill: 'transparent',
        stroke: '#E8B4CB',
        strokeWidth: 1,
        selectable: false,
        evented: false
      },
      
      // Decorative corner elements
      {
        type: 'path',
        left: 60,
        top: 60,
        path: 'M 0 0 L 20 0 L 20 20 L 0 20 Z',
        fill: '#E8B4CB',
        selectable: false,
        evented: false
      },
      {
        type: 'path',
        left: 400,
        top: 60,
        path: 'M 0 0 L 20 0 L 20 20 L 0 20 Z',
        fill: '#E8B4CB',
        selectable: false,
        evented: false
      },
      {
        type: 'path',
        left: 60,
        top: 592,
        path: 'M 0 0 L 20 0 L 20 20 L 0 20 Z',
        fill: '#E8B4CB',
        selectable: false,
        evented: false
      },
      {
        type: 'path',
        left: 400,
        top: 592,
        path: 'M 0 0 L 20 0 L 20 20 L 0 20 Z',
        fill: '#E8B4CB',
        selectable: false,
        evented: false
      },
      
      // Main title
      {
        type: 'textbox',
        left: 240,
        top: 180,
        width: 350,
        height: 80,
        fontSize: 42,
        fontFamily: 'Georgia',
        fontWeight: 'bold',
        fill: '#2C3E50',
        text: 'Happy Birthday',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Elegant divider
      {
        type: 'line',
        left: 140,
        top: 280,
        x2: 340,
        y2: 280,
        stroke: '#E8B4CB',
        strokeWidth: 2,
        selectable: false,
        evented: false
      },
      
      // Message text
      {
        type: 'textbox',
        left: 240,
        top: 320,
        width: 320,
        height: 120,
        fontSize: 18,
        fontFamily: 'Georgia',
        fill: '#34495E',
        text: 'On this special day, may you be surrounded by love, laughter, and all the things that bring you joy. Here\'s to another wonderful year ahead!',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Bottom signature
      {
        type: 'textbox',
        left: 240,
        top: 500,
        width: 200,
        height: 40,
        fontSize: 16,
        fontFamily: 'Georgia',
        fontStyle: 'italic',
        fill: '#E8B4CB',
        text: 'With warmest wishes',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      }
    ],
    metadata: {
      title: 'Elegant Birthday Wishes',
      description: 'Sophisticated birthday card with elegant typography and classic design elements',
      tags: ['birthday', 'elegant', 'sophisticated', 'classic', 'typography'],
      colors: ['#F8F9FA', '#2C3E50', '#E8B4CB', '#34495E'],
      style: 'elegant'
    }
  },

  // Modern Birthday Card
  {
    version: '5.3.0',
    width: 480,
    height: 672,
    background: '#FFFFFF',
    objects: [
      // Modern geometric background
      {
        type: 'rect',
        left: 0,
        top: 0,
        width: 480,
        height: 200,
        fill: '#3B82F6',
        selectable: false,
        evented: false
      },
      
      // Geometric accent
      {
        type: 'polygon',
        left: 400,
        top: 50,
        points: [
          { x: 0, y: 0 },
          { x: 60, y: 0 },
          { x: 60, y: 60 },
          { x: 0, y: 60 }
        ],
        fill: '#1E40AF',
        selectable: false,
        evented: false
      },
      
      // Main title
      {
        type: 'textbox',
        left: 240,
        top: 120,
        width: 400,
        height: 60,
        fontSize: 36,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        fill: '#FFFFFF',
        text: 'BIRTHDAY',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Subtitle
      {
        type: 'textbox',
        left: 240,
        top: 180,
        width: 300,
        height: 40,
        fontSize: 18,
        fontFamily: 'Arial',
        fill: '#FFFFFF',
        text: 'CELEBRATE TODAY',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Content area
      {
        type: 'textbox',
        left: 240,
        top: 280,
        width: 350,
        height: 100,
        fontSize: 20,
        fontFamily: 'Arial',
        fill: '#1F2937',
        text: 'Another year, another adventure! May your day be filled with happiness and your year with success.',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Modern accent line
      {
        type: 'line',
        left: 140,
        top: 420,
        x2: 340,
        y2: 420,
        stroke: '#3B82F6',
        strokeWidth: 4,
        selectable: false,
        evented: false
      },
      
      // Bottom message
      {
        type: 'textbox',
        left: 240,
        top: 480,
        width: 250,
        height: 60,
        fontSize: 16,
        fontFamily: 'Arial',
        fontStyle: 'italic',
        fill: '#6B7280',
        text: 'Wishing you all the best on your special day!',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      }
    ],
    metadata: {
      title: 'Modern Birthday Design',
      description: 'Contemporary birthday card with clean lines and modern typography',
      tags: ['birthday', 'modern', 'contemporary', 'clean', 'geometric'],
      colors: ['#FFFFFF', '#3B82F6', '#1E40AF', '#1F2937', '#6B7280'],
      style: 'modern'
    }
  },

  // Simple Birthday Card
  {
    version: '5.3.0',
    width: 480,
    height: 672,
    background: '#FFFFFF',
    objects: [
      // Simple border
      {
        type: 'rect',
        left: 40,
        top: 40,
        width: 400,
        height: 592,
        fill: 'transparent',
        stroke: '#000000',
        strokeWidth: 1,
        selectable: false,
        evented: false
      },
      
      // Main title
      {
        type: 'textbox',
        left: 240,
        top: 200,
        width: 300,
        height: 60,
        fontSize: 32,
        fontFamily: 'Arial',
        fontWeight: 'bold',
        fill: '#000000',
        text: 'Happy Birthday!',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Simple message
      {
        type: 'textbox',
        left: 240,
        top: 300,
        width: 280,
        height: 80,
        fontSize: 18,
        fontFamily: 'Arial',
        fill: '#333333',
        text: 'Wishing you a wonderful birthday filled with joy and happiness.',
        textAlign: 'center',
        originX: 'center',
        originY: 'center',
        selectable: true,
        evented: true,
        editable: true
      },
      
      // Simple decoration
      {
        type: 'circle',
        left: 240,
        top: 450,
        radius: 5,
        fill: '#000000',
        selectable: false,
        evented: false
      }
    ],
    metadata: {
      title: 'Simple Birthday Card',
      description: 'Clean and minimal birthday card design',
      tags: ['birthday', 'simple', 'minimal', 'clean'],
      colors: ['#FFFFFF', '#000000', '#333333'],
      style: 'simple'
    }
  }
];

// Helper function to get editable template by ID
export function getEditableTemplateById(id: string): EditableTemplateData | null {
  const templateMap: { [key: string]: EditableTemplateData } = {
    '401-78234': EDITABLE_TEMPLATES[0], // Fun Birthday
    '401-67890': EDITABLE_TEMPLATES[1], // Fun Animal Birthday
    '401-11111': EDITABLE_TEMPLATES[2], // Balloon Party Fun
    '401-22222': EDITABLE_TEMPLATES[3], // Cake Celebration Fun
    '401-12345': EDITABLE_TEMPLATES[4], // Elegant Birthday
    '401-33333': EDITABLE_TEMPLATES[5], // Modern Birthday
    '401-44444': EDITABLE_TEMPLATES[6], // Simple Birthday
  };
  
  return templateMap[id] || null;
}

// Helper function to get editable template by style
export function getEditableTemplatesByStyle(style: string): EditableTemplateData[] {
  return EDITABLE_TEMPLATES.filter(template => 
    template.metadata?.style === style
  );
}

// Helper function to convert editable template to Template interface
export function convertEditableToTemplate(
  editableTemplate: EditableTemplateData, 
  id: string, 
  slug: string
): Template {
  const metadata = editableTemplate.metadata!;
  
  return {
    id,
    title: metadata.title,
    slug,
    type: 'card',
    category: 'cards',
    subcategory: 'birthday',
    description: metadata.description,
    price: 0,
    currency: 'USD',
    thumbnail: `/api/templates/${id}/thumbnail`, // This would be generated from the template
    images: [`/api/templates/${id}/preview`],
    tags: metadata.tags,
    colors: metadata.colors,
    style: metadata.style,
    orientation: 'portrait',
    size: { width: 5, height: 7, unit: 'inch' },
    downloads: 1000,
    likes: 150,
    rating: 4.5,
    reviews: 50,
    isPremium: false,
    isFeatured: true,
    isNew: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
} 