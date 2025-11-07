/**
 * PriceCalculator utility class
 * Provides static methods for price calculations
 * This class is ready to use
 */
export default class PriceCalculator {
  /**
   * Round price to 2 decimal places
   */
  static roundPrice(price) {
    return Math.round(price * 100) / 100;
  }

  /**
   * Calculate tax amount
   * @param {number} price - Base price
   * @param {number} taxRate - Tax rate as percentage (e.g., 8.1 for 8.1% Swiss VAT)
   */
  static calculateTax(price, taxRate) {
    return this.roundPrice(price * (taxRate / 100));
  }

  /**
   * Calculate price including tax
   * @param {number} price - Base price
   * @param {number} taxRate - Tax rate as percentage
   */
  static priceWithTax(price, taxRate) {
    return this.roundPrice(price + this.calculateTax(price, taxRate));
  }

  /**
   * Format price as currency string
   * @param {number} price - Price to format
   * @param {string} currency - Currency code (default: 'CHF')
   */
  static formatPrice(price, currency = 'CHF') {
    return new Intl.NumberFormat('de-CH', {
      style: 'currency',
      currency: currency
    }).format(price);
  }
}
