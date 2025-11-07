# E-Commerce Product Management System

## The scenario

You're joining a development team that's building an e-commerce platform. The basic infrastructure is already in place, but several key features need to be implemented. Your task is to complete the missing pieces to make the system functional.

The system handles two types of products: physical products that need shipping, and digital products that can be downloaded. Customers can add items to their shopping cart, apply discounts, and create orders. Your implementations should be clean, modular, and follow object-oriented principles.

## Project structure

```
ecommerce-system/
├── src/
│   ├── products/
│   │   ├── Product.js           - Base class (ready to use)
│   │   ├── PhysicalProduct.js   - Needs implementation
│   │   ├── DigitalProduct.js    - Needs implementation
│   │   └── ProductFactory.js    - Needs completion
│   ├── shopping/
│   │   ├── Cart.js              - Needs implementation
│   │   ├── CartItem.js          - Helper class (ready to use)
│   │   └── Order.js             - Needs implementation
│   ├── users/
│   │   ├── Customer.js          - Partially complete
│   │   └── Address.js           - Ready to use
│   ├── discounts/
│   │   ├── Discount.js          - Abstract base (ready to use)
│   │   ├── PercentageDiscount.js - Needs implementation
│   │   └── FixedDiscount.js     - Needs implementation
│   └── utils/
│       ├── PriceCalculator.js   - Helper (ready to use)
│       └── OrderIdGenerator.js  - Helper (ready to use)
├── demo.js                      - Test your implementation
├── package.json
└── README.md
```

## Your tasks

### Task 1: Implement PhysicalProduct class (~10 minutes)

Open `src/products/PhysicalProduct.js` and complete the class that extends Product. Physical products have weight and dimensions, which affect shipping costs.

Requirements:
- Add private fields for weight (in kg) and shipping cost
- Implement the calculateShippingCost method (base rate of 5.00, plus 2.00 per kg)
- Override the getTotalPrice method to include shipping costs
- Provide getters for weight and shippingCost

### Task 2: Implement DigitalProduct class (~10 minutes)

Open `src/products/DigitalProduct.js` and complete the class for downloadable products. These products don't need shipping but have download URLs and file sizes.

Requirements:
- Add private fields for downloadUrl and fileSize (in MB)
- Digital products have no shipping cost
- Implement a getDownloadInfo method that returns an object with url and size
- Provide appropriate getters

### Task 3: Complete the Cart class (~10 minutes)

Open `src/shopping/Cart.js` and implement the shopping cart functionality. This is where customers collect their items before ordering.

Requirements:
- Add a private field to store cart items as an array
- Implement addItem(product, quantity) to add products to the cart
- Implement removeItem(productId) to remove items
- Implement getTotal() to calculate the total price of all items
- Implement applyDiscount(discount) to apply a discount object
- Provide a getter for items that returns a copy of the array

### Task 4: Implement the Order class (~8 minutes)

Open `src/shopping/Order.js` and create orders from shopping carts.

Requirements:
- Generate a unique order ID using OrderIdGenerator
- Store the customer, items (from cart), and total amount
- Add a timestamp for when the order was created
- Implement a getOrderSummary method that returns order details
- Use private fields for order data

### Task 5: Implement discount classes (~10 minutes)

Complete both `src/discounts/PercentageDiscount.js` and `src/discounts/FixedDiscount.js`. These extend the abstract Discount class.

Requirements for PercentageDiscount:
- Take a percentage value (e.g., 20 for 20% off)
- Implement the calculate method to reduce price by the percentage
- Ensure the percentage is between 0 and 100

Requirements for FixedDiscount:
- Take a fixed amount to deduct
- Implement the calculate method to subtract the fixed amount
- Ensure the result is never negative

### Task 6: Complete the ProductFactory (~7 minutes)

Open `src/products/ProductFactory.js` and finish the factory pattern implementation.

Requirements:
- Implement createProduct(type, productData) static method
- Support types: "physical" and "digital"
- Create and return the appropriate product instance
- Throw an error for unsupported product types

## Getting started

Install dependencies:

```bash
npm install
```

Run the demo to test your implementation:

```bash
npm start
```

The demo file creates various products, adds them to a cart, applies discounts, and creates an order. If everything is implemented correctly, you should see a complete order summary printed to the console.

## Testing your work

As you complete each task, you can uncomment the corresponding sections in `demo.js` to test your implementation. The demo is structured to test each component step by step.

Watch out for common mistakes like forgetting to call `super()` in constructors, not exporting classes properly, or missing import statements. Pay attention to which fields should be private (using the `#` prefix) and which should be accessible via getters.

## Bonus challenges

If you finish early, try these extensions:

1. Add a `Stock` class to track product inventory
2. Implement a `isPremium` flag for customers that gives automatic discounts
3. Add validation to prevent adding out-of-stock items to the cart
4. Create a `ComboDiscount` class that combines multiple discounts
5. Add a method to Cart to sort items by price

## Notes

This exercise uses ES6 modules with `import` and `export`. Make sure you understand the difference between named exports and default exports. The project uses `"type": "module"` in package.json to enable ES6 module syntax in Node.js.

Private fields (marked with `#`) are a relatively new JavaScript feature. They're truly private and cannot be accessed from outside the class, unlike properties prefixed with `_` which are only private by convention.

Good luck and have fun building your e-commerce system!

## License

E-Commerce System Exercise is MIT-licensed. For more details see [LICENSE](LICENSE).

**Copyright © 2025 - Nicolas Dumermuth**

This exercise was created for educational purposes at gibb HF Informatik (TSBE)
