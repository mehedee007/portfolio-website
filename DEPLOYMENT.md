# 🚀 Vercel Deployment Guide

This guide will help you deploy your portfolio to Vercel in just a few minutes!

## Prerequisites

- A GitHub account
- Your portfolio code ready to push
- A Vercel account (free - sign up at [vercel.com](https://vercel.com))

## Step-by-Step Deployment

### Step 1: Push to GitHub

1. Create a new repository on GitHub:
   - Go to [github.com](https://github.com)
   - Click the "+" icon → "New repository"
   - Name it "portfolio" or "mehedee-portfolio"
   - Choose public or private
   - Click "Create repository"

2. Push your code to GitHub:
```bash
# Navigate to your project folder
cd mehedee-portfolio

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit your changes
git commit -m "Initial portfolio commit"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

#### Option A: Using Vercel Dashboard (Easiest)

1. **Go to Vercel:**
   - Visit [vercel.com](https://vercel.com)
   - Click "Sign Up" or "Login"
   - Choose "Continue with GitHub"

2. **Import Your Project:**
   - Click "Add New..." → "Project"
   - You'll see a list of your GitHub repositories
   - Find your portfolio repository
   - Click "Import"

3. **Configure Project:**
   - Vercel automatically detects Next.js
   - Project Name: `mehedee-portfolio` (or your choice)
   - Framework Preset: Next.js (auto-detected)
   - Root Directory: `./` (default)
   - Build Command: `npm run build` (auto-filled)
   - Output Directory: `.next` (auto-filled)
   - Click "Deploy"

4. **Wait for Deployment:**
   - Vercel will:
     - Install dependencies
     - Build your project
     - Deploy it to a URL
   - This takes about 1-2 minutes

5. **Done! 🎉**
   - You'll get a URL like: `https://mehedee-portfolio.vercel.app`
   - Your site is now live!

#### Option B: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (run from project root)
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - What's your project's name? mehedee-portfolio
# - In which directory is your code located? ./
# - Want to override settings? No

# Deploy to production
vercel --prod
```

### Step 3: Automatic Deployments

Once connected to GitHub, Vercel automatically:
- Deploys every push to `main` branch (production)
- Creates preview deployments for pull requests
- Rebuilds when you update code

To update your site:
```bash
git add .
git commit -m "Update portfolio"
git push
```

Vercel will automatically rebuild and deploy!

## Adding a Custom Domain

1. **Purchase a Domain:**
   - Buy from Namecheap, GoDaddy, Google Domains, etc.

2. **Add Domain in Vercel:**
   - Go to your project on Vercel
   - Click "Settings" → "Domains"
   - Click "Add"
   - Enter your domain (e.g., `mehedee.dev`)
   - Click "Add"

3. **Configure DNS:**
   - Vercel will show you DNS records to add
   - Go to your domain registrar's DNS settings
   - Add the records Vercel provides:
     - Type: A Record
     - Name: @ (or root)
     - Value: `76.76.21.21`
   - For www subdomain:
     - Type: CNAME
     - Name: www
     - Value: `cname.vercel-dns.com`

4. **Wait for DNS Propagation:**
   - Can take 5 minutes to 48 hours
   - Usually works within 15-30 minutes
   - Vercel will auto-issue SSL certificate

## Environment Variables (If Needed)

If you need environment variables:

1. Go to project "Settings" → "Environment Variables"
2. Add your variables:
   - Name: `NEXT_PUBLIC_API_KEY`
   - Value: `your-value`
3. Choose environments: Production, Preview, Development
4. Click "Save"

## Troubleshooting

### Build Fails

**Error: Module not found**
```bash
# Make sure package.json includes all dependencies
npm install
```

**Error: TypeScript errors**
```bash
# Fix TypeScript errors or temporarily disable strict mode
# In tsconfig.json, set "strict": false
```

### Site Not Loading

1. Check build logs in Vercel dashboard
2. Ensure `next.config.js` has correct settings
3. Verify all dependencies are in `package.json`

### Images Not Loading

For static images, place them in `/public` folder and reference like:
```jsx
<img src="/image.png" alt="Description" />
```

## Performance Optimization

Vercel automatically provides:
- ✅ Global CDN
- ✅ Automatic HTTPS
- ✅ Brotli compression
- ✅ Image optimization
- ✅ Serverless functions
- ✅ Edge caching

## Monitoring

View your site's analytics:
1. Go to your project on Vercel
2. Click "Analytics" tab
3. See real-time traffic, performance metrics

## Support

- **Vercel Docs:** [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs:** [nextjs.org/docs](https://nextjs.org/docs)
- **Community:** [github.com/vercel/next.js/discussions](https://github.com/vercel/next.js/discussions)

## Free Tier Limits

Vercel's free plan includes:
- Unlimited deployments
- 100GB bandwidth/month
- HTTPS/SSL included
- Custom domains
- Preview deployments
- Analytics

Perfect for personal portfolios!

---

**Your portfolio is now live! Share it with the world! 🌟**
