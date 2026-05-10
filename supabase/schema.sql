-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 2. Food Items Table
CREATE TABLE IF NOT EXISTS food_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  category TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 3. Cart Table
CREATE TABLE IF NOT EXISTS cart (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  food_id UUID REFERENCES food_items(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  UNIQUE(user_id, food_id)
);

-- 4. Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  status TEXT DEFAULT 'pending',
  phone TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 5. Order Items Table
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  food_id UUID REFERENCES food_items(id) ON DELETE SET NULL,
  quantity INTEGER NOT NULL,
  price_at_time DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 6. Payments Table
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  card_last4 TEXT NOT NULL,
  name_on_card TEXT,
  status TEXT DEFAULT 'completed',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Enable Row Level Security (RLS) but add policies to allow our app to work
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE food_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Create policies to allow all operations for the mini project
CREATE POLICY "Allow all operations for users" ON users FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations for food_items" ON food_items FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations for cart" ON cart FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations for orders" ON orders FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations for order_items" ON order_items FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations for payments" ON payments FOR ALL USING (true) WITH CHECK (true);

-- Seed Data
-- 1. Admin User (admin / admin123)
-- Note: In a real app, passwords should be hashed.
INSERT INTO users (username, password) 
VALUES ('admin', 'admin123')
ON CONFLICT (username) DO NOTHING;

-- 2. Food Items
INSERT INTO food_items (name, description, price, category, image_url) VALUES
('Classic Wagyu Burger', 'Double wagyu beef patty, aged cheddar, caramelized onions, and truffle mayo on a brioche bun.', 18.99, 'Burgers', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80'),
('Truffle Mushroom Pizza', 'Wild mushrooms, fresh mozzarella, roasted garlic, and white truffle oil on sourdough crust.', 22.50, 'Pizza', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80'),
('Spicy Tonkotsu Ramen', '24-hour pork bone broth, chashu pork, nitamago egg, black garlic oil, and spicy miso.', 16.95, 'Asian', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80'),
('Grilled Salmon Salad', 'Atlantic salmon, baby spinach, avocado, cherry tomatoes, and lemon-herb vinaigrette.', 19.50, 'Salads', 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80'),
('Dragon Roll Sushi', 'Shrimp tempura, eel, avocado, topped with spicy mayo and unagi sauce.', 24.00, 'Asian', 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80'),
('Wild Berry Pancakes', 'Fluffy buttermilk pancakes, fresh seasonal berries, maple syrup, and whipped cream.', 14.99, 'Breakfast', 'https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?auto=format&fit=crop&w=800&q=80'),
('Aged Ribeye Steak', '12oz grass-fed ribeye, garlic butter, rosemary, and roasted fingerling potatoes.', 34.50, 'Steaks', 'https://images.unsplash.com/photo-1546241072-48010ad28c2c?auto=format&fit=crop&w=800&q=80'),
('Butter Chicken Bliss', 'Tender chicken in a rich, creamy tomato gravy. Served with garlic naan.', 17.50, 'Indian', 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80'),
('Avocado Toast Deluxe', 'Sourdough bread, smashed avocado, heirloom tomatoes, poached egg, and feta cheese.', 13.95, 'Breakfast', 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80'),
('Chocolate Lava Flow', 'Warm chocolate cake with a molten center, served with Madagascan vanilla bean gelato.', 10.50, 'Desserts', 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80'),
('Pan-Seared Scallops', 'Jumbo Hokkaido scallops, pea purée, crispy prosciutto, and lemon butter sauce.', 26.00, 'Appetizers', 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80'),
('Lobster Thermidor', 'Creamy lobster meat baked in its shell with cognac, mustard, and parmesan crust.', 45.00, 'Main Course', 'https://images.unsplash.com/photo-1533682805518-48d1f5b8cd3a?auto=format&fit=crop&w=800&q=80'),
('Filet Mignon', 'Center-cut tenderloin, red wine reduction, truffle mashed potatoes, and asparagus.', 42.00, 'Steaks', 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80'),
('Matcha Tiramisu', 'Ceremonial grade matcha, mascarpone cream, ladyfingers, and gold leaf finish.', 12.50, 'Desserts', 'https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=800&q=80'),
('Burrata & Prosciutto', 'Creamy burrata, 24-month aged prosciutto di Parma, balsamic glaze, and arugula.', 18.00, 'Appetizers', 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80'),
('Peking Duck', 'Crispy skin roasted duck, thin pancakes, scallions, cucumber, and hoisin sauce.', 32.00, 'Asian', 'https://images.unsplash.com/photo-1512058560366-cd24295980df?auto=format&fit=crop&w=800&q=80'),
('Saffron Risotto', 'Golden saffron-infused arborio rice with jumbo prawns and toasted pine nuts.', 28.50, 'Main Course', 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80'),
('Herb-Crusted Lamb Chops', 'New Zealand lamb chops, mint pesto, roasted vegetables, and pomegranate seeds.', 38.00, 'Main Course', 'https://images.unsplash.com/photo-1602853183950-843e1d68366d?auto=format&fit=crop&w=800&q=80'),
('Greek Mezze Platter', 'Hummus, tzatziki, dolmades, kalamata olives, and warm pita bread.', 16.00, 'Appetizers', 'https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&w=800&q=80'),
('Pistachio Baklava', 'Layers of phyllo pastry, crushed pistachios, and orange blossom honey syrup.', 9.50, 'Desserts', 'https://images.unsplash.com/photo-1519676867240-f031ee04da16?auto=format&fit=crop&w=800&q=80');
