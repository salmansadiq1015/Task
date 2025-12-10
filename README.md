# E-Commerce Full-Stack Application

A modern, beautiful, and fully-featured e-commerce application built with Next.js, TypeScript, Express, and MongoDB. This project demonstrates advanced frontend animations, role-based access control, and a complete REST API.

## 🚀 Features

### Frontend
- **Modern UI/UX**: Clean, minimal design with smooth animations using Framer Motion
- **Product Listing**: Responsive grid layout (3 products per row on desktop)
- **Product Details Modal**: Beautiful modal with product information
- **Shopping Cart**: Full-featured cart with add, remove, quantity controls, and local storage persistence
- **Quick Add to Cart**: One-click add to cart from product cards
- **Cart Icon**: Header cart icon with quantity badge and slide-out cart drawer
- **Authentication**: Secure login system with session management
- **Password Visibility Toggle**: Eye icon to show/hide password in login form
- **Role-Based Access Control (RBAC)**: Admin and Customer roles with different permissions
- **Add Product Form**: Admin-only feature to add new products
- **Protected Routes**: Automatic redirect to login for unauthenticated users
- **Loading Skeletons**: Beautiful loading states throughout the application
- **Toast Notifications**: User-friendly success and error messages
- **Error Handling**: Centralized error handling with user-friendly messages
- **Responsive Design**: Works seamlessly on mobile and desktop
- **Dark Mode Support**: Built-in dark mode compatibility

### Backend
- **RESTful API**: Complete REST API with TypeScript (versioned: `/api/v1/`)
- **MongoDB Integration**: NoSQL database with Mongoose ODM
- **Session Management**: Express sessions with MongoDB store
- **Authentication Middleware**: Protected routes and role-based access
- **Password Hashing**: Secure password storage using bcrypt
- **Database Seeding**: Automated seed script for initial data
- **Type Safety**: Full TypeScript implementation
- **Error Handling**: Comprehensive error handling with meaningful messages

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **shadcn/ui** - Beautiful component library
- **Framer Motion** - Advanced animations
- **React Query** - Data fetching and caching
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Axios** - HTTP client with interceptors
- **React Hot Toast** - Toast notifications
- **Local Storage** - Cart persistence

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **Express Session** - Session management
- **bcrypt** - Password hashing
- **Nodemon** - Development auto-reload
- **ts-node** - TypeScript execution

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- MongoDB (local or Atlas)
- Git

## 🔧 Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd Task
```

### 2. Backend Setup

```bash
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update .env with your MongoDB connection string
# MONGO_URI=mongodb://localhost:27017/ecommerce

# Seed the database
npm run seed

# Start the development server
npm run dev
```

The backend will run on `http://localhost:8080` (or the port specified in your `.env` file)

### 3. Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Create .env file
cp .env.example .env.local

# Update .env.local if needed
# NEXT_PUBLIC_API_URL=http://localhost:8080/api

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:3000`

## 🎯 Usage

### Demo Credentials

**Admin User:**
- Email: `admin@example.com`
- Password: `admin123`
- Can view and add products

**Customer User:**
- Email: `customer@example.com`
- Password: `customer123`
- Can only view products

### API Endpoints

All API endpoints are versioned under `/api/v1/`:

#### Products
- `GET /api/v1/products` - Get all products (Protected)
- `GET /api/v1/products/:id` - Get single product (Protected)
- `POST /api/v1/products` - Create product (Admin only, Protected)

#### Authentication
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user (Protected)
- `POST /api/v1/auth/logout` - Logout user

**Note**: Protected routes require authentication. Unauthenticated requests will receive a 401 error.

## 📁 Project Structure

```
Task/
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.ts          # Database configuration
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   └── productController.ts
│   │   ├── middleware/
│   │   │   └── auth.ts         # Authentication middleware
│   │   ├── models/
│   │   │   ├── Product.ts
│   │   │   └── User.ts
│   │   ├── routes/
│   │   │   ├── authRoutes.ts
│   │   │   └── productRoutes.ts
│   │   ├── scripts/
│   │   │   └── seed.ts         # Database seeding script
│   │   └── index.ts            # Server entry point
│   ├── package.json
│   └── tsconfig.json
│
├── client/
│   ├── app/
│   │   ├── login/
│   │   │   └── page.tsx        # Login page
│   │   ├── products/
│   │   │   ├── page.tsx        # Products listing page
│   │   │   └── layout.tsx      # Products layout with header
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home/redirect page
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   ├── Header.tsx          # App header with cart and user info
│   │   ├── Cart.tsx            # Shopping cart drawer
│   │   ├── ProductCard.tsx     # Product card component
│   │   ├── ProductModal.tsx    # Product detail modal
│   │   ├── AddProductForm.tsx  # Admin add product form
│   │   ├── ProductCardSkeleton.tsx
│   │   ├── ProductModalSkeleton.tsx
│   │   └── CartItemSkeleton.tsx
│   ├── contexts/
│   │   ├── AuthContext.tsx      # Authentication context
│   │   └── CartContext.tsx      # Shopping cart context
│   ├── lib/
│   │   ├── api.ts              # API client with interceptors
│   │   └── utils.ts
│   └── package.json
│
└── README.md
```

## 🎨 Design Guidelines

- **Primary Color**: `#39B54A` (Green) - Used for buttons and accents
- **Typography**: Clean, modern sans-serif fonts
- **Spacing**: Consistent spacing system using Tailwind
- **Animations**: Smooth, purposeful animations using Framer Motion
- **Responsive**: Mobile-first approach with breakpoints
- **Loading States**: Skeleton loaders for better UX
- **Interactions**: Hover effects, transitions, and micro-interactions

