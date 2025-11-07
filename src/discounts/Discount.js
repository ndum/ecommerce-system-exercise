/**
 * Abstract Discount class
 * This is a base class that other discount types will extend
 * This class is ready to use
 */
export default class Discount {
  #name;

  constructor(name) {
    if (new.target === Discount) {
      throw new Error('Discount is an abstract class and cannot be instantiated directly');
    }
    this.#name = name;
  }

  get name() {
    return this.#name;
  }

  /**
   * Calculate discounted price
   * This method must be overridden by subclasses
   * @param {number} originalPrice - The original price
   * @returns {number} The discounted price
   */
  calculate(originalPrice) {
    throw new Error('calculate() method must be implemented by subclass');
  }

  /**
   * Get discount information
   */
  getInfo() {
    return {
      name: this.#name,
      type: this.constructor.name
    };
  }
}
