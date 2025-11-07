import Product from './Product.js';

/**
 * PhysicalProduct class for products that need shipping
 * TODO: Complete this class implementation
 */
export default class PhysicalProduct extends Product {
  // TODO: Add private fields for weight and shippingCost
  
  constructor(id, name, price, description, weight) {
    // TODO: Call parent constructor
    // TODO: Initialize weight and calculate shipping cost
  }

  /**
   * Calculate shipping cost based on weight
   * Base rate: 5.00, plus 2.00 per kg
   * TODO: Implement this method
   */
  calculateShippingCost() {
    // TODO: Return calculated shipping cost
  }

  /**
   * Override getTotalPrice to include shipping
   * TODO: Implement this method
   */
  getTotalPrice() {
    // TODO: Return price + shipping cost
  }

  // TODO: Add getter for weight
  
  // TODO: Add getter for shippingCost
}
