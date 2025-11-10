CREATE TABLE IF NOT EXISTS public.equipment (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL,
  size text NOT NULL,
  price_per_day numeric NOT NULL,
  image_url text,
  available boolean DEFAULT true,
  description text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.rentals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  equipment_id uuid REFERENCES public.equipment(id),
  start_date date NOT NULL,
  end_date date NOT NULL,
  status text DEFAULT 'pending',
  total_price numeric,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

CREATE TABLE IF NOT EXISTS public.messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now())
);

alter publication supabase_realtime add table equipment;
alter publication supabase_realtime add table rentals;
alter publication supabase_realtime add table messages;

INSERT INTO public.equipment (name, type, size, price_per_day, image_url, description) VALUES
('Burton Custom Snowboard', 'snowboard', '158cm', 45, 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80', 'All-mountain freestyle board perfect for any terrain'),
('K2 Ikonic Skis', 'ski', '170cm', 50, 'https://images.unsplash.com/photo-1551524164-687a55dd1126?w=800&q=80', 'Versatile all-mountain skis for intermediate to advanced'),
('Rossignol Experience Skis', 'ski', '165cm', 48, 'https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=800&q=80', 'Smooth carving skis for groomed runs'),
('Lib Tech Skate Banana', 'snowboard', '154cm', 42, 'https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=800&q=80', 'Playful board with rocker profile for park and powder'),
('Salomon QST Skis', 'ski', '175cm', 55, 'https://images.unsplash.com/photo-1609919929003-c9d31241e0f6?w=800&q=80', 'Freeride skis built for powder and backcountry'),
('Jones Flagship Snowboard', 'snowboard', '162cm', 52, 'https://images.unsplash.com/photo-1565035010268-a3816f98589a?w=800&q=80', 'Premium directional board for all-mountain riding');
