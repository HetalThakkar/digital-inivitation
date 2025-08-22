# 🎨 Next.js Template Design Platform

A modern, feature-rich template design platform built with Next.js, TypeScript, and Tailwind CSS. Create beautiful invitations, greeting cards, and announcements with an intuitive drag-and-drop editor.

## ✨ Features

### 🎯 **Template Management**
- **Browse Templates**: Explore templates by category, subcategory, and theme
- **Enhanced Filtering**: Multi-select filters for themes, colors, prices, and orientations
- **Template Preview**: Full-screen preview with detailed information
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

### 🔧 **Advanced Editor**
- **Drag & Drop Interface**: Intuitive canvas-based editor
- **Text Customization**: Font, size, color, alignment, and effects
- **Image Upload**: Upload and edit personal photos
- **Sticker Library**: Extensive collection of decorative elements
- **Real-time Preview**: See changes instantly
- **Undo/Redo**: Full history management

### 🎨 **Design Features**
- **Multiple Themes**: Elegant, Modern, Floral, Rustic, and more
- **Color Palettes**: 16+ color options with visual picker
- **Orientation Support**: Portrait, Landscape, and Square formats
- **Premium Templates**: High-quality designs for special occasions

### 🔍 **Smart Filtering System**
- **Multi-Select Filters**: Choose multiple options per category
- **Visual Filter Chips**: Clear indication of active filters
- **Individual Removal**: Remove specific filters without affecting others
- **Clear All Option**: Reset all filters with one click

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Canvas**: Fabric.js for design editor
- **Icons**: Lucide React
- **State Management**: React Context + URL State
- **Deployment**: Vercel (recommended)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/YOUR_USERNAME/next-template-design-platform.git
cd next-template-design-platform
```

2. **Install dependencies:**
```bash
npm install
# or
yarn install
```

3. **Run the development server:**
```bash
npm run dev
# or
yarn dev
```

4. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
my-app/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (browse)/          # Template browsing pages
│   │   ├── design/            # Editor pages
│   │   └── preview/           # Template preview pages
│   ├── components/            # React components
│   │   ├── editor/           # Editor-related components
│   │   ├── templates/        # Template display components
│   │   ├── layout/           # Layout components
│   │   └── auth/             # Authentication components
│   ├── lib/                  # Utilities and data
│   │   ├── data/            # Mock data and templates
│   │   ├── services/        # API services
│   │   └── utils/           # Helper functions
│   └── context/             # React Context providers
├── public/                   # Static assets
└── tailwind.config.js       # Tailwind configuration
```

## 🎨 Key Components

### **Enhanced Filters System**
- `EnhancedFilters.tsx` - Multi-select filter sidebar
- `SelectedFilterChips.tsx` - Active filter display
- `FilterChipsWrapper.tsx` - Client-side filter management

### **Template Editor**
- `FabricEditor.tsx` - Main canvas editor
- `EditorLayout.tsx` - Editor layout and toolbar
- `TextPanel.tsx` - Text customization panel
- `StickerPanel.tsx` - Sticker selection panel

### **Template Display**
- `EnhancedTemplateGrid.tsx` - Responsive template grid
- `TemplateCard.tsx` - Individual template cards
- `TemplatePreviewModal.tsx` - Template preview modal

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=your_api_url_here
```

### Tailwind Configuration
The project uses a custom Tailwind configuration with:
- Custom color palette
- Responsive breakpoints
- Custom animations

## 📱 Responsive Design

The platform is fully responsive with:
- **Desktop**: Full-featured editor with sidebar panels
- **Tablet**: Optimized layout with collapsible panels
- **Mobile**: Touch-friendly interface with bottom navigation

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect Next.js
3. Deploy with one click

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Fabric.js** for the canvas editor functionality
- **Tailwind CSS** for the beautiful styling system
- **Lucide React** for the icon library
- **Next.js** for the amazing React framework

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the documentation
- Contact the development team

---

**Happy Designing! 🎨✨** 