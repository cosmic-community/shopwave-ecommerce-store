# ShopWave - Modern Ecommerce Store

![ShopWave Ecommerce Store](https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&h=300&fit=crop&auto=format,compress)

A stunning, modern ecommerce storefront built with Next.js 16 and Cosmic CMS. Features a premium dark theme, interactive shopping cart, category filtering, and customer testimonials.

## Features

- 🛒 **Interactive Shopping Cart** - Full cart functionality with quantity controls and persistent state
- 🏷️ **Category Navigation** - Filter products by Electronics or Home & Living
- 📱 **Responsive Design** - Beautiful on all devices from mobile to desktop
- ⭐ **Customer Testimonials** - Social proof section with star ratings
- 🎨 **Premium Dark Theme** - Modern glassmorphism effects with gradient accents
- ⚡ **Server-Side Rendering** - Fast page loads with Next.js 16 Server Components
- 🔍 **Product Details** - Rich product pages with HTML description support

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=697e40037a65a1cabaf8e0ea&clone_repository=697e43937a65a1cabaf8e119)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a complete content model for: An ecommerce site with products, categories, and testimonials
> 
> Use the install_content_model action to create ALL object types AND demo content in one step. Include:
> 1. All necessary object types with appropriate metafields
> 2. 2-3 demo objects for each type with realistic content
> 3. Unsplash image URLs for thumbnails and file metafields (use real URLs like https://images.unsplash.com/photo-...)
> 
> Remember to create types that are referenced by others FIRST (e.g., categories and authors before blog posts)."

### Code Generation Prompt

> "Next.js, everything else your pick, surprise me"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) - React framework with App Router
- [React 19](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first styling
- [Cosmic](https://www.cosmicjs.com/docs) - Headless CMS
- [Lucide React](https://lucide.dev/) - Beautiful icons

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with the ecommerce content model

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set up environment variables:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to see your store!

## Cosmic SDK Examples

### Fetching Products

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Categories

```typescript
const { objects: categories } = await cosmic.objects
  .find({ type: 'categories' })
  .props(['id', 'title', 'slug', 'metadata'])
```

### Fetching Single Product

```typescript
const { object: product } = await cosmic.objects
  .findOne({ type: 'products', slug: 'product-slug' })
  .props(['id', 'title', 'slug', 'metadata', 'content'])
  .depth(1)
```

## Cosmic CMS Integration

This app uses the following Cosmic object types:

### Products
- `title` - Product name
- `description` - Rich HTML description
- `price` - Product price (number)
- `featured_image` - Product image
- `category` - Related category object

### Categories
- `name` - Category display name
- `description` - Category description
- `image` - Category banner image

### Testimonials
- `customer_name` - Customer's name
- `quote` - Review text
- `rating` - Star rating (1-5)
- `photo` - Customer photo

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Create a new site in [Netlify](https://netlify.com)
3. Add environment variables in Site Settings > Environment
4. Deploy with build command: `bun run build`

<!-- README_END -->