import PhysicalProduct from './PhysicalProduct.js';
import DigitalProduct from './DigitalProduct.js';

/**
 * Factory class for creating products
 * TODO: Complete the createProduct method
 */
export default class ProductFactory {
  /**
   * Create a product based on type
   * @param {string} type - Product type ('physical' or 'digital')
   * @param {object} productData - Product data
   * TODO: Implement this static method
   */
  static createProduct(type, productData) {
    // TODO: Check the type parameter
    // TODO: If type is 'physical', create and return a PhysicalProduct
    // TODO: If type is 'digital', create and return a DigitalProduct
    // TODO: If type is unknown, throw an error
    
    // Hint: productData will contain: id, name, price, description
    // For physical: also weight
    // For digital: also downloadUrl, fileSize
  }
}
