# Emergency Plumbing Edinburgh - Vue.js Website

A professional emergency plumbing services website for Edinburgh built with Vue.js 3, Vue Router 4, and Tailwind CSS 3.

## 🚀 Features

- **Modern Vue.js 3** with Composition API
- **Vue Router 4** for seamless navigation
- **Tailwind CSS 3** for responsive design
- **FontAwesome 6** icons throughout
- **Mobile-first responsive design**
- **Professional color scheme** (Blue & Gold)
- **24/7 Emergency contact integration**
- **SEO optimized** with proper meta tags
- **Fast loading** with Vite build tool

## 📱 Key Components

### Core Components
- **Navbar** - Enhanced navigation with mobile hamburger menu
- **Breadcrumb** - Dynamic route-based navigation
- **StickyHelpCard** - Emergency contact (desktop sidebar + mobile bottom)
- **ServiceCard** - Service display with hover effects
- **Footer** - Company information and contact details

### Page Components
- **HomeView** - Hero section with services overview
- **EmergencyPlumbingView** - Complete services with process steps
- **BlogView** - Featured posts and articles grid
- **ArticleView** - Full article display with sidebar
- **ContactView** - Contact information and service areas

## 🎨 Design Features

### Color Scheme
- **Primary:** #007BFF (Blue) - Trust and professionalism
- **Secondary:** #FFD700 (Gold) - Premium service
- **Neutral:** #333333 (Dark gray) - Text
- **Background:** #F8F8F8 (Light gray) - Sections

### Typography
- **Font Family:** Inter with system fallbacks
- **Professional headings** with gradient text effects
- **Optimized readability** with proper line heights

### Animations & Effects
- **Hover effects** with scale transforms
- **Gradient backgrounds** throughout
- **Smooth transitions** on all interactive elements
- **Animated icons** for attention-grabbing CTAs

## 📞 Contact Integration

**Emergency Phone Number:** 07428 693250
- Prominently displayed across all pages
- Clickable phone links for mobile devices
- WhatsApp integration available
- 24/7 availability messaging

## 📁 Project Structure

```
emergency-plumbing-edinburgh/
├── src/
│   ├── components/          # Reusable Vue components
│   │   ├── Navbar.vue
│   │   ├── Breadcrumb.vue
│   │   ├── StickyHelpCard.vue
│   │   ├── ServiceCard.vue
│   │   └── Footer.vue
│   ├── views/              # Page components
│   │   ├── HomeView.vue
│   │   ├── EmergencyPlumbingView.vue
│   │   ├── BlogView.vue
│   │   ├── ArticleView.vue
│   │   └── ContactView.vue
│   ├── router/             # Vue Router configuration
│   │   └── index.js
│   ├── data/               # Static data files
│   │   ├── services.js
│   │   └── blog.js
│   ├── assets/             # Images and static assets
│   │   └── images/
│   ├── App.vue             # Root component
│   ├── main.js             # Entry point
│   └── style.css           # Global styles
├── public/                 # Public assets
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS config
└── postcss.config.js       # PostCSS config
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone or extract the project:**
   ```bash
   cd emergency-plumbing-edinburgh
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build:**
   ```bash
   npm run preview
   ```

## 🌐 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📝 Content Management

### Services Data
Edit `src/data/services.js` to modify:
- Service offerings and descriptions
- Pricing information
- Feature lists
- Process steps

### Blog Content
Edit `src/data/blog.js` to update:
- Blog posts and articles
- Featured content
- Categories and tags
- Author information

### Contact Information
Update phone numbers and contact details in:
- `src/data/services.js`
- Component templates
- Footer component

## 🎯 Key Features Implemented

### Navigation
✅ All menu items work correctly  
✅ Mobile hamburger menu functional  
✅ Active state styling  
✅ Breadcrumb navigation  

### Responsive Design
✅ Mobile-first approach  
✅ Desktop and mobile layouts  
✅ Touch-friendly interactions  
✅ Responsive images and text  

### Emergency Features
✅ Prominent phone number display  
✅ 24/7 availability messaging  
✅ WhatsApp integration  
✅ Sticky help cards  

### Performance
✅ Fast loading with Vite  
✅ Optimized images  
✅ Smooth animations  
✅ Efficient routing  

## 🔧 Customization

### Colors
Modify `tailwind.config.js` to change the color scheme:
```javascript
colors: {
  primary: '#007BFF',    // Main blue
  secondary: '#FFD700',  // Gold accent
  neutral: '#333333',    // Text color
  background: '#F8F8F8'  // Section backgrounds
}
```

### Phone Number
Update the emergency contact number throughout:
- Search for `07428693250` and replace globally
- Update WhatsApp links with new number
- Modify contact information in data files

### Content
- Edit service descriptions in `src/data/services.js`
- Update blog content in `src/data/blog.js`
- Modify company information in components

## 📱 Mobile Optimization

- **Sticky help card** moves to bottom on mobile
- **Hamburger menu** for mobile navigation
- **Touch-friendly buttons** and links
- **Responsive images** and layouts
- **Fast loading** on mobile networks

## 🔍 SEO Features

- **Proper HTML structure** with semantic elements
- **Meta tags** for description and keywords
- **Page titles** that update with routing
- **Alt text** for all images
- **Clean URLs** with Vue Router

## 🚀 Deployment

### Static Hosting (Recommended)
1. Build the project: `npm run build`
2. Upload `dist/` folder to your hosting provider
3. Configure server for SPA routing

### Popular Hosting Options
- **Netlify** - Automatic deployments from Git
- **Vercel** - Zero-config deployments
- **GitHub Pages** - Free hosting for public repos
- **AWS S3** - Scalable cloud hosting

## 📞 Emergency Contact Information

**Primary Contact:** 07428 693250  
**Service:** 24/7 Emergency Plumbing  
**Coverage:** Edinburgh and surrounding areas  
**Response Time:** 30 minutes average  

## 🎉 Live Website

The website includes:
- Professional emergency plumbing presentation
- Complete service information
- Blog with plumbing tips and advice
- Contact information and service areas
- Mobile and desktop optimization
- Fast loading and smooth navigation

## 📄 License

This project is created for Emergency Plumbing Edinburgh. All rights reserved.

---

**Built with ❤️ using Vue.js 3, Tailwind CSS, and modern web technologies.**