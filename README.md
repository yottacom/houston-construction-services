# Houston Construction Services Website

A premium, professional website for Houston Construction Services - a certified MBE, SBE, and DBE general contractor serving the Greater Houston area.

## Company Information

- **Company:** Houston Construction Services
- **CEO:** Ray Gutierrez
- **Phone:** (832) 444-8300
- **Email:** ray@houstonconstructionservices.net
- **Address:** 18703 White Candle Dr, Spring, TX 77388

## Certifications

- **MBE** - Minority Business Enterprise
- **SBE** - Small Business Enterprise  
- **DBE** - Disadvantaged Business Enterprise

## Tech Stack

- **Framework:** Next.js 14+ with App Router
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Deployment:** Ready for Vercel, Netlify, or any Node.js hosting

## Getting Started

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Pages

- **Home** (`/`) - Hero, services overview, stats, testimonials, CTAs
- **About** (`/about`) - Company story, Ray's bio, certifications, mission/vision
- **Services** (`/services`) - Detailed service offerings with features
- **Projects** (`/projects`) - Portfolio gallery placeholder with project cards
- **Contact** (`/contact`) - Contact form, map, phone/email/address

## Design Features

- Professional blue and gray color scheme with orange/gold accents
- Mobile-first responsive design
- Smooth animations and hover effects
- Trust badges for MBE/SBE/DBE certifications
- SEO optimized with proper meta tags
- Fast loading with static generation

## Customization

### Colors (defined in globals.css)

- Primary Blue: `#1e3a5f`
- Primary Blue Light: `#2d5a8a`
- Accent Orange: `#d97706`
- Accent Gold: `#b8860b`

### Adding Project Images

Replace the placeholder divs in the Projects page with actual images:

```jsx
<Image
  src="/images/project-name.jpg"
  alt="Project Name"
  fill
  className="object-cover"
/>
```

### Connecting the Contact Form

The contact form is ready for integration with:
- Formspree
- EmailJS
- Custom API endpoint
- Netlify Forms

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Deploy automatically

### Manual

```bash
npm run build
# Upload .next folder to hosting
```

## License

© 2024 Houston Construction Services. All rights reserved.
