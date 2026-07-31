const mongoose = require('mongoose');
const Product = require('./src/models/Product');
require('dotenv').config();

const products = [
  { name: 'Apple iPhone 15 Pro Max', description: 'Latest flagship iPhone with titanium body and A17 Pro chip.', price: 1199.99, imageUrl: 'https://images.unsplash.com/photo-1696423736561-399fa5b4cbca?w=500&q=80', category: 'Smartphones', stock: 50 },
  { name: 'Sony WH-1000XM5', description: 'Industry leading noise canceling wireless headphones.', price: 348.00, imageUrl: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500&q=80', category: 'Audio', stock: 100 },
  { name: 'MacBook Pro 14"', description: 'M3 Pro chip, 18GB RAM, 512GB SSD. Built for pros.', price: 1999.00, imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80', category: 'Laptops', stock: 30 },
  { name: 'Logitech MX Master 3S', description: 'Advanced wireless mouse with ultra-fast scrolling.', price: 99.99, imageUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80', category: 'Accessories', stock: 200 },
  { name: 'Sony PlayStation 5', description: 'Next-gen gaming console with ultra-high speed SSD.', price: 499.99, imageUrl: 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=500&q=80', category: 'Gaming', stock: 15 },
  { name: 'Samsung 49" Odyssey G9', description: 'Curved gaming monitor with 240Hz refresh rate.', price: 1299.99, imageUrl: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=500&q=80', category: 'Monitors', stock: 10 }
];

mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mini-ecommerce')
  .then(async () => {
    console.log('Connected to DB. Seeding products...');
    await Product.deleteMany(); // Clear existing products
    await Product.insertMany(products);
    console.log('Products seeded successfully!');
    process.exit();
  })
  .catch(err => {
    console.error('Error seeding data:', err);
    process.exit(1);
  });
