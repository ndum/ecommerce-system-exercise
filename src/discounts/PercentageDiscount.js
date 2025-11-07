import Discount from './Discount.js';

/**
 * PercentageDiscount class - reduces price by a percentage
 * TODO: Complete this class implementation
 */
export default class PercentageDiscount extends Discount {
  // TODO: Add private field for percentage

  /**
   * Create a percentage discount
   * @param {string} name - Discount name
   * @param {number} percentage - Percentage to discount (e.g., 20 for 20% off)
   * TODO: Implement this constructor
   */
  constructor(name, percentage) {
    // TODO: Call parent constructor with name
    // TODO: Validate that percentage is between 0 and 100
    // TODO: Store percentage in private field
  }

  /**
   * Calculate discounted price
   * TODO: Implement this method
   * @param {number} originalPrice - The original price
   * @returns {number} The price after percentage discount
   */
  calculate(originalPrice) {
    // TODO: Calculate and return the discounted price
    // Formula: originalPrice * (1 - percentage/100)
    // Round to 2 decimal places
  }

  // TODO: Add getter for percentage
}
