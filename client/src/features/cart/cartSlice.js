import { createSlice } from '@reduxjs/toolkit';

// Detect and purge old hardcoded mock items if they were saved in localStorage
const isLegacyMockItem = (item) => {
  if (!item) return false;
  if (item.pizzaId === 'custom' && item.price === 14.99 && item.image?.includes('photo-1593560708920')) return true;
  if (item.pizzaId === 'p3' && item.name === 'Pepperoni Feast' && item.price === 12.49) return true;
  if (item.pizzaId === 'gb1' && item.name === 'Garlic Bread' && item.price === 4.49) return true;
  return false;
};

const loadCartFromStorage = () => {
  try {
    const serializedCart = localStorage.getItem('cart');
    if (!serializedCart) {
      return [];
    }
    const parsed = JSON.parse(serializedCart);
    if (!Array.isArray(parsed)) {
      return [];
    }
    // Filter out any legacy dummy mock items if present so only real-time selected items remain
    const cleanItems = parsed.filter(item => !isLegacyMockItem(item));
    if (cleanItems.length !== parsed.length) {
      localStorage.setItem('cart', JSON.stringify(cleanItems));
    }
    return cleanItems;
  } catch (err) {
    return [];
  }
};

const initialState = {
  items: loadCartFromStorage(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItemIndex = state.items.findIndex(
        (item) => 
          item.pizzaId === action.payload.pizzaId && 
          JSON.stringify(item.pizzaConfig) === JSON.stringify(action.payload.pizzaConfig)
      );

      if (existingItemIndex >= 0) {
        state.items[existingItemIndex].quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((_, index) => index !== action.payload);
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    updateQuantity: (state, action) => {
      const { index, quantity } = action.payload;
      if (quantity > 0) {
        state.items[index].quantity = quantity;
      } else {
        state.items = state.items.filter((_, i) => i !== index);
      }
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    clearCart: (state) => {
      state.items = [];
      localStorage.removeItem('cart');
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;

export const selectCartTotal = (state) => 
  state.cart.items.reduce((total, item) => total + (item.price * item.quantity), 0);

export default cartSlice.reducer;
