/**
 * Interface representing a single Product in our virtual catalog.
 * Structuring our data with types makes our code robust and self-documenting,
 * which is a fundamental clean code practice in TypeScript.
 */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

/**
 * Interface representing an item inside the shopping cart.
 * Instead of storing only item IDs, we store the full Product object and the quantity
 * to keep rendering logic clean and local to the component.
 */
export interface CartItem {
  product: Product;
  quantity: number;
}
