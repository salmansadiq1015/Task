# Quick Setup Guide

## Prerequisites
- Node.js 18+ installed
- MongoDB running (local or Atlas)

## Step-by-Step Setup

### 1. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:

```env
MONGO_URI=mongodb://localhost:27017/ecommerce
PORT=5000
NODE_ENV=development
SESSION_SECRET=your-secret-key-here
CLIENT_URL=http://localhost:3000
```

Seed the database:

```bash
npm run seed
```

Start the server:

```bash
npm run dev
```

The server will run on `http://localhost:5000`

### 2. Frontend Setup

```bash
cd client
npm install
```

Create a `.env.local` file in the `client` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the development server:

```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### 3. Access the Application

1. Open `http://localhost:3000` in your browser
2. You'll be redirected to the login page
3. Use one of these credentials:

**Admin:**
- Email: `admin@example.com`
- Password: `admin123`

**Customer:**
- Email: `customer@example.com`
- Password: `customer123`

### 4. Features to Test

- ✅ Login with different user roles
- ✅ View product listing (3 per row on desktop)
- ✅ Click "View Details" to see product modal
- ✅ Admin users can see "Add Product" button
- ✅ Admin users can add new products
- ✅ Customer users cannot see "Add Product" button
- ✅ Logout functionality

## Troubleshooting

### MongoDB Connection Issues
- Make sure MongoDB is running
- Check your `MONGO_URI` in `.env`
- For MongoDB Atlas, use the connection string from your cluster

### CORS Issues
- Ensure `CLIENT_URL` in server `.env` matches your frontend URL
- Default is `http://localhost:3000`

### Port Already in Use
- Change `PORT` in server `.env` if 5000 is taken
- Update `NEXT_PUBLIC_API_URL` in client `.env.local` accordingly

### Images Not Loading
- Product images use Unsplash URLs
- Check your internet connection
- Images are set in the seed script

## Production Build

### Backend
```bash
cd server
npm run build
npm start
```

### Frontend
```bash
cd client
npm run build
npm start
```

## Testing (Optional)

To run the unit test:

```bash
cd server
npm install --save-dev jest @types/jest ts-jest
npm test
```

