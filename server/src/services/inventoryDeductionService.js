const mongoose = require('mongoose');
const Inventory = require('../models/Inventory');
const Ingredient = require('../models/Ingredient');
const Menu = require('../models/Menu');
const Order = require('../models/Order');
const logger = require('../utils/logger');

// Maps Ingredient categories to Inventory categories
const INGREDIENT_TO_INVENTORY_CATEGORY = {
  crust: 'Pizza Base',
  sauce: 'Sauce',
  cheese: 'Cheese',
  'veg-topping': 'Veggies',
  'meat-topping': 'Meat',
};

const escapeRegex = (string) => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

/**
 * Deducts stock for a single inventory document safely.
 * Clamps stock at 0 (never negative) and tracks low stock items.
 */
const deductFromDoc = async (doc, qty, lowStockItems) => {
  if (!doc) return null;
  const currentStock = Number(doc.stock) || 0;
  const newStock = Math.max(0, Number((currentStock - qty).toFixed(2)));
  doc.stock = newStock;
  await doc.save();

  logger.info(`📉 Deducted ${qty} from "${doc.itemName}" (new stock: ${doc.stock}, category: ${doc.category})`);

  if (doc.stock <= doc.threshold) {
    lowStockItems.push(doc);
  }
  return doc;
};

/**
 * Finds best matching inventory item by name or fallback category.
 */
const findAndDeduct = async (nameHint, categoryHint, qty, lowStockItems) => {
  let doc = null;

  if (nameHint) {
    const cleanHint = nameHint.trim();
    // 1. Exact match
    doc = await Inventory.findOne({
      itemName: { $regex: new RegExp(`^${escapeRegex(cleanHint)}$`, 'i') }
    });

    // 2. Contains match
    if (!doc) {
      doc = await Inventory.findOne({
        itemName: { $regex: new RegExp(escapeRegex(cleanHint), 'i') }
      });
    }

    // 3. Reverse contains match (e.g. inventory has "Capsicum", hint is "Fresh Green Capsicum")
    if (!doc) {
      const allCategory = categoryHint ? await Inventory.find({ category: categoryHint }) : await Inventory.find();
      for (const inv of allCategory) {
        if (cleanHint.toLowerCase().includes(inv.itemName.toLowerCase())) {
          doc = inv;
          break;
        }
      }
    }
  }

  // 4. Fallback by category
  if (!doc && categoryHint) {
    doc = await Inventory.findOne({ category: categoryHint }).sort({ stock: -1 });
  }

  if (doc) {
    return await deductFromDoc(doc, qty, lowStockItems);
  }

  logger.warn(`⚠️ Could not find inventory item matching name "${nameHint}" or category "${categoryHint}"`);
  return null;
};

/**
 * Main function: Deduct stock for an entire order.
 */
