import CartItem from './CartItem.js';

/**
 * Shopping Cart class
 * TODO: Complete this class implementation
 */
export default class Cart {
  #items;
  #discount;
  // TODO: The private fields above are already declared so the clear() method works
  // Your task is to initialize and use them in the methods below

  constructor() {
    // TODO: Initialize items as empty array
    // TODO: Initialize discount as null
  }

  /**
   * Add a product to the cart
   * TODO: Implement this method
   * @param {Product} product - The product to add
   * @param {number} quantity - Quantity to add (default 1)
   */
  addItem(product, quantity = 1) {
    // TODO: Check if product already exists in cart
    // TODO: If exists, increase quantity
    // TODO: If not, create new CartItem and add to items array
  }

  /**
   * Remove a product from the cart by product ID
   * TODO: Implement this method
   * @param {string} productId - The ID of the product to remove
   */
  removeItem(productId) {
    // TODO: Find and remove the item with matching product ID
    // Hint: Use array filter or findIndex
  }

  /**
   * Calculate total price of all items in cart
   * TODO: Implement this method
   * Should apply discount if one is set
   */
  getTotal() {
    // TODO: Sum up all CartItem total prices
    // TODO: Apply discount if this.#discount exists
    // TODO: Return final total
  }

  /**
   * Apply a discount to the cart
   * TODO: Implement this method
   * @param {Discount} discount - Discount object to apply
   */
  applyDiscount(discount) {
    // TODO: Store the discount
  }

  /**
   * Get all items in the cart
   * TODO: Implement this getter
   * Return a copy of the items array to prevent external modification
   */
  get items() {
    // TODO: Return a copy of the items array
    // Hint: Use spread operator or Array.from()
  }

  /**
   * Get number of items in cart
   */
  get itemCount() {
    return this.items.length;
  }

  /**
   * Clear all items from cart
   */
  clear() {
    this.#items = [];
    this.#discount = null;
  }
}
