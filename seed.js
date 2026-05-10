const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  'https://popzepbszsytcovtvwyv.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBvcHplcGJzenN5dGNvdnR2d3l2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgyNjAzODQsImV4cCI6MjA5MzgzNjM4NH0.2kf5KGg5ElRPPAem4RalHGLiGkXbJ-E5UMnt0rVpVD8'
);

async function seed() {
  console.log('Seeding users...');
  const { error: userError } = await supabase.from('users').insert([
    { username: 'admin', password: 'admin123' }
  ]);
  if (userError) console.error('User error:', userError);

  console.log('Seeding food items...');
  const items = [
    { name: 'Classic Wagyu Burger', description: 'Double wagyu beef patty, aged cheddar, caramelized onions, and truffle mayo on a brioche bun.', price: 18.99, category: 'Burgers', image_url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80' },
    { name: 'Truffle Mushroom Pizza', description: 'Wild mushrooms, fresh mozzarella, roasted garlic, and white truffle oil on sourdough crust.', price: 22.50, category: 'Pizza', image_url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80' },
    { name: 'Spicy Tonkotsu Ramen', description: '24-hour pork bone broth, chashu pork, nitamago egg, black garlic oil, and spicy miso.', price: 16.95, category: 'Asian', image_url: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80' },
    { name: 'Grilled Salmon Salad', description: 'Atlantic salmon, baby spinach, avocado, cherry tomatoes, and lemon-herb vinaigrette.', price: 19.50, category: 'Salads', image_url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80' },
    { name: 'Dragon Roll Sushi', description: 'Shrimp tempura, eel, avocado, topped with spicy mayo and unagi sauce.', price: 24.00, category: 'Asian', image_url: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80' },
    { name: 'Wild Berry Pancakes', description: 'Fluffy buttermilk pancakes, fresh seasonal berries, maple syrup, and whipped cream.', price: 14.99, category: 'Breakfast', image_url: 'https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?auto=format&fit=crop&w=800&q=80' },
    { name: 'Aged Ribeye Steak', description: '12oz grass-fed ribeye, garlic butter, rosemary, and roasted fingerling potatoes.', price: 34.50, category: 'Steaks', image_url: 'https://images.unsplash.com/photo-1546241072-48010ad28c2c?auto=format&fit=crop&w=800&q=80' },
    { name: 'Butter Chicken Bliss', description: 'Tender chicken in a rich, creamy tomato gravy. Served with garlic naan.', price: 17.50, category: 'Indian', image_url: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80' },
    { name: 'Avocado Toast Deluxe', description: 'Sourdough bread, smashed avocado, heirloom tomatoes, poached egg, and feta cheese.', price: 13.95, category: 'Breakfast', image_url: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80' },
    { name: 'Chocolate Lava Flow', description: 'Warm chocolate cake with a molten center, served with Madagascan vanilla bean gelato.', price: 10.50, category: 'Desserts', image_url: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=800&q=80' },
    { name: 'Pan-Seared Scallops', description: 'Jumbo Hokkaido scallops, pea purée, crispy prosciutto, and lemon butter sauce.', price: 26.00, category: 'Appetizers', image_url: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=800&q=80' },
    { name: 'Lobster Thermidor', description: 'Creamy lobster meat baked in its shell with cognac, mustard, and parmesan crust.', price: 45.00, category: 'Main Course', image_url: 'https://images.unsplash.com/photo-1533682805518-48d1f5b8cd3a?auto=format&fit=crop&w=800&q=80' },
    { name: 'Filet Mignon', description: 'Center-cut tenderloin, red wine reduction, truffle mashed potatoes, and asparagus.', price: 42.00, category: 'Steaks', image_url: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80' },
    { name: 'Matcha Tiramisu', description: 'Ceremonial grade matcha, mascarpone cream, ladyfingers, and gold leaf finish.', price: 12.50, category: 'Desserts', image_url: 'https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=800&q=80' },
    { name: 'Burrata & Prosciutto', description: 'Creamy burrata, 24-month aged prosciutto di Parma, balsamic glaze, and arugula.', price: 18.00, category: 'Appetizers', image_url: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80' },
    { name: 'Peking Duck', description: 'Crispy skin roasted duck, thin pancakes, scallions, cucumber, and hoisin sauce.', price: 32.00, category: 'Asian', image_url: 'https://images.unsplash.com/photo-1512058560366-cd24295980df?auto=format&fit=crop&w=800&q=80' },
    { name: 'Saffron Risotto', description: 'Golden saffron-infused arborio rice with jumbo prawns and toasted pine nuts.', price: 28.50, category: 'Main Course', image_url: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80' },
    { name: 'Herb-Crusted Lamb Chops', description: 'New Zealand lamb chops, mint pesto, roasted vegetables, and pomegranate seeds.', price: 38.00, category: 'Main Course', image_url: 'https://images.unsplash.com/photo-1602853183950-843e1d68366d?auto=format&fit=crop&w=800&q=80' },
    { name: 'Greek Mezze Platter', description: 'Hummus, tzatziki, dolmades, kalamata olives, and warm pita bread.', price: 16.00, category: 'Appetizers', image_url: 'https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&w=800&q=80' },
    { name: 'Pistachio Baklava', description: 'Layers of phyllo pastry, crushed pistachios, and orange blossom honey syrup.', price: 9.50, category: 'Desserts', image_url: 'https://images.unsplash.com/photo-1519676867240-f031ee04da16?auto=format&fit=crop&w=800&q=80' }
  ];

  const { error: foodError } = await supabase.from('food_items').insert(items);
  if (foodError) console.error('Food error:', foodError);
  
  console.log('Seeding complete.');
}

seed();
