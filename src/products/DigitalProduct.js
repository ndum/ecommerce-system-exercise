import Product from './Product.js';

/**
 * DigitalProduct class for downloadable products
 * TODO: Complete this class implementation
 */
export default class DigitalProduct extends Product {
  // TODO: Add private fields for downloadUrl and fileSize (in MB)
  
  constructor(id, name, price, description, downloadUrl, fileSize) {
    // TODO: Call parent constructor
    // TODO: Initialize downloadUrl and fileSize
  }

  /**
   * Get download information
   * TODO: Implement this method
   * Should return an object with url and size properties
   */
  getDownloadInfo() {
    // TODO: Return object with download info
  }

  /**
   * Digital products have no shipping cost
   * The base getTotalPrice() method is sufficient, but you can override if needed
   */

  // TODO: Add getter for downloadUrl
  
  // TODO: Add getter for fileSize
}
