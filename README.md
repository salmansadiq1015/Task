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
- **RESTful API**: Complete REST API with TypeScript
- **MongoDB Integration**: NoSQL database with Mongoose ODM
- **Session Management**: Express sessions with MongoDB store
- **Authentication Middleware**: Protected routes and role-based access
- **Type Safety**: Full TypeScript implementation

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

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **Express Session** - Session management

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

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Create .env file
cp .env.example .env.local

# Update .env.local if needed
# NEXT_PUBLIC_API_URL=http://localhost:5000/api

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

#### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin only)

#### Authentication
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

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
│   │   │   └── page.tsx        # Products listing page
│   │   ├── layout.tsx
│   │   ├── page.tsx            # Home/redirect page
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   ├── ProductCard.tsx
│   │   ├── ProductModal.tsx
│   │   └── AddProductForm.tsx
│   ├── contexts/
│   │   └── AuthContext.tsx      # Authentication context
│   ├── lib/
│   │   ├── api.ts              # API client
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

## 🔒 Security Features

- Session-based authentication
- Protected API routes
- Role-based access control (RBAC)
- CORS configuration
- Input validation and sanitization
- Helmet.js for security headers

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
PORT=5000
NODE_ENV=development
SESSION_SECRET=your-secret-key-here
CLIENT_URL=http://localhost:3000
```

### Client (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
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
- Add to cart button

### Login Page
- Centered, elegant login form
- Demo credentials displayed
- Smooth animations

## 🎯 Future Enhancements

- [ ] Shopping cart functionality
- [ ] Checkout process
- [ ] Payment integration
- [ ] Product search and filtering
- [ ] User reviews and ratings
- [ ] Image upload functionality
- [ ] Email notifications
- [ ] Order management
- [ ] Admin dashboard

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

**Note**: This is a demonstration project. In production, implement proper password hashing (bcrypt), JWT tokens, rate limiting, and additional security measures.

