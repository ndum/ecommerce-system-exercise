/**
 * Base Product class
 * All products in the system inherit from this class
 */
export default class Product {
  #id;
  #name;
  #price;
  #description;

  constructor(id, name, price, description = '') {
    if (price < 0) {
      throw new Error('Price cannot be negative');
    }

    this.#id = id;
    this.#name = name;
    this.#price = price;
    this.#description = description;
  }

  get id() {
    return this.#id;
  }

  get name() {
    return this.#name;
  }

  get price() {
    return this.#price;
  }

  get description() {
    return this.#description;
  }

  set price(newPrice) {
    if (newPrice < 0) {
      throw new Error('Price cannot be negative');
    }
    this.#price = newPrice;
  }

  /**
   * Calculate the total price including any additional costs
   * This method can be overridden by subclasses
   */
  getTotalPrice() {
    return this.#price;
  }

  /**
   * Get basic product information
   */
  getInfo() {
    return {
      id: this.#id,
      name: this.#name,
      price: this.#price,
      description: this.#description,
      totalPrice: this.getTotalPrice()
    };
  }
}
