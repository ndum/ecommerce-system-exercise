import Discount from './Discount.js';

/**
 * FixedDiscount class - reduces price by a fixed amount
 * TODO: Complete this class implementation
 */
export default class FixedDiscount extends Discount {
  // TODO: Add private field for amount

  /**
   * Create a fixed amount discount
   * @param {string} name - Discount name
   * @param {number} amount - Fixed amount to discount
   * TODO: Implement this constructor
   */
  constructor(name, amount) {
    // TODO: Call parent constructor with name
    // TODO: Validate that amount is positive
    // TODO: Store amount in private field
  }

  /**
   * Calculate discounted price
   * TODO: Implement this method
   * @param {number} originalPrice - The original price
   * @returns {number} The price after fixed discount
   */
  calculate(originalPrice) {
    // TODO: Calculate discounted price
    // TODO: Ensure result is never negative (return 0 if discount is larger than price)
    // TODO: Round to 2 decimal places
  }

  // TODO: Add getter for amount
}
