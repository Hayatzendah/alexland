# ALEX LAND - Agricultural Export Website

Premium agricultural export website for ALEX LAND, an Egyptian exporter specializing in frozen fruits, fresh produce, and frozen vegetables.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Features

- **7 Main Pages**: Home, About, Products, Product Detail (dynamic), Quality, Logistics, Contact
- **25+ Products**: Detailed product catalog with specifications, packaging, and use cases
- **Mobile-First Design**: Fully responsive with mobile drawer menu
- **SEO Optimized**: react-helmet-async, OpenGraph, Twitter cards, JSON-LD schemas
- **Category Filtering**: Filter products by Frozen Fruits, Fresh Fruits, Frozen Vegetables, French Fries
- **Contact Form**: FormSubmit integration (no backend required)
- **Performance**: Lazy loading, code splitting, optimized images

## 🛠 Tech Stack

- **React** 18.3+ (JavaScript)
- **Vite** 5.4+ (Build tool)
- **React Router** 6.22+ (Routing)
- **TailwindCSS** 3.4+ (Styling)
- **Framer Motion** 11+ (Animations - to be added)
- **react-helmet-async** 2.0+ (SEO)

## 📁 Project Structure

```
alexland/
├── public/               # Static assets
├── src/
│   ├── components/
│   │   ├── common/      # Reusable components (Button, Container, etc.)
│   │   ├── layout/      # Layout components (Header, Footer, Navigation)
│   │   ├── seo/         # SEO components (SEO, JsonLd, seoConfig)
│   │   └── [pages]/     # Page-specific components
│   ├── data/
│   │   ├── products.js  # All 25+ products with full details
│   │   ├── categories.js
│   │   └── faqData.js
│   ├── hooks/           # Custom React hooks
│   ├── pages/           # Page components
│   ├── utils/           # Utility functions and constants
│   ├── App.jsx          # Main app with routing
│   └── main.jsx         # Entry point
├── tailwind.config.js   # TailwindCSS configuration
├── vite.config.js       # Vite configuration with path aliases
└── package.json
```

## 🎨 Brand Colors

- Primary Green: `#224434`
- Accent Orange: `#D67030`
- Deep Orange: `#BA5A28`
- Ivory Background: `#FEFDFC`
- Sand Background: `#F3ECDC`
- Dark Text: `#11221A`
- Sage Gray: `#5E7267`
- Border: `#CBD2CE`

## 📧 Contact Information

- **Email**: info@alexlandexpo.com
- **Phone 1**: 01221197992
- **Phone 2**: 01066673481
- **WhatsApp**: wa.me/201221197992

## 🔜 Planned Enhancements

1. **Desktop Animations**: Framer Motion animations (desktop-only, respects prefers-reduced-motion)
2. **Logo Optimization**: Script to optimize logo from 4.7MB to <200KB
3. **Enhanced SEO**: Additional JSON-LD schemas and structured data
4. **Image Optimization**: WebP conversion and responsive images

## 📝 Notes

- FormSubmit requires email confirmation on first use
- Product images use Unsplash for demo purposes
- Logo optimization script will be added next
- Desktop animations will be added after core testing

## 🚢 Deployment

The website is ready for deployment to:
- Vercel (recommended)
- Netlify
- Any static hosting service

Make sure to update `SITE_CONFIG.url` in `src/utils/constants.js` with your production domain.

## 📄 License

All rights reserved - ALEX LAND © 2025
