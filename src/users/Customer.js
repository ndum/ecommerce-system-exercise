/**
 * Customer class
 * This class is partially complete - some methods are ready to use
 */
export default class Customer {
  #id;
  #name;
  #email;
  #address;

  constructor(id, name, email, address) {
    this.#id = id;
    this.#name = name;
    this.#email = email;
    this.#address = address;
  }

  get id() {
    return this.#id;
  }

  get name() {
    return this.#name;
  }

  get email() {
    return this.#email;
  }

  get address() {
    return this.#address;
  }

  set address(newAddress) {
    this.#address = newAddress;
  }

  /**
   * Get customer information
   * This method is ready to use
   */
  getInfo() {
    return {
      id: this.#id,
      name: this.#name,
      email: this.#email,
      address: this.#address.getInfo()
    };
  }
}
