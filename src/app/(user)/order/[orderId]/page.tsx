"use client";

import { OrderStatusTracker } from "@/components/order/OrderStatusTracker";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

export default function OrderConfirmationPage({
  params,
  searchParams,
}: {
  params: Promise<{ orderId: string }>;
  searchParams: Promise<{ tableId: string }>;
}) {
  const { tableId } = React.use(searchParams) || "1";
  const { orderId } = React.use(params);
  return (
    <div className="container mx-auto max-w-2xl py-12 px-4 text-center">
      <div className="flex flex-col items-center gap-4">
        <CheckCircle2 className="h-16 w-16 text-primary" />
        <h1 className="font-headline text-2xl font-bold text-primary">
          Order Confirmed!
        </h1>
        <p className=" text-muted-foreground">
          Thank you for your order. Your food is being prepared.
        </p>
        <p className="text-sm text-muted-foreground">
          Order ID: <span className="font-mono font-semibold">{orderId}</span>
        </p>
      </div>

      <div className="mt-12">
        <h2 className="text-xl font-semibold mb-4">Live Order Status</h2>
        <OrderStatusTracker orderId={orderId} />
      </div>

      <div className="mt-12 space-x-4">
        <Button asChild>
          <Link href={`/table/${tableId}`}>Order More Food</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href={`/table/${tableId}/orders`}>View All Orders</Link>
        </Button>
      </div>
    </div>
  );
}
