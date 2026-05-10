# GourmetDash - Mini Food Delivery Web App

A production-ready, premium food delivery application built with **Next.js (App Router)**, **Tailwind CSS**, and **Supabase (PostgreSQL)**.

## 🚀 Features

- **Authentication**: Simple login with hardcoded credentials (`admin` / `admin123`).
- **Menu**: Interactive food menu with category filtering and search.
- **Cart**: Dynamic cart system with quantity updates and persistence.
- **Checkout**: Secure-look checkout flow with transactional order creation.
- **Database Viewer**: Dedicated dashboard to inspect all 6 PostgreSQL tables in real-time.
- **Aesthetics**: Premium dark-mode UI with glassmorphism and smooth animations.

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS + Framer Motion
- **Backend**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Notifications**: Sonner

## 📋 Database Schema (Supabase)

The application uses 6 main tables:
1. `users`: Stores user credentials.
2. `food_items`: Menu data (name, price, image, category).
3. `cart`: User-specific shopping cart items.
4. `orders`: Record of completed transactions.
5. `order_items`: Line items for each order.
6. `payments`: Payment records (storing only last 4 digits of card).

## ⚙️ Setup Instructions

### 1. Supabase Setup
1. Create a new project on [Supabase](https://supabase.com/).
2. Open the **SQL Editor** in the Supabase dashboard.
3. Copy and run the contents of `supabase/schema.sql` to create tables and seed data.

### 2. Environment Variables
Create a `.env.local` file in the root directory and add your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Running Locally
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the app.

### 4. Deployment on Vercel
1. Push your code to GitHub.
2. Connect your repository to Vercel.
3. Add the environment variables in the Vercel project settings.
4. Deploy!

## 🧪 Demo Credentials
- **Username**: `admin`
- **Password**: `admin123`
