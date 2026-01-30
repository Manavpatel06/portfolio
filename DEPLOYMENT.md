# Portfolio Deployment Guide

## 🚀 Quick Start - Deploy to Vercel in 5 Minutes

### Step 1: Push to GitHub

```bash
cd d:\Projects\Portfolio
git init
git add .
git commit -m "Initial portfolio commit"
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up or log in with GitHub
3. Click "New Project"
4. Select your portfolio repository
5. Click "Import"

### Step 3: Add Environment Variables

In the Vercel dashboard, add these environment variables:

```
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-16-char-app-password
EMAIL_TO=manavpatel0606@gmail.com
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

### Step 4: Deploy

Click "Deploy" and wait for it to complete. Your portfolio is now live!

---

## 📧 Email Setup (Optional but Recommended)

### Generate Gmail App Password

1. Go to [Google Account Settings](https://myaccount.google.com/security)
2. Enable "2-Step Verification" if not already done
3. Search for "App passwords"
4. Select "Mail" and "Windows Computer"
5. Google will generate a 16-character password
6. Copy this password to your environment variables

### Test Email Locally

Before deploying, test the email locally:

```bash
# Create .env.local
cp .env.local.example .env.local

# Add your Gmail credentials
# EMAIL_USER=your-email@gmail.com
# EMAIL_PASSWORD=your-app-password
# EMAIL_TO=your-email@gmail.com

# Start dev server
npm run dev

# Visit http://localhost:3000 and test the contact form
```

---

## 🎯 Next Steps

### 1. Customize Your Content

Edit `src/data/portfolio.ts`:
- Update project descriptions with real project details
- Add your actual skills and experience
- Update publication links
- Change social media URLs

### 2. Add Project Images

Create `/public/projects/` folder and add:
- `face-scanner.jpg`
- `citypoints.jpg`
- `indysafe.jpg`
- etc.

Then update image paths in `src/data/portfolio.ts`

### 3. Connect Custom Domain

In Vercel dashboard → Settings → Domains:
- Add your custom domain (e.g., manavpatel.com)
- Update DNS records with Vercel nameservers

### 4. Monitor Emails

Check your inbox for contact form submissions and verify they're working correctly.

---

## 📱 Add Your Resumes

### Resume PDF Setup

1. Create `/public/resumes/` folder
2. Add your two resume PDFs:
   - `resume-ml-cv.pdf` (ML/CV focused)
   - `resume-software.pdf` (Software engineering focused)

3. Update `src/data/portfolio.ts` to add resume links:

```typescript
export const resumeLinks = {
  ml: "https://yourdomain.com/resumes/resume-ml-cv.pdf",
  software: "https://yourdomain.com/resumes/resume-software.pdf",
};
```

4. Update Hero or add Resume section to download/view resumes

---

## 🎨 Personalization Checklist

- [ ] Update tagline in Hero component
- [ ] Add all your projects with descriptions
- [ ] Update skills and expertise
- [ ] Add publications and research papers
- [ ] Add work experience details
- [ ] Update social media links (GitHub, LinkedIn, email)
- [ ] Add project images
- [ ] Test contact form
- [ ] Set up custom domain
- [ ] Add analytics (Google Analytics optional)

---

## 🔧 Advanced Customizations

### Add Google Analytics

1. Install analytics library:
```bash
npm install @google-analytics/data
```

2. Add to `src/app/layout.tsx`:
```tsx
import Script from 'next/script';

<Script
  strategy="afterInteractive"
  src={`https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID`}
/>
```

### Add Dark Mode Toggle (if needed)

The portfolio uses dark mode by default. To add a toggle:

1. Install `next-themes`:
```bash
npm install next-themes
```

2. Wrap components with ThemeProvider

### Add Blog Section

1. Create `/app/blog` route
2. Add markdown files to `/app/blog/posts`
3. Use `gray-matter` to parse markdown
4. Display blog posts with syntax highlighting

---

## 🐛 Troubleshooting Deployment

### Issue: Build Fails on Vercel

**Solution:**
```bash
# Clear local cache and rebuild
rm -r .next
npm run build

# Check for TypeScript errors
npx tsc --noEmit

# Check for linting errors
npm run lint
```

### Issue: Contact Form Not Working

**Check:**
1. Environment variables are set in Vercel dashboard
2. Gmail app password is correct (not regular password)
3. 2-Step verification is enabled on Gmail
4. Check Vercel logs for errors: `vercel logs`

### Issue: Styling Looks Different

**Solution:**
```bash
# Clear browser cache
# Press Ctrl+Shift+Delete in browser

# Rebuild with fresh styles
npm run build
npm run dev
```

---

## 📊 Performance Tips

1. **Optimize Images**: Use WebP format for project images
2. **Code Splitting**: Next.js auto-splits code at route level
3. **Lazy Loading**: Images load on demand
4. **Caching**: Vercel CDN caches static assets globally

Check performance:
```bash
npm run build
# Check .next/static directory size
```

---

## 🔐 Security Checklist

- [ ] Never commit `.env.local` to git
- [ ] Use app-specific passwords (not Gmail password)
- [ ] Validate input on contact form
- [ ] Set rate limiting on email endpoint
- [ ] Use HTTPS (Vercel handles this automatically)
- [ ] Keep dependencies updated: `npm audit fix`

---

## 📞 Support & Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Docs**: https://vercel.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion

---

## 🎉 Deployment Checklist

- [ ] All content updated and correct
- [ ] Project images added
- [ ] Contact form tested locally
- [ ] Email environment variables set
- [ ] GitHub repository created
- [ ] Vercel project connected
- [ ] Build succeeds on Vercel
- [ ] Portfolio loads without errors
- [ ] Contact form sends emails
- [ ] Mobile responsive looks good
- [ ] Custom domain configured
- [ ] Analytics set up (optional)

**Congratulations! Your portfolio is now live! 🎊**

Share your portfolio link and get ready to impress!