## 🔒 Security Features

- **JWT Authentication**: JSON Web Tokens for stateless authentication
- **Session-based authentication**: Fallback session support for backward compatibility
- **Protected API routes**: All product routes require authentication
- **Role-based access control (RBAC)**: Admin-only features protected
- **Password hashing**: Secure password storage using bcrypt
- **Token expiration**: JWT tokens expire after 7 days
- **CORS configuration**: Secure cross-origin resource sharing
- **Input validation and sanitization**: Prevents malicious input
- **Centralized error handling**: Prevents information leakage
- **Protected frontend routes**: Automatic redirects for unauthenticated users

## 🧪 Testing

To run tests (when implemented):

```bash
# Backend tests
cd server
npm test

# Frontend tests
cd client
npm test
```

## 📝 Environment Variables

### Server (.env)
```
MONGO_URI=mongodb://localhost:27017/ecommerce
PORT=8080
NODE_ENV=development
SESSION_SECRET=your-session-secret-key-here
SECRET_KEY=your-jwt-secret-key-here
CLIENT_URL=http://localhost:3000
```

**Note**: `SECRET_KEY` is used for JWT token signing. Use a strong, random secret key in production.

### Client (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

## 🚀 Deployment

### Backend Deployment
1. Set environment variables on your hosting platform
2. Build the TypeScript code: `npm run build`
3. Start the server: `npm start`

### Frontend Deployment
1. Set `NEXT_PUBLIC_API_URL` to your backend URL
2. Build the application: `npm run build`
3. Start the production server: `npm start`

Or deploy to Vercel/Netlify for automatic deployments.

## 📸 Screenshots

### Product Listing Page
- Responsive grid layout
- Product cards with images, prices, and availability
- Smooth hover animations

### Product Detail Modal
- Large product image
- Full description
- Price and availability status
- Quantity selector
- Add to cart button with quantity

### Shopping Cart
- Slide-out cart drawer from header
- Product list with images
- Quantity controls (+/- buttons)
- Remove item functionality
- Total price calculation
- Persistent cart (localStorage)
- Empty cart state

### Login Page
- Centered, elegant login form
- Password visibility toggle (eye icon)
- Demo credentials displayed
- Loading states with skeletons
- Smooth animations
- Error handling with user-friendly messages

## 🎯 Future Enhancements

- [x] Shopping cart functionality ✅
- [x] Loading skeletons ✅
- [x] Password visibility toggle ✅
- [x] Protected routes ✅
- [x] Error handling ✅
- [ ] Checkout process
- [ ] Payment integration
- [ ] Product search and filtering
- [ ] User reviews and ratings
- [ ] Image upload functionality
- [ ] Email notifications
- [ ] Order management
- [ ] Admin dashboard
- [ ] Wishlist functionality
- [ ] Product categories
- [ ] Order history

## 📄 License

This project is created for educational/demonstration purposes.

## 👨‍💻 Author

Full-Stack Developer Assignment

## 🙏 Acknowledgments

- shadcn/ui for beautiful components
- Framer Motion for animations
- Next.js team for the amazing framework
- MongoDB for the database solution

---

## 📦 Key Features Implemented

### Shopping Cart
- ✅ Add products to cart from product cards or modal
- ✅ Update item quantities with +/- controls
- ✅ Remove items from cart
- ✅ View cart total (items count and price)
- ✅ Persistent cart using localStorage
- ✅ Beautiful slide-out cart drawer
- ✅ Cart icon in header with quantity badge
- ✅ Empty cart state

### User Experience
- ✅ Loading skeletons for all async operations
- ✅ Toast notifications for user actions
- ✅ Password visibility toggle in login form
- ✅ Protected routes with automatic redirects
- ✅ User-friendly error messages
- ✅ Responsive design for all screen sizes
- ✅ Smooth animations and transitions

### Security
- ✅ All product routes require authentication
- ✅ Admin-only routes protected with RBAC
- ✅ Session-based authentication
- ✅ Password hashing with bcrypt
- ✅ Secure cookie handling

**Note**: This is a demonstration project. The application now uses JWT tokens for authentication. In production, consider implementing rate limiting, CSRF protection, token refresh mechanisms, and additional security measures.

