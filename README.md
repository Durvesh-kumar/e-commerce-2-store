# E-Commerce Store 2

A modern, full-stack e-commerce platform built with Next.js, TypeScript, and MongoDB. This application features user authentication, product browsing, cart management, wishlist functionality, and order processing.

## 🚀 Features

- **User Authentication**: Secure sign-up and sign-in with Clerk
- **Product Catalog**: Browse products across multiple categories (Clothes, Electronics, Mobiles, Shoes, Watches, Jewellery, Cameras)
- **Product Details**: Comprehensive product information, image gallery, and related products
- **Reviews & Ratings**: User reviews with ratings for products
- **Shopping Cart**: Add/remove products, manage quantities
- **Wishlist**: Save favorite products for later
- **Order Management**: View order history and track orders
- **Payment Integration**: Secure payment processing with success confirmation
- **Search Functionality**: Search products by name and category
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- **Next.js 16.1** - React framework with App Router
- **React 19.2** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first CSS framework
- **Lucide React** - Icon library

### Backend
- **Next.js API Routes** - Backend API
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

### Authentication & State
- **Clerk** - User authentication and management
- **Zustand** - Lightweight state management

### UI & Notifications
- **React Hot Toast** - Toast notifications
- **Tailwind Scrollbar Hide** - Custom scrollbar styling
- **Tailwind Animations** - CSS animations

## 📁 Project Structure

```
e-commerce-2-store/
├── app/
│   ├── (auth)/                    # Authentication routes
│   │   ├── sign-in/
│   │   └── sign-up/
│   ├── (root)/                    # Main app routes
│   │   ├── api/                   # API endpoints
│   │   │   ├── users/
│   │   │   └── wishlist/
│   │   ├── cart/                  # Shopping cart page
│   │   ├── orders/                # Orders page
│   │   ├── products/              # Product pages
│   │   │   ├── [query]/
│   │   │   ├── productCategory/
│   │   │   ├── productDetails/
│   │   │   └── reviews/
│   │   ├── payment_success/       # Payment confirmation
│   │   ├── wishlist/              # Wishlist page
│   │   └── page.tsx               # Home page
│   ├── components/
│   │   ├── Favouite.tsx
│   │   ├── Loader.tsx
│   │   ├── ToastProvider.tsx
│   │   ├── cart/
│   │   ├── products/              # Product components
│   │   │   ├── ProductCard.tsx
│   │   │   ├── productCategory/   # Category-specific components
│   │   │   └── productDetails/    # Product detail components
│   │   └── ui/
│   ├── layouts/                   # Layout components
│   │   ├── NaveBar.tsx
│   │   ├── SearchBar.tsx
│   │   └── Constant.tsx
│   └── globals.css
├── libs/
│   ├── actions/                   # Server actions
│   ├── db/                        # Database connection
│   ├── hook/                      # Custom hooks (useCart)
│   └── models/                    # Mongoose schemas
├── helper/                        # Utility functions
├── public/                        # Static assets
├── middleware.ts                  # Next.js middleware
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── eslint.config.mjs
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- MongoDB database (local or cloud)
- Clerk account for authentication

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd e-commerce-2-store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Clerk Authentication
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   
   # MongoDB
   MONGODB_URI=your_mongodb_connection_string
   
   # Clerk URLs (if needed)
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🗂️ Key Components

### Pages
- **Home** - Landing page with featured products
- **Products** - Product catalog with filtering
- **Product Details** - Detailed product view with reviews
- **Cart** - Shopping cart management
- **Wishlist** - Saved favorite items
- **Orders** - User's order history
- **Payment Success** - Order confirmation page

### Components
- `ProductCard` - Reusable product card component
- `Gallery` - Product image gallery
- `ProductInfo` - Product details display
- `Reviews` - Product reviews section
- `RelatedProducts` - Suggested related products
- `CartProducts` - Cart item management
- `SearchBar` - Product search functionality

## 🔑 Key Models

### StoreUser
- User profile management
- Integration with Clerk authentication

### Database Schema
All models are defined in `libs/models/` using Mongoose

## 🔗 API Routes

### Users API
- `GET/POST /api/users` - User management

### Wishlist API
- `GET/POST /api/users/wishlist` - Wishlist operations

## 🎨 Styling

- **Tailwind CSS** for utility-first styling
- **Custom animations** via tailwindcss-animate
- **Responsive design** for mobile and desktop
- **Dark mode support** (if configured)

## 📦 Database

The project uses MongoDB with Mongoose for data modeling. Connection is established in `libs/db/ConnectToBD.ts`.

## 🔐 Authentication

User authentication is managed by Clerk, providing:
- Secure sign-up and sign-in
- Session management
- User profile management
- Social login options

## 🚀 Deployment

This Next.js application can be deployed to:
- **Vercel** (recommended)
- **AWS**
- **Docker**
- **Self-hosted servers**

For Vercel deployment:
```bash
npm install -g vercel
vercel
```

## 📄 License

This project is private and proprietary.

## 👨‍💻 Contributing

For contributions, please follow the existing code structure and naming conventions.

## 📧 Support

For issues or questions, please create an issue in the repository.

---

**Last Updated**: January 2026
