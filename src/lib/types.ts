export type Category = "Starters" | "Main Course" | "Desserts" | "Drinks";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string;
  imageHint: string;
  isAvailable: boolean;
}

export type CartItem = {
  item: MenuItem;
  quantity: number;
};

export type OrderStatus =
  | "Pending"
  | "Preparing"
  | "Done"
  | "Served"
  | "Cancelled";

export interface Order {
  id: string;
  tableId: number;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: Date;
}

export interface Table {
  id: string;
  tableNumber: number;
}

export interface User {
  id: string;
  email: string;
  password?: string;
  role: "admin" | "user";
}
