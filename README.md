# Glassdoor Clone - Job Search & Career Community

A fully functional, beautiful clone of Glassdoor's landing page built with modern web technologies. This project replicates the exact design and functionality of Glassdoor's homepage, providing a seamless user experience for job seekers and professionals.

![Glassdoor Clone](https://img.shields.io/badge/Next.js-15.4.5-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)
![shadcn/ui](https://img.shields.io/badge/shadcn/ui-latest-000000?style=for-the-badge)

## 🌟 Features

### ✨ Core Features
- **Responsive Design** - Perfect on desktop, tablet, and mobile devices
- **Modern UI Components** - Built with shadcn/ui for consistent design
- **Interactive Navigation** - Dropdown menus with detailed sections
- **Authentication UI** - Sign-up/Sign-in forms with social login options
- **Company Profiles** - Featured companies with ratings and salary data
- **Job Categories** - Organized job listings by category and salary range
- **User Testimonials** - Success stories from the community
- **Search Functionality** - Job search with filters and suggestions

### 🎨 Design Elements
- **Glassdoor Brand Colors** - Authentic green color scheme
- **Typography** - Professional fonts (Geist Sans & Mono)
- **Icons** - Lucide React icons for consistency
- **Animations** - Smooth hover effects and transitions
- **Shadows & Gradients** - Modern visual depth

### 📱 Responsive Sections
1. **Header** - Navigation with dropdowns
2. **Hero Section** - Main CTA with sign-up form
3. **Search Inspiration** - Popular job categories
4. **Featured Companies** - Top companies with ratings
5. **Testimonials** - User success stories
6. **Footer** - Comprehensive links and information

## 🚀 Tech Stack

### Frontend Framework
- **Next.js 15.4.5** - React framework with App Router
- **React 19.1.0** - Latest React with concurrent features
- **TypeScript 5** - Type-safe development

### Styling & UI
- **Tailwind CSS 4** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **tw-animate-css** - Animation utilities
- **Lucide React** - Beautiful icon library

### Development Tools
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing
- **Bun** - Fast package manager and runtime

## 📦 Installation

### Prerequisites
- Node.js 18+ or Bun
- Git

### Quick Start

1. **Clone the repository**
```bash
git clone https://github.com/MohammadrezaAmani/glassdoor-clone.git
cd glassdoor-clone
```

2. **Install dependencies**
```bash
# Using npm
npm install

# Using yarn
yarn install

# Using pnpm
pnpm install

# Using bun (recommended)
bun install
```

3. **Run the development server**
```bash
# Using npm
npm run dev

# Using yarn
yarn dev

# Using pnpm
pnpm dev

# Using bun
bun dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 🛠️ Development

### Available Scripts

```bash
# Development server with Turbopack
bun dev

# Build for production
bun run build

# Start production server
bun start

# Lint code
bun run lint
```

### Project Structure

```
glassdoor/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── header.tsx        # Navigation header
│   ├── hero-section.tsx  # Hero with sign-up
│   ├── search-inspiration.tsx # Job categories
│   ├── featured-companies.tsx # Company listings
│   ├── testimonials.tsx  # User reviews
│   └── footer.tsx        # Site footer
├── lib/                  # Utility functions
│   └── utils.ts          # CN utility
├── public/               # Static assets
└── styles/               # Additional styles
```

### Component Architecture

Each component is designed to be:
- **Self-contained** - All logic and styling included
- **Reusable** - Can be easily imported and used
- **Accessible** - Following WCAG guidelines
- **Responsive** - Mobile-first design approach

## 🎨 Customization

### Colors
The project uses Glassdoor's authentic color scheme:
- **Primary Green**: `#0caa41` (buttons, links)
- **Secondary Green**: `#2d7738` (hover states)
- **Gray Scale**: Various shades for text and backgrounds

### Typography
- **Primary Font**: Geist Sans (headings, body text)
- **Monospace Font**: Geist Mono (code, technical text)

### Responsive Breakpoints
- **Mobile**: `< 640px`
- **Tablet**: `640px - 1024px`
- **Desktop**: `> 1024px`

## 🔧 Adding New Components

### Using shadcn/ui

```bash
# Add a new component
bunx shadcn@latest add [component-name]

# Example: Add a sheet component
bunx shadcn@latest add sheet
```

### Creating Custom Components

```tsx
// components/custom-component.tsx
"use client";

import { Button } from "@/components/ui/button";

export default function CustomComponent() {
  return (
    <div className="p-4">
      <Button>Click me</Button>
    </div>
  );
}
```

## 🚀 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/MohammadrezaAmani/glassdoor)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Configure build settings (auto-detected)

3. **Automatic Deployment**
   - Every push to `main` triggers deployment
   - Preview deployments for pull requests
   - Custom domain configuration available

### Netlify

1. **Build the project**
   ```bash
   bun run build
   ```

2. **Deploy to Netlify**
   - Drag and drop `.next` folder to Netlify
   - Or connect GitHub repository
   - Set build command: `bun run build`
   - Set publish directory: `.next`

### Railway

1. **Connect Railway**
   ```bash
   npm install -g @railway/cli
   railway login
   railway init
   railway up
   ```

### Manual Deployment

```bash
# Build the project
bun run build

# Start production server
bun start

# Or export static files
bun run export
# Upload 'out' directory to your hosting provider
```

### Docker Deployment

```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

```bash
# Build and run Docker container
docker build -t glassdoor .
docker run -p 3000:3000 glassdoor
```

### Environment Variables

Create a `.env.local` file for environment-specific configuration:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines

- Follow TypeScript best practices
- Use Tailwind CSS for styling
- Ensure responsive design
- Add proper error handling
- Write meaningful commit messages

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Glassdoor** - Original design inspiration
- **shadcn/ui** - Beautiful component library
- **Vercel** - Next.js framework and deployment
- **Tailwind CSS** - Styling framework
- **Lucide** - Icon library

## 📞 Support

If you have any questions or need help:

1. Check the [Issues](https://github.com/MohammadrezaAmani/glassdoor/issues) page
2. Create a new issue if needed
3. Join our community discussions

## 🔄 Updates

This project is actively maintained. Check the [CHANGELOG](CHANGELOG.md) for recent updates.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

*This is a clone project created for educational purposes. All rights to the original design belong to Glassdoor LLC.*
