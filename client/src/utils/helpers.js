export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  }).format(amount);
};

export const evaluateCoupon = (rawCode, subtotal, items = []) => {
  const code = (rawCode || '').trim().toUpperCase();
  if (!code) {
    return { success: false, message: 'Please enter a coupon code.' };
  }

  let discount = 0;
  let isFreeDelivery = false;
  let message = '';

  if (['WELCOME20', 'FIRST20', 'SUMMER20', 'MATCH20', 'LOVEPIZZA'].includes(code)) {
    if (subtotal < 199) {
      return { success: false, message: 'Code requires a minimum order of ₹199.' };
    }
    discount = Math.round(subtotal * 0.20 * 100) / 100;
    message = `Coupon applied! 20% discount (₹${discount.toFixed(2)}) deducted.`;
  } else if (['PIZZA30', 'WEEKEND30'].includes(code)) {
    if (subtotal < 249) {
      return { success: false, message: 'Code requires a minimum order of ₹249.' };
    }
    discount = Math.round(subtotal * 0.30 * 100) / 100;
    message = `Coupon applied! 30% discount (₹${discount.toFixed(2)}) deducted.`;
  } else if (code === 'CHEESELOVER') {
    if (subtotal < 349) {
      return { success: false, message: 'Code requires a minimum order of ₹349.' };
    }
    discount = Math.round(subtotal * 0.25 * 100) / 100;
    message = `Cheese Lovers Special applied! 25% discount (₹${discount.toFixed(2)}) deducted.`;
  } else if (['WEEKENDSALE', 'SLICESPRINT40'].includes(code)) {
    if (subtotal < 400) {
      return { success: false, message: 'Code requires a minimum order of ₹400.' };
    }
    discount = Math.round(subtotal * 0.40 * 100) / 100;
    message = `Mega discount applied! 40% discount (₹${discount.toFixed(2)}) deducted.`;
  } else if (code === 'COMBO499') {
    if (subtotal < 499) {
      return { success: false, message: 'Code requires a minimum order of ₹499.' };
    }
    discount = 150;
    message = 'Super Combo Offer applied! Flat ₹150 discount deducted.';
  } else if (['NEWYEAR50', 'FESTIVE50', 'PIZZA50'].includes(code)) {
    if (subtotal < 299) {
      return { success: false, message: 'Code requires a minimum order of ₹299.' };
    }
    discount = 50;
    message = 'Festive coupon applied! Flat ₹50 discount deducted.';
  } else if (code === 'MEGA100') {
    if (subtotal < 699) {
      return { success: false, message: 'Code requires a minimum order of ₹699.' };
    }
    discount = 100;
    message = 'Flat ₹100 discount applied successfully!';
  } else if (['FREEDELIVERY', 'FREESHIP'].includes(code)) {
    isFreeDelivery = true;
    message = 'Free Delivery applied successfully!';
  } else if (['BUY1GET1', 'BOGO'].includes(code)) {
    const pizzaPrices = [];
    items.forEach(item => {
      const isPizza = item.category?.toLowerCase() === 'pizza' || 
                      item.name?.toLowerCase().includes('pizza') || 
                      item.isCustom;
      if (isPizza) {
        for (let i = 0; i < (item.quantity || 1); i++) {
          pizzaPrices.push(item.price || 0);
        }
      }
    });
    if (pizzaPrices.length < 2) {
      return { success: false, message: 'BOGO coupon requires at least 2 pizzas in your cart.' };
    }
    pizzaPrices.sort((a, b) => a - b);
    const freeCount = Math.floor(pizzaPrices.length / 2);
    let bogoDiscount = 0;
    for (let i = 0; i < freeCount; i++) {
      bogoDiscount += pizzaPrices[i];
    }
    discount = Math.round(bogoDiscount * 100) / 100;
    message = `BOGO applied! You saved ₹${discount.toFixed(2)} on ${freeCount} free pizza(s).`;
  } else {
    return { success: false, message: 'Invalid coupon code. Try WELCOME20, PIZZA50, PIZZA30, or FREEDELIVERY.' };
  }

  return {
    success: true,
    code,
    discountAmount: discount,
    isFreeDelivery,
    message
  };
};
