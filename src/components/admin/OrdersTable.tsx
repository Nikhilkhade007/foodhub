"use client";

import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Order, OrderStatus } from "@/lib/types";
import { toast } from "sonner";
import { format } from "date-fns";
import { OrderStatusBadge } from "@/components/order/OrderStatusBadge";
import { getAllOrders, updateOrderStatus } from "@/lib/data";
import { Spinner } from "../ui/spinner";

export function OrdersTable() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setOrders(
      getAllOrders().sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    );
    setIsLoading(false);
  }, []);

  const refreshOrders = () => {
    setOrders(
      getAllOrders().sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    );
  };

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    updateOrderStatus(orderId, newStatus);
    refreshOrders();
    toast("Status Updated", {
      description: `Order ${orderId} is now ${newStatus}.`,
    });
  };

  const allStatuses: OrderStatus[] = [
    "Pending",
    "Preparing",
    "Done",
    "Served",
    "Cancelled",
  ];

  if (isLoading) {
    return (
      <div>
        <Spinner /> Loading orders...
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order ID</TableHead>
            <TableHead>Table</TableHead>
            <TableHead>Time</TableHead>
            <TableHead>Items</TableHead>
            <TableHead className="text-right">Total</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders?.map((order) => (
            <TableRow key={order.id}>
              <TableCell className="font-mono">{order.id}</TableCell>
              <TableCell className="font-medium">
                Table {order.tableId}
              </TableCell>
              <TableCell>{format(new Date(order.createdAt), "p")}</TableCell>
              <TableCell>
                {order.items
                  .map(
                    (cartItem) => `${cartItem.quantity}x ${cartItem.item.name}`,
                  )
                  .join(", ")}
              </TableCell>
              <TableCell className="text-right">
                ₹{order.total.toFixed(2)}
              </TableCell>
              <TableCell>
                <Select
                  value={order.status}
                  onValueChange={(value: OrderStatus) =>
                    handleStatusChange(order.id, value)
                  }
                >
                  <SelectTrigger className="w-[130px]">
                    <SelectValue>
                      <OrderStatusBadge status={order.status} />
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {allStatuses.map((status) => (
                      <SelectItem key={status} value={status}>
                        <OrderStatusBadge status={status} />
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
