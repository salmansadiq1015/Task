# Architecture & Design Decisions

## Overview

This e-commerce application follows a modern full-stack architecture with clear separation of concerns between frontend and backend.

## Backend Architecture

### Technology Choices

**TypeScript + Express.js**
- Type safety throughout the application
- Better IDE support and error catching
- Easier refactoring and maintenance

**MongoDB + Mongoose**
- Flexible schema for product data
- Easy to extend with additional fields
- Mongoose provides validation and type safety

**Express Sessions**
- Server-side session management
- Secure cookie-based authentication
- Session stored in MongoDB for persistence

### API Design

**RESTful Endpoints**
- `/api/products` - Product CRUD operations
- `/api/auth` - Authentication endpoints
- Clear separation of concerns

**Middleware Stack**
- `helmet` - Security headers
- `cors` - Cross-origin resource sharing
- `morgan` - Request logging
- `compression` - Response compression
- Custom auth middleware for protected routes

### Authentication & Authorization

**Session-Based Auth**
- Secure HTTP-only cookies
- Session stored in MongoDB
- Automatic expiration (24 hours)

**Role-Based Access Control (RBAC)**
- Two roles: Admin and Customer
- Middleware: `protect` and `restrictToAdmin`
- Frontend conditional rendering based on role

## Frontend Architecture

### Technology Choices

**Next.js 16 (App Router)**
- Server and client components
- Built-in routing
- Optimized performance

**TypeScript**
- Full type safety
- Shared types between frontend and backend
- Better developer experience

**React Query (TanStack Query)**
- Efficient data fetching
- Automatic caching and refetching
- Optimistic updates support

**Framer Motion**
- Smooth, performant animations
- Declarative animation API
- Gesture support

**shadcn/ui**
- Accessible component library
- Customizable design system
- Built on Radix UI primitives

### Component Architecture

**Page Components**
- `app/login/page.tsx` - Login page
- `app/products/page.tsx` - Product listing
- `app/page.tsx` - Root redirect

**Reusable Components**
- `ProductCard` - Product display card
- `ProductModal` - Product detail modal
- `AddProductForm` - Admin product creation form

**Context Providers**
- `AuthContext` - Global authentication state
- Manages user session
- Provides login/logout functions

### State Management

**React Query**
- Server state (products, user data)
- Automatic caching and synchronization

**React Context**
- Client state (authentication)
- Global user state

**Local State (useState)**
- Component-specific state
- Form inputs, modal visibility

## Design System

### Color Palette

**Primary Color: #39B54A (Green)**
- Used for buttons, badges, and accents
- Represents positive actions and availability
- High contrast for accessibility

**Neutral Colors**
- Dark gray/black for text
- Light gray for backgrounds
- White for cards and modals

### Typography

- Clean, modern sans-serif fonts
- Geist font family
- Clear hierarchy with font sizes

### Spacing

- Consistent spacing using Tailwind's scale
- 4px base unit
- Responsive spacing for mobile/desktop

### Animations

**Framer Motion Animations**
- Page transitions: fade and slide
- Card hover effects: lift and scale
- Modal entrance: scale and fade
- Staggered list animations
- Button interactions: scale on click

**Animation Principles**
- Purposeful and smooth
- Not distracting
- Performance optimized
- Respects user preferences

## Responsive Design

### Breakpoints

- Mobile: < 768px (1 column)
- Tablet: 768px - 1024px (2 columns)
- Desktop: > 1024px (3 columns)

### Mobile-First Approach

- Base styles for mobile
- Progressive enhancement for larger screens
- Touch-friendly button sizes
- Responsive images

## Security Considerations

### Backend

- Helmet.js for security headers
- CORS configuration
- Input validation
- Session security (httpOnly, secure cookies)
- Role-based route protection

### Frontend

- XSS prevention (React's built-in escaping)
- CSRF protection (same-site cookies)
- Secure API communication
- Input sanitization

## Performance Optimizations

### Backend

- Response compression
- Database indexing
- Efficient queries
- Connection pooling

### Frontend

- Image optimization (Next.js Image component)
- Code splitting
- Lazy loading
- React Query caching
- Memoization where appropriate

## Data Flow

### Authentication Flow

1. User submits login form
2. Frontend calls `/api/auth/login`
3. Backend validates credentials
4. Session created and stored
5. User data returned to frontend
6. AuthContext updates with user
7. Redirect to products page

### Product Listing Flow

1. Products page loads
2. React Query fetches `/api/products`
3. Data cached automatically
4. Products rendered in grid
5. User clicks "View Details"
6. Modal opens with product data
7. User can add to cart (future feature)

### Add Product Flow (Admin Only)

1. Admin clicks "Add Product"
2. Form modal opens
3. Admin fills form
4. Form validated (Zod)
5. POST `/api/products` called
6. Backend validates and creates product
7. React Query refetches products
8. New product appears in list

## Future Enhancements

### Planned Features

- Shopping cart functionality
- Checkout process
- Payment integration (Stripe)
- Order management
- Product search and filtering
- User reviews
- Image upload
- Email notifications
- Admin dashboard

### Technical Improvements

- JWT tokens for stateless auth
- Redis for session storage
- Rate limiting
- API versioning
- GraphQL option
- Real-time updates (WebSockets)
- PWA support
- Unit and integration tests
- E2E tests (Playwright/Cypress)

## Code Organization

### Backend Structure

```
server/
├── src/
│   ├── config/        # Configuration files
│   ├── controllers/   # Request handlers
│   ├── middleware/    # Custom middleware
│   ├── models/        # Database models
│   ├── routes/        # Route definitions
│   ├── scripts/       # Utility scripts
│   └── index.ts       # Entry point
```

### Frontend Structure

```
client/
├── app/              # Next.js app router pages
├── components/       # Reusable components
│   └── ui/          # shadcn/ui components
├── contexts/        # React contexts
├── lib/             # Utilities and API client
└── public/          # Static assets
```

## Best Practices Followed

1. **Type Safety**: TypeScript throughout
2. **Error Handling**: Try-catch blocks, error responses
3. **Validation**: Zod schemas, Mongoose validation
4. **Code Reusability**: Shared components and utilities
5. **Accessibility**: ARIA labels, keyboard navigation
6. **SEO**: Semantic HTML, proper meta tags
7. **Documentation**: Inline comments, README files
8. **Environment Variables**: Sensitive data in .env
9. **Git**: .gitignore for node_modules, .env files

## Deployment Considerations

### Environment Variables

- Backend: MongoDB URI, session secret, port
- Frontend: API URL

### Build Process

- Backend: TypeScript compilation
- Frontend: Next.js build with optimization

### Database

- MongoDB Atlas for production
- Connection string in environment variables
- Indexes for performance

### Hosting Options

- Backend: Heroku, Railway, DigitalOcean
- Frontend: Vercel, Netlify
- Database: MongoDB Atlas

---

This architecture provides a solid foundation for scaling and adding new features while maintaining code quality and developer experience.

