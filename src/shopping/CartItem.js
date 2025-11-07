/**
 * CartItem class - represents a product in the shopping cart with quantity
 * This class is ready to use
 */
export default class CartItem {
  #product;
  #quantity;

  constructor(product, quantity = 1) {
    if (quantity < 1) {
      throw new Error('Quantity must be at least 1');
    }

    this.#product = product;
    this.#quantity = quantity;
  }

  get product() {
    return this.#product;
  }

  get quantity() {
    return this.#quantity;
  }

  set quantity(newQuantity) {
    if (newQuantity < 1) {
      throw new Error('Quantity must be at least 1');
    }
    this.#quantity = newQuantity;
  }

  /**
   * Calculate total price for this cart item (product price * quantity)
   */
  getTotalPrice() {
    return this.#product.getTotalPrice() * this.#quantity;
  }

  /**
   * Get item information
   */
  getInfo() {
    return {
      product: this.#product.getInfo(),
      quantity: this.#quantity,
      totalPrice: this.getTotalPrice()
    };
  }
}