exports.deductStockForOrder = async (order) => {
  if (!order || !order.items || order.items.length === 0) {
    return [];
  }

  // Prevent double deduction
  if (order.inventoryDeducted) {
    logger.info(`ℹ️ Order ${order._id} inventory already deducted, skipping.`);
    return [];
  }

  const lowStockItems = [];

  for (const item of order.items) {
    const qty = Math.max(1, Number(item.quantity) || 1);
    const itemName = (item.name || '').trim();

    // ── 1. Check for Direct Match in Inventory (Sides, Drinks, Desserts, exact names) ──
    let directItem = null;
    if (itemName) {
      directItem = await Inventory.findOne({
        itemName: { $regex: new RegExp(`^${escapeRegex(itemName)}$`, 'i') }
      });
      if (!directItem) {
        // Try substring search
        directItem = await Inventory.findOne({
          itemName: { $regex: new RegExp(escapeRegex(itemName), 'i') }
        });
      }
    }

    // If direct item is a Side, Beverage, or Dessert, deduct directly and proceed
    if (directItem && ['Sides', 'Beverages', 'Desserts'].includes(directItem.category)) {
      await deductFromDoc(directItem, qty, lowStockItems);
      continue;
    }

    // ── 2. Custom Pizza ──
    if (item.isCustom && item.pizzaConfig) {
      const cfg = item.pizzaConfig;

      // Extract all raw ingredient refs (can be IDs, objects, or strings)
      const rawIngredients = [];
      if (cfg.base) rawIngredients.push({ val: cfg.base, cat: 'Pizza Base', role: 'crust' });
      if (cfg.sauce) rawIngredients.push({ val: cfg.sauce, cat: 'Sauce', role: 'sauce' });
      if (cfg.cheese) rawIngredients.push({ val: cfg.cheese, cat: 'Cheese', role: 'cheese' });

      if (Array.isArray(cfg.veggies)) {
        cfg.veggies.forEach(v => rawIngredients.push({ val: v, cat: 'Veggies', role: 'veg-topping' }));
      }
      if (Array.isArray(cfg.meat)) {
        cfg.meat.forEach(m => rawIngredients.push({ val: m, cat: 'Meat', role: 'meat-topping' }));
      } else if (cfg.meat) {
        rawIngredients.push({ val: cfg.meat, cat: 'Meat', role: 'meat-topping' });
      }

      for (const entry of rawIngredients) {
        let ingName = '';
        let ingCategory = entry.cat;

        if (entry.val && typeof entry.val === 'object') {
          ingName = entry.val.name || '';
          if (entry.val.category) {
            ingCategory = INGREDIENT_TO_INVENTORY_CATEGORY[entry.val.category] || entry.val.category;
          }
        } else if (typeof entry.val === 'string') {
          if (mongoose.Types.ObjectId.isValid(entry.val)) {
            const ingDoc = await Ingredient.findById(entry.val).lean();
            if (ingDoc) {
              ingName = ingDoc.name;
              ingCategory = INGREDIENT_TO_INVENTORY_CATEGORY[ingDoc.category] || entry.cat;
            }
          } else {
            ingName = entry.val;
          }
        }

        await findAndDeduct(ingName, ingCategory, qty, lowStockItems);
      }
      continue;
    }

    // ── 3. Standard Menu Item / Pizza ──
    // If direct item was matched and not a pizza, deduct it
    if (directItem && directItem.category !== 'Pizza Base' && directItem.category !== 'Sauce' && directItem.category !== 'Cheese') {
      await deductFromDoc(directItem, qty, lowStockItems);
      continue;
    }

    // Standard Pizza deduction: Base + Sauce + Cheese + Pizza-specific toppings
    // Base, Sauce, Cheese
    await findAndDeduct('Standard Pizza Base', 'Pizza Base', qty, lowStockItems);
    await findAndDeduct('Standard Pizza Sauce', 'Sauce', qty, lowStockItems);
    await findAndDeduct('Standard Pizza Cheese', 'Cheese', qty, lowStockItems);

    // Pizza-specific toppings from name and description
    const fullText = `${itemName} ${item.description || ''}`.toLowerCase();

    if (fullText.includes('pepperoni')) {
      await findAndDeduct('Chicken Pepperoni', 'Meat', qty, lowStockItems);
    }
    if (fullText.includes('keema') || fullText.includes('pyaza')) {
      await findAndDeduct('Chicken Sausage Slices', 'Meat', qty, lowStockItems);
      await findAndDeduct('Onion', 'Veggies', qty, lowStockItems);
    }
    if (fullText.includes('paneer')) {
      await findAndDeduct('Paneer Cubes', 'Veggies', qty, lowStockItems);
      await findAndDeduct('Capsicum', 'Veggies', qty, lowStockItems);
    }
    if (fullText.includes('farmhouse')) {
      await findAndDeduct('Onion', 'Veggies', qty, lowStockItems);
      await findAndDeduct('Capsicum', 'Veggies', qty, lowStockItems);
      await findAndDeduct('Mushroom', 'Veggies', qty, lowStockItems);
      await findAndDeduct('Tomato', 'Veggies', qty, lowStockItems);
    }
    if (fullText.includes('corn')) {
      await findAndDeduct('Sweet Corn', 'Veggies', qty, lowStockItems);
    }
    if (fullText.includes('mushroom') && !fullText.includes('farmhouse')) {
      await findAndDeduct('Mushroom', 'Veggies', qty, lowStockItems);
    }
    if (fullText.includes('dominator') || fullText.includes('meat lover')) {
      await findAndDeduct('Pepper Barbecue Chicken Chunks', 'Meat', qty, lowStockItems);
      await findAndDeduct('Grilled Chicken Strips', 'Meat', qty, lowStockItems);
      await findAndDeduct('Chicken Sausage Slices', 'Meat', qty, lowStockItems);
    } else if (fullText.includes('bbq') || fullText.includes('barbecue')) {
      await findAndDeduct('Pepper Barbecue Chicken Chunks', 'Meat', qty, lowStockItems);
    } else if (fullText.includes('chicken') && !fullText.includes('pepperoni') && !fullText.includes('keema')) {
      await findAndDeduct('Grilled Chicken Strips', 'Meat', qty, lowStockItems);
    }
    if (fullText.includes('extravaganza')) {
      await findAndDeduct('Onion', 'Veggies', qty, lowStockItems);
      await findAndDeduct('Capsicum', 'Veggies', qty, lowStockItems);
      await findAndDeduct('Mushroom', 'Veggies', qty, lowStockItems);
      await findAndDeduct('Sweet Corn', 'Veggies', qty, lowStockItems);
      await findAndDeduct('Black Olive', 'Veggies', qty, lowStockItems);
    }
    if (fullText.includes('green wave') || fullText.includes('veggie blast')) {
      await findAndDeduct('Onion', 'Veggies', qty, lowStockItems);
      await findAndDeduct('Capsicum', 'Veggies', qty, lowStockItems);
      await findAndDeduct('Jalapeno', 'Veggies', qty, lowStockItems);
    }
  }

  // Deduplicate low stock items
  const uniqueLowStock = [];
  const seenIds = new Set();
  for (const item of lowStockItems) {
    if (item && item._id && !seenIds.has(item._id.toString())) {
      seenIds.add(item._id.toString());
      uniqueLowStock.push(item);
    }
  }

  // Mark order as inventory deducted
  try {
    await Order.findByIdAndUpdate(order._id, { inventoryDeducted: true });
    order.inventoryDeducted = true;
  } catch (err) {
    logger.warn('Failed to update inventoryDeducted flag: ' + err.message);
  }

  // Broadcast real-time socket event to admin room if socket is available
  try {
    const io = global.io;
    if (io) {
      io.to('admin_room').emit('inventory_updated', {
        timestamp: Date.now(),
        orderId: order._id,
        lowStockItems: uniqueLowStock
      });
      logger.info('📡 Emitted inventory_updated socket event to admin_room');
    }
  } catch (socketErr) {
    logger.warn('Socket emit notice: ' + socketErr.message);
  }

  return uniqueLowStock;
};
