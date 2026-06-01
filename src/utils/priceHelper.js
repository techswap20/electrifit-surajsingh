/**
 * Calculate discount percentage from old price and current price
 * @param {number|string} oldPrice - Original price
 * @param {number|string} currentPrice - Current/sale price
 * @returns {number} Discount percentage (0-100)
 */
export const calculateDiscount = (oldPrice, currentPrice) => {
  if (!oldPrice || !currentPrice) return 0;
  
  const old = parseFloat(oldPrice);
  const current = parseFloat(currentPrice);
  
  if (isNaN(old) || isNaN(current) || old <= 0) return 0;
  if (current >= old) return 0;
  
  return Math.round(((old - current) / old) * 100);
};

/**
 * Get discount display text
 * @param {number} discount - Discount percentage
 * @returns {string} Formatted discount text
 */
export const getDiscountText = (discount) => {
  if (discount <= 0) return null;
  return `${discount}% OFF`;
};

/**
 * Calculate savings amount
 * @param {number|string} oldPrice - Original price
 * @param {number|string} currentPrice - Current/sale price
 * @returns {string} Formatted savings amount
 */
export const calculateSavings = (oldPrice, currentPrice) => {
  const old = parseFloat(oldPrice);
  const current = parseFloat(currentPrice);
  
  if (isNaN(old) || isNaN(current) || old <= current) return '₹0';
  
  const savings = old - current;
  return `₹${savings.toFixed(2)}`;
};
