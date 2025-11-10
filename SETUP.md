# EZ Rentals - Setup Guide

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Admin Password Protection
ADMIN_PASSWORD=your_admin_password_here

# Stripe Configuration (for future integration)
STRIPE_SECRET_KEY=your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

# Application URL
NEXT_PUBLIC_URL=http://localhost:3000
```

## Project Structure

### Pages
- `/` - Home page with hero section and featured equipment
- `/rentals` - List all available equipment from Supabase
- `/rentals/[id]` - Single rental item page with booking form
- `/admin` - Admin dashboard (password protected)
- `/contact` - Contact page with shop info and contact form
- `/services` - Services page showcasing rental services

### Components
- `Navbar.tsx` - Navigation bar with links to Home, Rentals, Services, Contact
- `HeroSection.tsx` (Hero.tsx) - Hero section with tagline and CTA
- `RentalCard.tsx` - Card component for displaying equipment
- `Footer.tsx` - Footer with contact info and social links
- `ContactForm.tsx` - Contact form component
- `BookingForm.tsx` - Reservation form for equipment
- `AdminPasswordProtection.tsx` - Password protection wrapper for admin page

### API Routes
- `/api/checkout` - Placeholder for Stripe integration
- `/api/admin/check-password` - Admin password verification
- `/api/contact` - Contact form submission
- `/api/rentals` - Rental booking submission

### Styling
- Custom color palette:
  - Ice Blue: `#A7C7E7`
  - Navy: `#1E3A8A`
  - Snow White: `#F9FAFB`
  - Warm Orange: `#F97316`
- Uses Tailwind CSS with custom colors
- Google Fonts: Inter (already configured)

## Supabase Setup

1. Create a Supabase project
2. Create an `equipment` table with the following schema:
   ```sql
   CREATE TABLE equipment (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     name TEXT NOT NULL,
     type TEXT NOT NULL, -- 'snowboard' or 'ski'
     size TEXT NOT NULL,
     price_per_day DECIMAL(10, 2) NOT NULL,
     image_url TEXT,
     description TEXT,
     available BOOLEAN DEFAULT true,
     created_at TIMESTAMP DEFAULT NOW()
   );
   ```

3. Create a `rentals` table:
   ```sql
   CREATE TABLE rentals (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     equipment_id UUID REFERENCES equipment(id),
     customer_name TEXT NOT NULL,
     email TEXT NOT NULL,
     phone TEXT,
     start_date DATE NOT NULL,
     end_date DATE NOT NULL,
     total_price DECIMAL(10, 2) NOT NULL,
     status TEXT DEFAULT 'pending', -- 'pending', 'confirmed', 'cancelled'
     created_at TIMESTAMP DEFAULT NOW()
   );
   ```

## Running the Project

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables in `.env.local`

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Features

- ✅ Responsive design (mobile → desktop)
- ✅ Modern UI with custom color palette
- ✅ Supabase integration for equipment and rentals
- ✅ Admin dashboard with password protection
- ✅ Booking form with date selection
- ✅ Contact form
- ✅ Services page
- ✅ Ready for Stripe integration

## Next Steps

1. Add Stripe integration to `/api/checkout`
2. Set up email notifications for bookings
3. Add user authentication (optional)
4. Add equipment availability checking
5. Add image upload functionality

