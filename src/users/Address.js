/**
 * Address class
 * This class is ready to use
 */
export default class Address {
  #street;
  #city;
  #postalCode;
  #country;

  constructor(street, city, postalCode, country) {
    this.#street = street;
    this.#city = city;
    this.#postalCode = postalCode;
    this.#country = country;
  }

  get street() {
    return this.#street;
  }

  get city() {
    return this.#city;
  }

  get postalCode() {
    return this.#postalCode;
  }

  get country() {
    return this.#country;
  }

  /**
   * Get formatted address string
   */
  getFormattedAddress() {
    return `${this.#street}, ${this.#postalCode} ${this.#city}, ${this.#country}`;
  }

  /**
   * Get address information as object
   */
  getInfo() {
    return {
      street: this.#street,
      city: this.#city,
      postalCode: this.#postalCode,
      country: this.#country
    };
  }
}
