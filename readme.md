# Hashfi Ronaldi - Portfolio Website

A modern, responsive portfolio website showcasing my experience as a Full Stack Developer with 5+ years of experience in web and mobile application development.

## 🚀 Live Demo

- **Portfolio**: [Your deployed URL here]
- **Current Projects**:
  - [Olchat.ai](https://olchat.ai/) - AI-powered customer service platform
  - [Slice.id](https://www.slice.id/) - Creator management platform for influencer marketing

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Deployment](#deployment)
- [Contact](#contact)

## 🎯 About

This portfolio website represents my journey as a software engineer, highlighting my expertise in:

- **Frontend Development**: React, Angular, Next.js, TypeScript
- **Backend Development**: Node.js, Java Spring Boot, Python, Golang
- **AI Integration**: OpenAI, Supabase, AI-powered applications
- **Mobile Development**: React Native, Android Development

Currently working as a Frontend Developer at Slice.id and building Olchat.ai, an AI customer service platform for SMEs.

## ✨ Features

### 🎨 Design & UX
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with smooth animations
- **Dark/Light Theme Ready**: Built with theme switching capability
- **Smooth Scrolling**: Enhanced navigation experience

### 📱 Sections
- **Hero Section**: Professional introduction with contact information
- **About**: Personal journey, education, and achievements
- **Experience**: Complete work history with technologies used
- **Projects**: Featured projects including current work
- **Skills**: Categorized technical skills and expertise
- **Contact**: Contact form and professional links

### 🔧 Technical Features
- **SEO Optimized**: Meta tags, structured data, and performance optimized
- **Fast Loading**: Next.js 15 with optimized images and code splitting
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Type Safety**: Full TypeScript implementation

## 🛠 Technologies Used

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React

### Development Tools
- **Package Manager**: npm/yarn
- **Linting**: ESLint
- **Formatting**: Prettier (recommended)
- **Version Control**: Git

### Deployment Ready
- **Vercel**: Optimized for Vercel deployment
- **Static Export**: Can be deployed as static site
- **Docker**: Containerization ready

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/yourusername/hashfi-portfolio.git
   cd hashfi-portfolio
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

\`\`\`bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type checking
npm run type-check
\`\`\`

## 📁 Project Structure

\`\`\`
hashfi-portfolio/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── about.tsx         # About section
│   ├── contact.tsx       # Contact section
│   ├── experience.tsx    # Experience section
│   ├── footer.tsx        # Footer component
│   ├── hero.tsx          # Hero section
│   ├── navigation.tsx    # Navigation component
│   ├── projects.tsx      # Projects section
│   └── skills.tsx        # Skills section
├── lib/                  # Utility functions
│   └── utils.ts          # Common utilities
├── public/               # Static assets
├── .gitignore           # Git ignore rules
├── next.config.js       # Next.js configuration
├── package.json         # Dependencies and scripts
├── README.md            # Project documentation
├── tailwind.config.ts   # Tailwind CSS configuration
└── tsconfig.json        # TypeScript configuration
\`\`\`

## 🎨 Customization

### Personal Information
Update the following files with your information:

1. **components/hero.tsx** - Name, title, contact info
2. **components/about.tsx** - Personal story and education
3. **components/experience.tsx** - Work experience
4. **components/projects.tsx** - Your projects
5. **components/skills.tsx** - Your technical skills
6. **app/layout.tsx** - SEO metadata

### Styling
- **Colors**: Modify `tailwind.config.ts` for custom color scheme
- **Fonts**: Update `app/layout.tsx` for different fonts
- **Components**: Customize shadcn/ui components in `components/ui/`

### Content
- **Images**: Add your project images to `public/` folder
- **Resume**: Add downloadable resume to `public/` folder
- **Social Links**: Update social media links in navigation and footer

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   \`\`\`bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   \`\`\`

2. **Deploy to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Deploy with default settings

### Other Platforms

#### Netlify
\`\`\`bash
npm run build
# Upload 'out' folder to Netlify
\`\`\`

#### Static Export
\`\`\`bash
# Add to next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  }
}

npm run build
\`\`\`

## 📧 Contact Form Integration

The contact form is ready for integration with:

- **Email Services**: EmailJS, Formspree, Netlify Forms
- **Backend APIs**: Your own API endpoints
- **Database**: Supabase, Firebase, or custom backend

Example integration with EmailJS:

\`\`\`typescript
// In components/contact.tsx
import emailjs from '@emailjs/browser'

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  // EmailJS integration code
}
\`\`\`

## 🔧 Environment Variables

Create a `.env.local` file for sensitive data:

\`\`\`env
# Email service
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id
\`\`\`

## 📈 Performance Optimization

- **Images**: Using Next.js Image component for optimization
- **Code Splitting**: Automatic with Next.js App Router
- **SEO**: Meta tags and structured data included
- **Lighthouse Score**: Optimized for 90+ scores

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

**Hashfi Ronaldi**
- Email: hashfironaldi@gmail.com
- Phone: +628975418334
- Location: Cikarang, Jawa Barat, Indonesia
- LinkedIn: [Your LinkedIn Profile]
- GitHub: [Your GitHub Profile]

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Lucide](https://lucide.dev/) - Icons
- [Vercel](https://vercel.com/) - Deployment platform

---

**Built with ❤️ by Hashfi Ronaldi**