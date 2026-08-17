# Sigma Chi - Southern Utah University Landing Page

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

## 🏛️ Project Overview

A modern, conversion-optimized landing page for the **Sigma Chi Fraternity** at **Southern Utah University**. This application is designed to attract prospective members and capture their contact information while showcasing the fraternity's values, benefits, and chapter culture.

### 🎯 Primary Objectives

- **Lead Generation**: Capture contact information from interested students
- **Brand Representation**: Showcase Sigma Chi's values, benefits, and chapter culture  
- **Conversion Optimization**: Design for maximum sign-up rates
- **Mobile-First Experience**: Ensure seamless functionality across all devices

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18 or higher) - [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- **npm** or **bun** package manager

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/sigma-chi-legacy-suu.git

# Navigate to project directory
cd sigma-chi-legacy-suu

# Install dependencies
npm install
# or
bun install

# Start development server
npm run dev
# or
bun dev
```

### Environment Variables

Create a `.env.local` file in the project root (this file is gitignored by default) and add your Supabase credentials:

```bash
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

On Vercel, add the same variables in Project Settings → Environment Variables.

The application will be available at `http://localhost:5173`

### Build for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite (fast development and optimized builds)
- **Styling**: Tailwind CSS (utility-first, mobile-first approach)
- **UI Components**: shadcn/ui (accessible, customizable components)
- **State Management**: TanStack Query + React hooks
- **Routing**: React Router v6
- **Form Handling**: React Hook Form + Zod validation

### Development Tools
- **Linting**: ESLint with TypeScript support
- **Code Formatting**: Prettier (configured via ESLint)
- **Type Checking**: TypeScript strict mode
- **Testing**: Vitest + React Testing Library + Playwright (E2E)

---

## 📁 Project Structure

```
src/
├── app/                     # Composition root
│   ├── App.tsx              # Providers + Router composition
│   ├── providers.tsx        # Query, Tooltip, Toasters
│   └── router.tsx           # Routes
├── components/
│   ├── layout/              # Header, Footer, PageContainer
│   ├── sections/
│   │   └── mobile/          # Mobile page sections (Hero, Schedule, Aims, Brotherhood, Contact)
│   └── ui/                  # shadcn/ui components (as-is)
├── pages/
│   ├── Home/                # Desktop landing page
│   ├── Mobile/              # Mobile landing page
│   └── NotFound/            # 404 page
├── hooks/                   # Reusable hooks
├── lib/                     # Utils, constants
├── styles/                  # Global Tailwind layers
└── main.tsx                 # App entry

public/
├── assets/                  # Static images (served as-is)
└── legacy/                  # Preserved static HTML (index-legacy, mobile.html, mobile-direct.html)
```

---

## 🎨 Design System

### Brand Colors
- **Sigma Chi Blue**: `#003366` (Primary)
- **Sigma Chi Gold**: `#FFD700` (Accent)
- **Supporting Colors**: Defined in Tailwind config

### Key Features
- **Mobile-First Design**: Optimized for all screen sizes
- **Accessibility**: WCAG 2.1 AA compliant
- **Performance**: <3 second load times
- **SEO Optimized**: Meta tags, structured data

---

## 📋 Key Features

### Current Features
- ✅ Responsive landing page layout
- ✅ Modern UI with shadcn/ui components
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling

### Planned Features
- 🔄 Hero section with compelling value proposition
- 🔄 Contact form with validation and submission
- 🔄 About Sigma Chi section
- 🔄 Chapter benefits showcase
- 🔄 Brotherhood highlights with testimonials
- 🔄 Events and activities section
- 🔄 Admin panel for managing submissions
- 🔄 Analytics integration
- 🔄 Performance optimization

## 🔄 Legacy HTML

Static pages have been deprecated and preserved under `public/legacy/`:
- `index-legacy.html`, `mobile.html`, `mobile-direct.html`

External links to `mobile-direct.html` still work via `public/legacy/mobile-direct.html`.

---

## 🧪 Testing

### Running Tests

```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run E2E tests
npm run test:e2e

# Generate coverage report
npm run test:coverage
```

### Testing Strategy
- **Unit Tests**: Individual components and utilities (>90% coverage target)
- **Integration Tests**: Component interactions and form flows
- **E2E Tests**: Critical user journeys and cross-browser compatibility
- **Accessibility Tests**: Automated a11y testing with axe-core

---

## 📊 Performance & Analytics

### Performance Targets
- **Largest Contentful Paint (LCP)**: < 2.5 seconds
- **First Input Delay (FID)**: < 100 milliseconds  
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Lighthouse Score**: > 90

### Analytics Integration
- Google Analytics 4 for user behavior tracking
- Performance monitoring with Vercel Analytics
- Error tracking with Sentry (planned)

#### Vercel Analytics
- Installed via dependency `@vercel/analytics` and rendered in the root app with `<Analytics />`.
- Import path: `import { Analytics } from '@vercel/analytics/react'`
- Works automatically on Vercel deployments; no extra config required.

---

## 🚀 Deployment

### Automatic Deployment
This project is configured for automatic deployment:

- **Production**: Deployed to Vercel on `main` branch pushes
- **Preview**: Preview deployments for all pull requests
- **Environment**: Environment variables managed through Vercel dashboard

### Manual Deployment

```bash
# Build for production
npm run build

# Deploy to Vercel
npx vercel --prod
```

---

## 🤝 Contributing

### Development Workflow

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Code Standards
- Follow existing code style and conventions
- Write tests for new features
- Update documentation as needed
- Ensure all tests pass before submitting PR

### Before Contributing
- Read `PLANNING.md` for architecture guidelines
- Check `TASK.md` for current development priorities
- Follow the established component patterns

---

## 📚 Documentation

- **[TASK.md](./TASK.md)**: Current development tasks and priorities
- **[PLANNING.md](./PLANNING.md)**: Project architecture and strategic planning
- **[Component Documentation](./src/components/README.md)**: UI component usage guide (planned)

---

## 🔒 Security & Privacy

- **Data Protection**: GDPR compliant data handling
- **Input Validation**: Server-side validation for all inputs
- **Security Headers**: CSP, HSTS, and other security measures
- **Privacy Policy**: Clear data usage explanation (planned)

---

## 📞 Support & Contact

### Project Maintainers
- **Development Team**: [Contact Information]
- **Sigma Chi Leadership**: [Chapter Contact]

### Getting Help
- **Issues**: Report bugs via GitHub Issues
- **Questions**: Contact the development team
- **Documentation**: Check existing docs before asking

---

## 📄 License

This project is proprietary software developed for the Sigma Chi Fraternity at Southern Utah University. All rights reserved.

---

## 🙏 Acknowledgments

- **Sigma Chi Fraternity** for project sponsorship
- **Southern Utah University** for institutional support
- **shadcn/ui** for the excellent component library
- **Vercel** for hosting and deployment platform

---

*Built with ❤️ for the Sigma Chi brotherhood at SUU*


