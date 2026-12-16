
export type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
};

export type CartItem = Product & {
  quantity: number;
};

export const products: Product[] = [
  { id: 1, name: "Wireless Mouse", price: 799, category: "Electronics" },
  { id: 2, name: "Bluetooth Headphones", price: 2499, category: "Electronics" },
  { id: 3, name: "Cotton T-Shirt", price: 599, category: "Fashion" },
  { id: 4, name: "Running Shoes", price: 3299, category: "Fashion" },
  { id: 5, name: "Steel Water Bottle", price: 450, category: "Home" },
  { id: 6, name: "Desk Lamp", price: 1200, category: "Home" },
  { id: 7, name: "Python Programming Book", price: 850, category: "Books" },
  { id: 8, name: "Notebook Pack", price: 250, category: "Books" }
];
