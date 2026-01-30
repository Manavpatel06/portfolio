# Manav Patel - Modern Portfolio

A modern, interactive portfolio website built with **Next.js**, **React**, **Tailwind CSS**, and **Framer Motion**. Features a unique dark theme design, smooth animations, and direct email contact functionality.

## 🚀 Features

- **Modern Dark Theme**: Unique, non-traditional dark design with purple, blue, and pink gradients
- **Interactive Animations**: Smooth animations and hover effects using Framer Motion
- **Responsive Design**: Fully responsive on mobile, tablet, and desktop
- **Featured Projects**: Showcase your best computer vision and full-stack projects
- **Skills Section**: Organized skill categories with interactive tags
- **Publications**: Dedicated section for research and academic publications
- **Contact Form**: Direct email contact functionality with backend integration
- **Fast Performance**: Built with Next.js for optimal performance
- **SEO Optimized**: Meta tags and structured data for better search visibility

## 📋 Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4, Framer Motion
- **Backend**: Node.js API routes
- **Email**: Nodemailer (Gmail SMTP)
- **Icons**: React Icons
- **Deployment**: Vercel-ready

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### 1. Clone and Install Dependencies

```bash
cd d:\Projects\Portfolio
npm install
```

### 2. Configure Email (Optional for Contact Form)

Create a `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Update with your email credentials:

```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
EMAIL_TO=manavpatel0606@gmail.com
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**Note for Gmail:**
- Use an [App Password](https://myaccount.google.com/apppasswords), not your regular password
- Enable "Less secure app access" if needed

### 3. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your portfolio in action!

## 📝 Customization Guide

### Update Portfolio Data

Edit `src/data/portfolio.ts` to customize:
- **Projects**: Add/remove projects, update descriptions, GitHub links
- **Skills**: Organize skills by category
- **Publications**: Add your research papers
- **Experience**: Update work experience
- **Social Links**: Connect GitHub, LinkedIn, email

### Customize Content

**Hero Section** (`src/components/Hero.tsx`):
- Change tagline and headline
- Adjust social media links
- Modify gradient colors

**Projects Section** (`src/components/Projects.tsx`):
- Update featured projects
- Add project images (place in `/public/projects/`)
- Modify styling and layout

**Theme Colors**:
- Edit `src/app/globals.css` for custom colors
- Modify Tailwind config for additional customizations

## 📬 Email Configuration

The contact form uses Nodemailer with Gmail SMTP:

1. **Enable 2-Step Verification** in your Gmail account
2. **Create App Password**: [Google Account Settings](https://myaccount.google.com/apppasswords)
3. **Add to `.env.local`**:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-16-char-app-password
   EMAIL_TO=manavpatel0606@gmail.com
   ```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variables in Vercel dashboard

3. **Environment Variables in Vercel**:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   EMAIL_TO=manavpatel0606@gmail.com
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   ```

4. **Deploy**: Click "Deploy" - your portfolio is live!

### Custom Domain

In Vercel dashboard:
1. Go to Settings → Domains
2. Add your custom domain
3. Update DNS records as shown

## 📊 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── email/          # Email API endpoint
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main portfolio page
│   └── globals.css         # Global styles
├── components/
│   ├── Hero.tsx            # Hero section
│   ├── Projects.tsx        # Projects showcase
│   ├── Skills.tsx          # Skills section
│   ├── Publications.tsx     # Publications
│   ├── Contact.tsx         # Contact form
│   ├── Navigation.tsx      # Navigation bar
│   ├── Footer.tsx          # Footer
│   ├── animations.tsx      # Animation components
│   └── index.ts            # Component exports
├── data/
│   └── portfolio.ts        # Portfolio content
├── hooks/
│   └── useAnimations.ts    # Custom hooks
└── public/                 # Static assets
```

## 🎨 Customization Tips

### Colors
- Primary: `#a855f7` (Purple)
- Secondary: `#3b82f6` (Blue)
- Accent: `#ec4899` (Pink)

Modify in `src/app/globals.css` and component files.

### Animations
- Adjust timing in component `transition` props
- Modify animation variants in `animations.tsx`
- Change delay values for staggered animations

### Typography
- Font family: Geist (Google Fonts)
- Modify in `src/app/layout.tsx`

## 🔧 Troubleshooting

**Build Error**: Clear `.next` folder
```bash
rm -r .next && npm run build
```

**Email not sending**: 
- Check `.env.local` configuration
- Verify App Password (not regular password)
- Check email logs in Vercel

**Styling issues**: 
```bash
npm run dev
```
Then hard refresh browser (Ctrl+Shift+R)

## 📱 Mobile Optimization

The portfolio is fully responsive. Test on multiple devices:

```bash
npm run dev
# Visit on mobile: http://192.168.56.1:3000
```

## 🔐 Security Notes

- Never commit `.env.local` to version control
- Use environment variables for sensitive data
- Validate email input on backend
- Implement rate limiting for contact form

## 📄 License

This portfolio is open source and available under the MIT License.

## 🤝 Support

For questions or customization help, feel free to reach out at manavpatel0606@gmail.com

---

**Built with ❤️ using modern web technologies**

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
