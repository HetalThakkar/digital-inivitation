// src/lib/utils/templateThumbnail.ts
import { EditableTemplateData } from '@/lib/data/editable-templates';
import { getEditableTemplateById } from '@/lib/data/editable-templates';

// Generate a proper canvas thumbnail from editable template data
export function generateTemplateThumbnail(template: EditableTemplateData): string {
  const { width, height, background, backgroundImage, objects } = template;
  
  // Scale down for thumbnail (maintain aspect ratio)
  const scale = 0.25; // Smaller scale for better thumbnail
  const thumbWidth = width * scale;
  const thumbHeight = height * scale;
  
  // Create canvas element
  const canvas = document.createElement('canvas');
  canvas.width = thumbWidth;
  canvas.height = thumbHeight;
  const ctx = canvas.getContext('2d')!;
  
  // Fill background
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, thumbWidth, thumbHeight);
  
  // Return canvas data URL (this will be a placeholder for now)
  // In a real implementation, you'd draw the background image and objects here
  return canvas.toDataURL('image/png');
}

// Generate thumbnail for template by ID
export function getTemplateThumbnail(templateId: string): string {
  // Get the actual editable template data
  const template = getEditableTemplateById(templateId);
  
  if (template) {
    // Use the advanced thumbnail generator to show actual template content
    return createAdvancedThumbnail(template);
  }
  
  // Fallback to placeholder if template not found
  const placeholderColors = {
    '401-78234': '#FFE6F2', // Fun Birthday
    '401-67890': '#E8F5E8', // Fun Animal Birthday
    '401-11111': '#F0F8FF', // Balloon Party Fun
    '401-22222': '#FFF8DC', // Cake Celebration Fun
    '401-12345': '#F8F9FA', // Elegant Birthday
    '401-33333': '#FFFFFF', // Modern Birthday
    '401-44444': '#FFFFFF', // Simple Birthday
  };
  
  const color = placeholderColors[templateId as keyof typeof placeholderColors] || '#FFFFFF';
  
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="300" height="420" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${color}"/>
      <text x="150" y="210" font-family="Arial" font-size="24" fill="#333" text-anchor="middle">Template Not Found</text>
    </svg>
  `)}`;
}

// Alternative approach: Create a more sophisticated thumbnail generator
export function createAdvancedThumbnail(template: EditableTemplateData): string {
  const { width, height, background, objects, metadata } = template;
  
  // Scale down for thumbnail
  const scale = 0.25;
  const thumbWidth = width * scale;
  const thumbHeight = height * scale;
  
  let svg = `<svg width="${thumbWidth}" height="${thumbHeight}" xmlns="http://www.w3.org/2000/svg">`;
  
  // Add background
  svg += `<rect width="100%" height="100%" fill="${background}"/>`;
  
  // Add template objects (simplified for thumbnail)
  objects.forEach(obj => {
    if (obj.selectable === false) return; // Skip non-selectable background elements
    
    const x = obj.left * scale;
    const y = obj.top * scale;
    
    switch (obj.type) {
      case 'textbox':
        const fontSize = Math.min((obj.fontSize || 24) * scale, 16); // Cap font size
        const textY = y + fontSize;
        svg += `<text x="${x}" y="${textY}" font-family="${obj.fontFamily || 'Arial'}" font-size="${fontSize}" fill="${obj.fill || '#000000'}" text-anchor="middle" font-weight="${obj.fontWeight || 'normal'}">${obj.text || 'Text'}</text>`;
        break;
      case 'circle':
        const radius = Math.min((obj.radius || 20) * scale, 15); // Cap radius
        svg += `<circle cx="${x}" cy="${y}" r="${radius}" fill="${obj.fill || '#000000'}"/>`;
        break;
      case 'rect':
        const rectWidth = Math.min((obj.width || 100) * scale, 50);
        const rectHeight = Math.min((obj.height || 50) * scale, 30);
        svg += `<rect x="${x}" y="${y}" width="${rectWidth}" height="${rectHeight}" fill="${obj.fill || '#000000'}" rx="${(obj.rx || 0) * scale}" ry="${(obj.ry || 0) * scale}"/>`;
        break;
    }
  });
  
  svg += '</svg>';
  
  return `data:image/svg+xml;base64,${btoa(svg)}`;
} 