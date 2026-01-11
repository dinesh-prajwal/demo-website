# Rimaltics - IT Consultancy & Digital Marketing Website

A modern, high-conversion website for Rimaltics - a full-service IT consultancy & digital marketing agency. Built with Next.js 16, React 19, TypeScript, Tailwind CSS, and Framer Motion for smooth 3D animations.

## 🚀 Features

- **Modern UI/UX**: Clean, professional design with smooth animations
- **3D Animations**: Framer Motion powered animations and transitions
- **SEO Optimized**: Semantic HTML, proper meta tags, and Schema.org markup
- **Fully Responsive**: Mobile-first design that works on all devices
- **Performance Focused**: Optimized for Core Web Vitals
- **Accessibility**: WCAG compliant with proper focus states and ARIA labels
- **Dark Mode**: Built-in dark mode support

## 📋 Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

## 🛠️ Installation

1. **Install dependencies:**

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. **Install required packages** (if not already installed):

```bash
npm install framer-motion react-icons
```

## 🏃 Running the Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## 📁 Project Structure

```
rimaltics/
├── app/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx      # Navigation header
│   │   │   └── Footer.tsx       # Footer component
│   │   ├── sections/
│   │   │   ├── Hero.tsx         # Hero section with 3D animations
│   │   │   ├── Services.tsx     # Services showcase
│   │   │   ├── WhyChoose.tsx    # Why choose Rimaltics
│   │   │   ├── Industries.tsx   # Industries we serve
│   │   │   ├── AIFocus.tsx      # AI & Future-ready section
│   │   │   ├── Process.tsx      # How we work process
│   │   │   ├── Testimonials.tsx # Client testimonials
│   │   │   ├── CTA.tsx          # Call-to-action section
│   │   │   └── Contact.tsx      # Contact form
│   │   ├── ui/
│   │   │   ├── Button.tsx       # Reusable button component
│   │   │   └── Card.tsx         # Reusable card component
│   │   └── SEO/
│   │       └── SchemaMarkup.tsx # Schema.org structured data
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout with SEO metadata
│   └── page.tsx                 # Main homepage
├── public/                      # Static assets
└── package.json
```

## 🎨 Key Sections

1. **Hero Section**: Eye-catching hero with animated background and 3D floating icons
2. **Services**: 6 service cards with hover effects and animations
3. **Why Choose Rimaltics**: 7 key differentiators with icons
4. **Industries**: Grid layout showcasing industries we serve
5. **AI Focus**: Highlighting AI capabilities with animated background
6. **Process**: Step-by-step workflow visualization
7. **Testimonials**: Client testimonials with success metrics
8. **CTA**: Conversion-focused call-to-action section
9. **Contact**: Contact form with validation

## 🔧 Customization

### Colors

The color scheme uses Tailwind CSS classes. Main colors:
- Primary: Blue (`blue-600`, `blue-500`)
- Secondary: Purple (`purple-600`, `purple-500`)
- Accent: Gradient from blue to purple

### Animations

Animations are powered by Framer Motion. Key animation types:
- `whileHover`: Hover effects
- `whileInView`: Scroll-triggered animations
- `animate`: Continuous animations
- 3D transforms using `transformStyle: 'preserve-3d'`

### SEO

- Meta tags in `layout.tsx`
- Schema.org structured data in `SchemaMarkup.tsx`
- Semantic HTML throughout
- Proper heading hierarchy (H1, H2, H3)

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🌐 Deployment

The easiest way to deploy is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Deploy!

## 📝 Notes

- All components are client-side rendered (`'use client'`) for animations
- Form submission in Contact section needs backend integration
- Social media links in Footer need to be updated with actual URLs
- Contact information (email, phone) should be updated with real details

## 🎯 Performance Optimization

- Images should be optimized using Next.js Image component
- Consider lazy loading for below-the-fold content
- Monitor Core Web Vitals
- Use Next.js built-in optimizations

## 📄 License

This project is private and proprietary to Rimaltics.

---

Built with ❤️ by Rimaltics
