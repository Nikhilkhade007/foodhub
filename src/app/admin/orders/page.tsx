import { OrdersTable } from "@/components/admin/OrdersTable";

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-headline text-3xl font-bold">Order Management</h1>
      <OrdersTable />
    </div>
  );
}
