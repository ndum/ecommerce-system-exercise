/**
 * Demo file to test your E-Commerce System implementation
 * Tasks are presented in order from 1 to 6
 */

// Import classes
import PhysicalProduct from './src/products/PhysicalProduct.js';
import DigitalProduct from './src/products/DigitalProduct.js';
import ProductFactory from './src/products/ProductFactory.js';
import Cart from './src/shopping/Cart.js';
import Order from './src/shopping/Order.js';
import Customer from './src/users/Customer.js';
import Address from './src/users/Address.js';
import PercentageDiscount from './src/discounts/PercentageDiscount.js';
import FixedDiscount from './src/discounts/FixedDiscount.js';
import PriceCalculator from './src/utils/PriceCalculator.js';

// ANSI color codes
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m'
};

const success = (text) => `${colors.green}✓${colors.reset} ${text}`;
const error = (text) => `${colors.red}✗${colors.reset} ${text}`;
const info = (text) => `${colors.cyan}ℹ${colors.reset} ${text}`;
const title = (text) => `${colors.bright}${colors.blue}${text}${colors.reset}`;
const subtitle = (text) => `${colors.cyan}${text}${colors.reset}`;
const dim = (text) => `${colors.dim}${text}${colors.reset}`;
const separator = () => console.log(dim('─'.repeat(60)));

console.log('\n' + title('═══════════════════════════════════════════════════════════'));
console.log(title('      E-Commerce System - ES6+ Module Exercise Demo        '));
console.log(title('═══════════════════════════════════════════════════════════') + '\n');

// ==========================================
// TASK 1 & 2: Test Product Classes
// ==========================================
console.log(subtitle('📦 Task 1 & 2: Creating Products'));
separator();

try {
  // Create a physical product (laptop)
  const laptop = new PhysicalProduct(
    'P001',
    'Gaming Laptop',
    1299.99,
    'High-performance gaming laptop with RTX 4070',
    2.5 // weight in kg
  );
  
  console.log(success('Physical Product Created:'));
  console.log(`  ${dim('Name:')} ${laptop.name}`);
  console.log(`  ${dim('Base Price:')} CHF ${laptop.price}`);
  console.log(`  ${dim('Weight:')} ${laptop.weight}kg`);
  console.log(`  ${dim('Shipping Cost:')} CHF ${laptop.shippingCost.toFixed(2)}`);
  console.log(`  ${dim('Total Price:')} ${colors.bright}CHF ${laptop.getTotalPrice().toFixed(2)}${colors.reset}`);
  console.log();

  // Create a digital product (ebook)
  const ebook = new DigitalProduct(
    'D001',
    'JavaScript Masterclass',
    49.99,
    'Complete guide to modern JavaScript',
    'https://downloads.example.com/js-masterclass.pdf',
    15.5 // size in MB
  );
  
  console.log(success('Digital Product Created:'));
  console.log(`  ${dim('Name:')} ${ebook.name}`);
  console.log(`  ${dim('Price:')} ${colors.bright}CHF ${ebook.price}${colors.reset}`);
  console.log(`  ${dim('File Size:')} ${ebook.fileSize}MB`);
  console.log(`  ${dim('Download URL:')} ${ebook.downloadUrl}`);
  console.log();

} catch (err) {
  console.log(error('Error creating products:') + ` ${err.message}`);
  console.log(info('Make sure Task 1 & 2 are completed'));
  console.log();
}

// ==========================================
// TASK 3: Test Shopping Cart
// ==========================================
console.log(subtitle('🛒 Task 3: Testing Shopping Cart'));
separator();

try {
  const cart = new Cart();
  
  // Add products to cart
  const laptop = new PhysicalProduct('P001', 'Gaming Laptop', 1299.99, 'Great laptop', 2.5);
  const ebook = new DigitalProduct('D001', 'JS Masterclass', 49.99, 'Learn JS', 'http://example.com', 15.5);
  const mouse = new PhysicalProduct('P002', 'Wireless Mouse', 29.99, 'Ergonomic mouse', 0.15);

  cart.addItem(laptop, 1);
  cart.addItem(ebook, 2);
  cart.addItem(mouse, 3);

  console.log(success(`Cart created with ${cart.itemCount} items`));
  console.log(`  ${dim('Items:')}`);
  cart.items.forEach(item => {
    console.log(`    • ${item.product.name} ${dim('x')}${item.quantity} ${dim('=')} CHF ${item.getTotalPrice().toFixed(2)}`);
  });
  console.log(`  ${dim('Subtotal:')} ${colors.bright}CHF ${cart.getTotal().toFixed(2)}${colors.reset}`);
  console.log();

} catch (err) {
  console.log(error('Error with cart:') + ` ${err.message}`);
  console.log(info('Make sure Task 3 is completed'));
  console.log();
}

// ==========================================
// TASK 4: Complete Order Flow
// ==========================================
console.log(subtitle('📋 Task 4: Creating Orders'));
separator();

