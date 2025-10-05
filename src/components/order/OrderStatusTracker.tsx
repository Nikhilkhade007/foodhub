"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import type { Order, OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { getOrderById } from "@/lib/data";

const statuses: OrderStatus[] = ["Pending", "Preparing", "Done", "Served"];

export function OrderStatusTracker({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => {
    const fetchOrder = () => {
      const foundOrder = getOrderById(orderId);
      setOrder(foundOrder);
    };

    fetchOrder();

    // Poll for status changes
    const interval = setInterval(fetchOrder, 5000);

    return () => clearInterval(interval);
  }, [orderId]);

  if (order === undefined) {
    return <div>Loading status...</div>;
  }

  if (!order) {
    return <div>Order not found.</div>;
  }

  const currentStatus = order.status;
  const currentStatusIndex = statuses.indexOf(currentStatus);

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex justify-between items-center">
          {statuses.map((status, index) => {
            if (status === "Cancelled") return null;
            const isActive = index <= currentStatusIndex;
            const isCompleted = index < currentStatusIndex;

            return (
              <div
                key={status}
                className="flex-1 flex items-center gap-4 last:flex-none"
              >
                <div
                  className={cn(
                    "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300",
                    isActive
                      ? "bg-primary border-primary text-primary-foreground"
                      : "bg-muted border-border",
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-6 h-6" />
                  ) : (
                    <span className="font-bold">{index + 1}</span>
                  )}
                </div>
                <div className="flex-1 text-left">
                  <p
                    className={cn(
                      "font-semibold text-lg",
                      isActive ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {status}
                  </p>
                </div>
                {index < statuses.length - 2 && ( // -2 because we don't want a line after 'Done'
                  <div className="flex-1 h-1 bg-border relative mx-4">
                    <div
                      className={cn(
                        "absolute h-1 bg-primary transition-all duration-1000 ease-linear",
                        isCompleted ? "w-full" : "w-0",
                      )}
                      style={{ transitionDuration: "5s" }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
