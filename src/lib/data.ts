import type { MenuItem, Order, Table, User, Category } from "./types";

export const users: User[] = [
  { id: "1", email: "admin@example.com", password: "password", role: "admin" },
];

export const tables: Table[] = [
  { id: "1", tableNumber: 1 },
  { id: "2", tableNumber: 2 },
  { id: "3", tableNumber: 3 },
  { id: "4", tableNumber: 4 },
  { id: "5", tableNumber: 5 },
];

const menuItemsData: Omit<MenuItem, "id">[] = [
  {
    name: "Margherita Pizza",
    description: "Classic delight with 100% real mozzarella cheese",
    price: 12.5,
    category: "Main Course",
    imageUrl: "https://picsum.photos/seed/pizza1/600/400",
    imageHint: "pizza slice",
    isAvailable: true,
  },
  {
    name: "Spaghetti Carbonara",
    description: "Creamy pasta with pancetta and Parmesan cheese",
    price: 15.0,
    category: "Main Course",
    imageUrl: "https://picsum.photos/seed/pasta1/600/400",
    imageHint: "pasta bowl",
    isAvailable: true,
  },
  {
    name: "Caesar Salad",
    description: "Crisp romaine lettuce with Caesar dressing and croutons",
    price: 8.0,
    category: "Starters",
    imageUrl: "https://picsum.photos/seed/salad1/600/400",
    imageHint: "salad bowl",
    isAvailable: true,
  },
  {
    name: "Tiramisu",
    description: "Coffee-flavoured Italian dessert",
    price: 7.5,
    category: "Desserts",
    imageUrl: "https://picsum.photos/seed/tiramisu1/600/400",
    imageHint: "dessert slice",
    isAvailable: true,
  },
  {
    name: "Coca-Cola",
    description: "Classic Coca-Cola",
    price: 2.5,
    category: "Drinks",
    imageUrl: "https://picsum.photos/seed/cola1/600/400",
    imageHint: "soda can",
    isAvailable: true,
  },
  {
    name: "Garlic Bread",
    description: "Warm, buttery garlic bread",
    price: 5.0,
    category: "Starters",
    imageUrl: "https://picsum.photos/seed/garlicbread/600/400",
    imageHint: "garlic bread",
    isAvailable: true,
  },
];

export const menuItems: MenuItem[] = menuItemsData.map((item, index) => ({
  ...item,
  id: `menu-${index + 1}`,
}));

export const orders: Order[] = [
  {
    id: "order-1",
    tableId: 1,
    items: [
      { item: menuItems[0], quantity: 1 },
      { item: menuItems[4], quantity: 2 },
    ],
    total: 17.5,
    status: "Served",
    createdAt: new Date(new Date().getTime() - 2 * 60 * 60 * 1000), // 2 hours ago
  },
  {
    id: "order-2",
    tableId: 3,
    items: [{ item: menuItems[1], quantity: 2 }],
    total: 30.0,
    status: "Preparing",
    createdAt: new Date(new Date().getTime() - 15 * 60 * 1000), // 15 mins ago
  },
  {
    id: "order-3",
    tableId: 2,
    items: [
      { item: menuItems[2], quantity: 1 },
      { item: menuItems[3], quantity: 1 },
    ],
    total: 15.5,
    status: "Pending",
    createdAt: new Date(),
  },
];

export const categories: Category[] = [
  "Starters",
  "Main Course",
  "Desserts",
  "Drinks",
];

// Mock database object
const db = {
  users,
  tables,
  menuItems,
  orders,
  categories,
};

// In-memory data management functions
export const getAdminUser = () => db.users.find((u) => u.role === "admin");
export const getAllTables = () => db.tables;
export const getTableById = (id: string) => db.tables.find((t) => t.id === id);
export const deleteTable = (id: string) => {
  db.tables = db.tables.filter((t) => t.id !== id);
};
export const addTable = (tableNumber: number) => {
  const newTable = { id: `table-${db.tables.length + 1}`, tableNumber };
  db.tables.push(newTable);
  return newTable;
};

export const getAllMenuItems = () => db.menuItems;
export const getMenuItemById = (id: string) =>
  db.menuItems.find((mi) => mi.id === id);
export const addMenuItem = (item: Omit<MenuItem, "id">) => {
  const newItem = { ...item, id: `menu-${db.menuItems.length + 1}` };
  db.menuItems.push(newItem);
  return newItem;
};
export const updateMenuItem = (
  id: string,
  updates: Partial<Omit<MenuItem, "id">>,
) => {
  db.menuItems = db.menuItems.map((item) =>
    item.id === id ? { ...item, ...updates } : item,
  );
};
export const deleteMenuItem = (id: string) => {
  db.menuItems = db.menuItems.filter((mi) => mi.id !== id);
};

export const getAllOrders = () => db.orders;
export const getOrderById = (id: string) => db.orders.find((o) => o.id === id);
export const getOrdersByTableId = (tableId: number) =>
  db.orders.filter((o) => o.tableId === tableId);
export const addOrder = (order: Omit<Order, "id">) => {
  const newOrder = { ...order, id: `order-${db.orders.length + 1}` };
  db.orders.push(newOrder as Order);
  return newOrder;
};
export const updateOrderStatus = (id: string, status: Order["status"]) => {
  db.orders = db.orders.map((order) =>
    order.id === id ? { ...order, status } : order,
  );
};
