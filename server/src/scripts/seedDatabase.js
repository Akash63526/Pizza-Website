require('dotenv').config();
const mongoose = require('mongoose');
const slugify = require('slugify');
const Menu = require('../models/Menu');
const Ingredient = require('../models/Ingredient');
const Inventory = require('../models/Inventory');
const Coupon = require('../models/Coupon');
const Review = require('../models/Review');
const User = require('../models/User');
const config = require('../config/env');

const menuItems = require('../seeds/menuSeed');
const ingredientItems = require('../seeds/ingredientSeed');
const couponItems = require('../seeds/couponSeed');
const reviewItems = require('../seeds/reviewSeed');

const INVENTORY_CATEGORY_MAP = {
  'crust': 'Pizza Base',
  'sauce': 'Sauce',
  'cheese': 'Cheese',
  'veg-topping': 'Veggies',
  'meat-topping': 'Meat'
};

const GENERIC_INVENTORY = [
  { itemName: 'Standard Pizza Base', category: 'Pizza Base', stock: 500, threshold: 50, unitPrice: 20 },
  { itemName: 'Standard Pizza Sauce', category: 'Sauce', stock: 500, threshold: 50, unitPrice: 10 },
  { itemName: 'Standard Pizza Cheese', category: 'Cheese', stock: 500, threshold: 50, unitPrice: 30 }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(config.mongoose.url);
    console.log('📦 Connected to MongoDB');

    // 1. Wipe existing collections
    await Promise.all([
      Ingredient.deleteMany({}),
      Inventory.deleteMany({}),
      Menu.deleteMany({}),
      Coupon.deleteMany({}),
      Review.deleteMany({})
    ]);
    console.log('🧹 Cleared existing collections (Ingredients, Inventory, Menu, Coupons, Reviews)');

    // 2. Seed Default Users
    const defaultUsers = [
      {
        name: 'Demo Admin',
        email: 'admin@pizza.com',
        password: 'password123',
        role: 'admin',
        isVerified: true
      },
      {
        name: 'Demo Customer',
        email: 'customer@pizza.com',
        password: 'password123',
        role: 'user',
        isVerified: true
      }
    ];

    if (config.admin?.email && config.admin?.defaultPassword) {
      defaultUsers.push({
        name: 'System Admin',
        email: config.admin.email.trim().toLowerCase(),
        password: config.admin.defaultPassword,
        role: 'admin',
        isVerified: true
      });
    }

    for (const userData of defaultUsers) {
      const email = userData.email.trim().toLowerCase();
      const existing = await User.findOne({ email });
      if (!existing) {
        await User.create({ ...userData, email });
        console.log(`👤 Seeded user: ${email} (${userData.role})`);
      } else {
        console.log(`ℹ️ User already exists: ${email}`);
      }
    }

    const customerUser = await User.findOne({ email: 'customer@pizza.com' });

    // 3. Seed Ingredients
    const ingredientsWithSlugs = ingredientItems.map(ing => ({
      ...ing,
      slug: ing.slug || slugify(ing.name, { lower: true, strict: true })
    }));
    const insertedIngredients = await Ingredient.insertMany(ingredientsWithSlugs);
    console.log(`✅ Inserted ${insertedIngredients.length} ingredients with local images`);

    // 4. Seed Inventory
    const inventoryData = ingredientItems.map(ing => ({
      itemName: ing.name,
      category: INVENTORY_CATEGORY_MAP[ing.category] || 'Veggies',
      stock: 100,
      threshold: 20,
      unitPrice: 10
    }));
    inventoryData.push(...GENERIC_INVENTORY);
    const insertedInventory = await Inventory.insertMany(inventoryData);
    console.log(`✅ Inserted ${insertedInventory.length} inventory items`);

    // 5. Seed Menu Items
    const formattedMenu = menuItems.map(item => {
      const isPizza = item.category === 'veg-pizza' || item.category === 'nonveg-pizza';
      const sizes = (item.sizes && item.sizes.length > 0)
        ? item.sizes
        : isPizza
          ? [
              { name: 'small', price: item.basePrice },
              { name: 'medium', price: Math.round(item.basePrice * 1.35) },
              { name: 'large', price: Math.round(item.basePrice * 1.7) }
            ]
          : [{ name: 'medium', price: item.basePrice }];

      return {
        ...item,
        slug: item.slug || slugify(item.name, { lower: true, strict: true }),
        sizes,
        isAvailable: item.isAvailable !== undefined ? item.isAvailable : true,
        stock: item.stock || 500,
        rating: item.rating || 4.7,
        totalReviews: item.totalReviews || 120,
        preparationTime: item.preparationTime || (isPizza ? 20 : 10),
      };
    });

    const insertedMenu = await Menu.insertMany(formattedMenu);
    console.log(`✅ Inserted ${insertedMenu.length} categorized menu items across all categories`);

    // 6. Seed Coupons
    const insertedCoupons = await Coupon.insertMany(couponItems);
    console.log(`✅ Inserted ${insertedCoupons.length} promotional coupons with images`);

    // 7. Seed Reviews
    const resolvedReviews = reviewItems.map(review => {
      const menuItem = insertedMenu.find(item =>
        item.name.toLowerCase().includes(review.productName.toLowerCase()) ||
        review.productName.toLowerCase().includes(item.name.toLowerCase())
      ) || insertedMenu[0];

      return {
        ...review,
        user: customerUser ? customerUser._id : null,
        menuItem: menuItem._id,
        productName: menuItem.name,
        productImage: menuItem.image
      };
    });
    const insertedReviews = await Review.insertMany(resolvedReviews);
    console.log(`✅ Inserted ${insertedReviews.length} customer reviews with avatar images`);

    console.log('\n🎉 Comprehensive database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();
