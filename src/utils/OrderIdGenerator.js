/**
 * OrderIdGenerator utility class
 * Generates unique order IDs
 * This class is ready to use
 */
export default class OrderIdGenerator {
  static #counter = 1;

  /**
   * Generate a unique order ID
   * Format: ORD-YYYYMMDD-XXXX
   */
  static generate() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    const dateStr = `${year}${month}${day}`;
    const counterStr = String(this.#counter).padStart(4, '0');
    
    this.#counter++;
    
    return `ORD-${dateStr}-${counterStr}`;
  }

  /**
   * Reset counter (useful for testing)
   */
  static resetCounter() {
    this.#counter = 1;
  }
}
