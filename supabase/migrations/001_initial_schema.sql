-- Botanica Flowers Database Schema

-- Flowers table
CREATE TABLE IF NOT EXISTS flowers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_ka TEXT NOT NULL,
  price_per_stem DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  in_stock BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Bouquets table
CREATE TABLE IF NOT EXISTS bouquets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_ka TEXT NOT NULL,
  description_ka TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_urls TEXT[] DEFAULT '{}',
  occasion TEXT CHECK (occasion IN ('birthday', 'wedding', 'anniversary', 'sympathy', 'just_because')),
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  delivery_date TIMESTAMPTZ NOT NULL,
  items JSONB NOT NULL DEFAULT '[]',
  delivery_fee DECIMAL(10, 2) DEFAULT 0,
  total_price DECIMAL(10, 2) NOT NULL,
  status TEXT DEFAULT 'pending_payment' CHECK (status IN ('pending_payment', 'paid', 'in_progress', 'delivered', 'cancelled')),
  payment_id TEXT,
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'processing', 'paid', 'failed', 'refunded')),
  note TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Settings table
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- Insert default settings
INSERT INTO settings (key, value) VALUES
  ('delivery_fee', '10'),
  ('minimum_order_amount', '30')
ON CONFLICT (key) DO NOTHING;

-- Enable RLS
ALTER TABLE flowers ENABLE ROW LEVEL SECURITY;
ALTER TABLE bouquets ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public can read flowers" ON flowers FOR SELECT USING (true);
CREATE POLICY "Public can read active bouquets" ON bouquets FOR SELECT USING (active = true);
CREATE POLICY "Public can read settings" ON settings FOR SELECT USING (true);

-- Admin policies (authenticated users)
CREATE POLICY "Admin full access flowers" ON flowers FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access bouquets" ON bouquets FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access orders" ON orders FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin full access settings" ON settings FOR ALL USING (auth.role() = 'authenticated');

-- Storage bucket for bouquet images
INSERT INTO storage.buckets (id, name, public) VALUES ('bouquet-images', 'bouquet-images', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read bouquet images" ON storage.objects FOR SELECT USING (bucket_id = 'bouquet-images');
CREATE POLICY "Admin upload bouquet images" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'bouquet-images' AND auth.role() = 'authenticated');
CREATE POLICY "Admin update bouquet images" ON storage.objects FOR UPDATE USING (bucket_id = 'bouquet-images' AND auth.role() = 'authenticated');
CREATE POLICY "Admin delete bouquet images" ON storage.objects FOR DELETE USING (bucket_id = 'bouquet-images' AND auth.role() = 'authenticated');

-- Indexes
CREATE INDEX IF NOT EXISTS idx_bouquets_occasion ON bouquets(occasion);
CREATE INDEX IF NOT EXISTS idx_bouquets_active ON bouquets(active);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_flowers_in_stock ON flowers(in_stock);
