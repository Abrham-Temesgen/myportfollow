# PortfoLaw - Software Engineering Portfolio

A modern, responsive portfolio website built with Next.js 14, React, TypeScript, and Tailwind CSS. This project showcases software engineering skills, projects, and services with a clean, professional design.

## Features

- **Modern Tech Stack**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Responsive Design**: Mobile-first approach with beautiful UI components
- **Mock Data Support**: Works without backend using fallback mock data
- **Multiple Pages**: Home, About, Services, Portfolio, and Contact pages
- **Form Handling**: Contact form with validation using react-hook-form
- **Toast Notifications**: User feedback with react-hot-toast
- **Icon Library**: Lucide React icons for consistent design
- **UI Components**: Reusable components built with Radix UI

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolaw-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory with:
```env
NEXT_PUBLIC_CONTACT_PHONE=+1 (555) 123-4567
NEXT_PUBLIC_CONTACT_EMAIL=alex.johnson@portfolaw.dev
NEXT_PUBLIC_TELEGRAM_LINK=https://t.me/alexjohnsondev
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
portfolaw-frontend/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio page
│   ├── services/          # Services page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # UI components (buttons, cards, etc.)
│   ├── Header.tsx        # Navigation header
│   └── Footer.tsx        # Footer component
├── lib/                  # Utility functions
│   ├── utils.ts          # Helper functions
│   └── mockData.ts       # Mock data for development
├── public/               # Static assets
└── package.json          # Dependencies
```

## Pages

### Home (`/`)
- Hero section with introduction
- Statistics showcase
- Services overview
- Testimonials
- Call-to-action sections

### About (`/about`)
- Personal journey and mission
- Core values
- Achievements
- Why work with me section

### Services (`/services`)
- Detailed service offerings
- Pricing information
- Features and benefits
- Why choose my services

### Portfolio (`/portfolio`)
- Developer profile
- Featured projects
- Skills and specializations
- Education and certifications
- Client testimonials

### Contact (`/contact`)
- Contact form with validation
- Multiple contact methods
- Availability information
- Quick contact options

## Mock Data

The application uses mock data in `lib/mockData.ts` for all content. This means:

- ✅ No backend API required
- ✅ Works immediately after installation
- ✅ Easy to customize all content in one place
- ✅ Perfect for development and production

The mock data includes:
- Developer profile information
- Project portfolio data
- Service offerings
- Testimonials

Simply edit `lib/mockData.ts` to update your portfolio content!

## Customization

### Update Contact Information
Edit `.env.local` to update your contact details:
- Phone number
- Email address
- Telegram link

### Modify Content
- **Mock Data**: Edit `lib/mockData.ts` to update portfolio projects, services, and testimonials
- **About Page**: Modify `app/about/page.tsx` for personal information
- **Home Page**: Update `app/page.tsx` for hero content and stats

### Styling
- **Colors**: Edit `tailwind.config.js` to change the color scheme
- **Global Styles**: Modify `app/globals.css` for site-wide styling
- **Components**: Update individual component files for specific styling

## Building for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast
- **Animations**: Framer Motion

## Performance Features

- Server-side rendering (SSR)
- Static site generation (SSG) where applicable
- Optimized images and assets
- Code splitting and lazy loading
- Fast page transitions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contact

For questions or support, reach out via:
- Email: alex.johnson@portfolaw.dev
- Telegram: @alexjohnsondev
- Phone: +1 (555) 123-4567
