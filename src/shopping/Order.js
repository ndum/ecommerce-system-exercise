import OrderIdGenerator from '../utils/OrderIdGenerator.js';

/**
 * Order class - represents a completed order
 * TODO: Complete this class implementation
 */
export default class Order {
  // TODO: Add private fields for:
  //   - orderId
  //   - customer
  //   - items (array)
  //   - totalAmount
  //   - createdAt (timestamp)

  /**
   * Create an order from a cart
   * @param {Customer} customer - The customer placing the order
   * @param {Cart} cart - The shopping cart
   * TODO: Implement this constructor
   */
  constructor(customer, cart) {
    // TODO: Generate unique order ID using OrderIdGenerator.generate()
    // TODO: Store customer
    // TODO: Copy items from cart (use cart.items)
    // TODO: Store total amount from cart (use cart.getTotal())
    // TODO: Store creation timestamp (new Date())
  }

  /**
   * Get order summary
   * TODO: Implement this method
   * Should return an object with all order information
   */
  getOrderSummary() {
    // TODO: Return object containing:
    //   - orderId
    //   - customer info (use customer.getInfo())
    //   - items (map to include product info and quantity)
    //   - totalAmount
    //   - createdAt
  }

  // TODO: Add getter for orderId
  
  // TODO: Add getter for customer
  
  // TODO: Add getter for items
  
  // TODO: Add getter for totalAmount
  
  // TODO: Add getter for createdAt
}