try {
  // Create customer
  const address = new Address('Bahnhofstrasse 123', 'Zürich', '8001', 'Switzerland');
  const customer = new Customer('C001', 'Max Mustermann', 'max@example.com', address);

  // Create cart with products
  const cart = new Cart();
  const laptop = new PhysicalProduct('P001', 'Gaming Laptop', 1299.99, 'High-end gaming', 2.5);
  const ebook = new DigitalProduct('D001', 'JS Masterclass', 49.99, 'Learn JavaScript', 'http://example.com/js.pdf', 15.5);
  
  cart.addItem(laptop, 1);
  cart.addItem(ebook, 1);

  console.log(success(`Cart prepared with ${cart.itemCount} items`));
  console.log(`  ${dim('Subtotal:')} ${colors.bright}CHF ${cart.getTotal().toFixed(2)}${colors.reset}`);
  console.log();

  // Create order
  const order = new Order(customer, cart);
  
  console.log(success('Order created successfully!'));
  const summary = order.getOrderSummary();
  console.log(`  ${dim('Order ID:')} ${colors.bright}${summary.orderId}${colors.reset}`);
  console.log(`  ${dim('Customer:')} ${summary.customer.name}`);
  console.log(`  ${dim('Email:')} ${summary.customer.email}`);
  console.log(`  ${dim('Items:')} ${summary.items.length}`);
  summary.items.forEach(item => {
    console.log(`    • ${item.product.name} ${dim('x')}${item.quantity}`);
  });
  console.log(`  ${dim('Total Amount:')} ${colors.bright}${colors.green}CHF ${summary.totalAmount.toFixed(2)}${colors.reset}`);
  console.log(`  ${dim('Order Date:')} ${summary.createdAt.toLocaleString('de-CH')}`);
  console.log();

} catch (err) {
  console.log(error('Error creating order:') + ` ${err.message}`);
  console.log(info('Make sure Task 4 is completed'));
  console.log();
}

// ==========================================
// TASK 5: Test Discounts
// ==========================================
console.log(subtitle('💰 Task 5: Testing Discounts'));
separator();

try {
  const cart = new Cart();
  const laptop = new PhysicalProduct('P001', 'Gaming Laptop', 1299.99, 'Great laptop', 2.5);
  cart.addItem(laptop, 1);

  const subtotal = cart.getTotal();
  console.log(`  ${dim('Cart total before discount:')} CHF ${subtotal.toFixed(2)}`);

  // Apply percentage discount
  const percentageDiscount = new PercentageDiscount('Summer Sale', 15);
  cart.applyDiscount(percentageDiscount);
  const totalWithPercent = cart.getTotal();
  console.log(`  ${dim('After 15% discount:')} ${colors.green}CHF ${totalWithPercent.toFixed(2)}${colors.reset} ${dim('(saved CHF ' + (subtotal - totalWithPercent).toFixed(2) + ')')}`);

  // Apply fixed discount
  const fixedDiscount = new FixedDiscount('Welcome Bonus', 50);
  cart.applyDiscount(fixedDiscount);
  const totalWithFixed = cart.getTotal();
  console.log(`  ${dim('After CHF 50 discount:')} ${colors.green}CHF ${totalWithFixed.toFixed(2)}${colors.reset} ${dim('(saved CHF ' + (subtotal - totalWithFixed).toFixed(2) + ')')}`);
  console.log();

} catch (err) {
  console.log(error('Error with discounts:') + ` ${err.message}`);
  console.log(info('Make sure Task 5 is completed'));
  console.log();
}

// ==========================================
// TASK 6: Test Product Factory
// ==========================================
console.log(subtitle('🏭 Task 6: Testing Product Factory'));
separator();

try {
  const mouse = ProductFactory.createProduct('physical', {
    id: 'P002',
    name: 'Wireless Mouse',
    price: 29.99,
    description: 'Ergonomic wireless mouse',
    weight: 0.15
  });

  const software = ProductFactory.createProduct('digital', {
    id: 'D002',
    name: 'Photo Editor Pro',
    price: 79.99,
    description: 'Professional photo editing software',
    downloadUrl: 'https://downloads.example.com/photo-editor.exe',
    fileSize: 250
  });

  console.log(success('Factory created products successfully'));
  console.log(`  ${dim('Physical:')} ${mouse.name} - ${colors.bright}CHF ${mouse.getTotalPrice().toFixed(2)}${colors.reset}`);
  console.log(`  ${dim('Digital:')} ${software.name} - ${colors.bright}CHF ${software.price}${colors.reset}`);
  console.log();

} catch (err) {
  console.log(error('Error with factory:') + ` ${err.message}`);
  console.log(info('Make sure Task 6 is completed'));
  console.log();
}

// ==========================================
// Bonus: Price Formatting
// ==========================================
console.log(subtitle('🎁 Bonus: Price Formatting'));
separator();
const samplePrice = 1234.56;
console.log(`  ${dim('Raw price:')} ${samplePrice}`);
console.log(`  ${dim('Formatted:')} ${PriceCalculator.formatPrice(samplePrice)}`);
console.log(`  ${dim('With 8.1% tax:')} ${PriceCalculator.formatPrice(PriceCalculator.priceWithTax(samplePrice, 8.1))}`);
console.log();

separator();
console.log(title('═══════════════════════════════════════════════════════════'));
console.log(title('                      Demo Complete                         '));
console.log(title('═══════════════════════════════════════════════════════════'));
console.log();
console.log(success('If you see all green checkmarks (✓), congratulations!'));
console.log('  Your implementation is working correctly. 🎉\n');
console.log(error('If you see red crosses (✗), check the error messages'));
console.log('  and complete the corresponding tasks.\n');
console.log(dim('Tip: Complete tasks in order (1 → 2 → 3 → 4 → 5 → 6) for best results.\n'));
