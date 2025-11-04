# RentApp - Full Stack Rental Application

A complete rental booking application built with Next.js, Express, Prisma, and SQLite.

## Project Structure

```
RentApp/
├── apps/
│   ├── api/          # Express backend
│   └── web/          # Next.js frontend
```

## Features

### Backend (Express + Prisma + SQLite)
- User authentication (signup, login, JWT)
- Listing management (CRUD operations)
- Booking system
- Review system
- SQLite database with seed data

### Frontend (Next.js + Tailwind)
- Landing page with featured listings
- Search with filters (location, type, price)
- Listing detail page with booking form
- User authentication (login/signup)
- Host dashboard (create/edit listings)
- Trips page (view bookings)

## Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Backend Setup

1. Navigate to the backend directory:
```bash
cd apps/api
```

2. Install dependencies (if not already done):
```bash
npm install
```

3. Set up the database:
```bash
# The .env file should already be created with DATABASE_URL and JWT_SECRET
# Generate Prisma Client
npx prisma generate

# Push schema to database
npx prisma db push

# Seed the database
npm run seed
```

4. Start the development server:
```bash
npm run dev
```

The API will run on `http://localhost:4000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd apps/web
```

2. Create `.env.local` file (if not already created):
```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

3. Install dependencies (if not already done):
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

The app will run on `http://localhost:3000`

## Seed Data

The database is seeded with:
- **Users**: 
  - john@example.com / password123
  - jane@example.com / password123
  - bob@example.com / password123
- **Listings**: 5 sample listings with images

## API Endpoints

### Auth
- `POST /auth/signup` - Create new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user (protected)

### Listings
- `GET /listings` - Get all listings (with optional filters)
- `GET /listings/:id` - Get listing by ID
- `POST /listings` - Create listing (protected, owner only)
- `PUT /listings/:id` - Update listing (protected, owner only)

### Bookings
- `POST /bookings` - Create booking (protected)
- `GET /bookings` - Get my bookings (protected)

### Reviews
- `POST /reviews` - Create review (protected)
- `GET /reviews?listingId=...` - Get reviews for a listing

## Usage

1. **Start both servers** (backend on port 4000, frontend on port 3000)
2. **Visit** `http://localhost:3000`
3. **Browse listings** on the home page
4. **Sign up/Login** to create bookings or host listings
5. **Search** for listings by location, type, or price
6. **Book a stay** by selecting dates on a listing detail page
7. **Host** by creating your own listings

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Backend**: Express, TypeScript, Prisma, SQLite
- **Authentication**: JWT (stored in localStorage)
- **Database**: SQLite (zero-config setup)

## Notes

- JWT tokens are stored in localStorage (acceptable for demo purposes)
- Images use Unsplash placeholder URLs
- Basic form validation (HTML5 required fields)
- SQLite database file is created at `apps/api/dev.db`

## Troubleshooting

- Make sure both servers are running
- Check that `.env.local` in the web app has the correct API URL
- Verify the backend `.env` file has `DATABASE_URL` and `JWT_SECRET`
- If you see CORS errors, make sure the backend CORS middleware is configured
- Run `npx prisma generate` if you see Prisma Client errors
