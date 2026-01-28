# Mehedee Hasan - Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- ⚡ Built with Next.js 14 and TypeScript
- 🎨 Styled with Tailwind CSS
- ✨ Smooth animations with Framer Motion
- 📱 Fully responsive design
- 🌙 Dark theme with elegant aesthetics
- 🎯 SEO optimized
- ⚡ Fast loading and optimized performance

## 🛠️ Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Fonts:** Google Fonts (Playfair Display, JetBrains Mono, Source Sans 3)

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd mehedee-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚢 Deployment on Vercel

This project is optimized for deployment on Vercel. Follow these steps:

### Method 1: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure everything
6. Click "Deploy"

### Method 2: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to complete deployment

### Method 3: GitHub Integration (Recommended)

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. Visit [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "Add New Project"
4. Select your repository
5. Vercel will automatically:
   - Detect Next.js configuration
   - Install dependencies
   - Build and deploy
   - Set up automatic deployments for new commits

## 🔧 Build Commands

- **Development:** `npm run dev` - Runs the app in development mode
- **Build:** `npm run build` - Creates an optimized production build
- **Start:** `npm start` - Runs the production build locally
- **Lint:** `npm run lint` - Runs ESLint

## 📁 Project Structure

```
mehedee-portfolio/
├── app/
│   ├── globals.css          # Global styles and animations
│   ├── layout.tsx            # Root layout with metadata
│   └── page.tsx              # Main page component
├── components/
│   ├── Navigation.tsx        # Sticky navigation bar
│   ├── Hero.tsx              # Hero section
│   ├── Experience.tsx        # Work experience timeline
│   ├── Projects.tsx          # Featured projects grid
│   ├── Skills.tsx            # Skills and technologies
│   ├── Contact.tsx           # Contact information
│   ├── Footer.tsx            # Footer with social links
│   └── BackgroundAnimation.tsx # Animated background
├── public/                   # Static assets
├── package.json
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 🎨 Customization

### Update Personal Information

Edit the following files to update your information:

1. **app/layout.tsx** - Update metadata (title, description)
2. **components/Hero.tsx** - Update name and introduction
3. **components/Experience.tsx** - Update work experience
4. **components/Projects.tsx** - Update projects
5. **components/Skills.tsx** - Update skills
6. **components/Contact.tsx** - Update contact information

### Change Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  primary: {
    bg: '#0a0e1a',      // Main background
    secondary: '#111827', // Secondary background
    card: '#1a1f35',    // Card background
  },
  // ... more colors
}
```

## 📝 Environment Variables

No environment variables are required for basic deployment. The project works out of the box!

## 🌐 Custom Domain

To add a custom domain on Vercel:

1. Go to your project settings on Vercel
2. Navigate to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contact

- **Email:** mehedee.cu.soc@gmail.com
- **LinkedIn:** [linkedin.com/in/mehedee007](https://linkedin.com/in/mehedee007)
- **GitHub:** [github.com/mehedee007](https://github.com/mehedee007)

---

Built with ❤️ by Mehedee Hasan
