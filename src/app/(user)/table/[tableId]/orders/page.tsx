"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Order } from "@/lib/types";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { OrderStatusBadge } from "@/components/order/OrderStatusBadge";
import { getOrdersByTableId } from "@/lib/data";
import React, { useState, useEffect, use } from "react";

export default function AllOrdersPage({
  params,
}: {
  params: Promise<{ tableId: string }>;
}) {
  const { tableId: id } = React.use(params);
  const tableId = Number(id);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchedOrders = getOrdersByTableId(tableId);
    setOrders(
      fetchedOrders.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    );
    setIsLoading(false);
  }, [tableId]);

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-3xl py-8 px-4 text-center">
        Loading your orders...
      </div>
    );
  }

  const activeOrders =
    orders?.filter((o) => o.status !== "Served" && o.status !== "Cancelled") ||
    [];
  const pastOrders =
    orders?.filter((o) => o.status === "Served" || o.status === "Cancelled") ||
    [];

  return (
    <div className="container mx-auto max-w-3xl py-8 px-4">
      <div className="flex items-center mb-6">
        <Button variant="ghost" size="icon" asChild>
          <Link href={`/table/${tableId}`}>
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="font-headline text-2xl font-bold text-primary ml-2">
          Your Orders for Table {tableId}
        </h1>
      </div>

      <section>
        <h2 className="font-headline text-xl font-semibold mb-4">
          Active Orders
        </h2>
        {activeOrders.length > 0 ? (
          <div className="space-y-4">
            {activeOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">
            You have no active orders.
          </p>
        )}
      </section>

      <Separator className="my-8" />

      <section>
        <h2 className="font-headline text-xl font-semibold mb-4">
          Past Orders
        </h2>
        {pastOrders.length > 0 ? (
          <Accordion type="single" collapsible className="w-full">
            {pastOrders
              .filter((o) => o.status != "Done")
              .map((order) => (
                <AccordionItem key={order.id} value={order.id}>
                  <AccordionTrigger>
                    <div className="flex justify-between w-full pr-4 items-center">
                      <div className="flex flex-col text-left">
                        <span className="font-semibold">
                          Order #{order.id.split("-")[1]}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {format(new Date(order.createdAt), "PPp")}
                        </span>
                      </div>
                      <OrderStatusBadge status={order.status} />
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <OrderCard
                      key={order.id}
                      order={order}
                      isCollapsed={true}
                    />
                  </AccordionContent>
                </AccordionItem>
              ))}
          </Accordion>
        ) : (
          <p className="text-muted-foreground">You have no past orders.</p>
        )}
      </section>
    </div>
  );
}

function OrderCard({
  order,
  isCollapsed = false,
}: {
  order: Order;
  isCollapsed?: boolean;
}) {
  const cardContent = (
    <>
      {!isCollapsed && (
        <CardHeader>
          <CardTitle>Order {order.id}</CardTitle>
          <CardDescription>
            Ordered on {format(new Date(order.createdAt), "PP p")}
          </CardDescription>
        </CardHeader>
      )}
      <CardContent className={`space-y-4 ${isCollapsed ? "pt-6" : ""}`}>
        <div className="space-y-2">
          {order.items.map((cartItem) => (
            <div key={cartItem.item.id} className="flex justify-between">
              <span>
                {cartItem.quantity}x {cartItem.item.name}
              </span>
              <span>
                ₹{(cartItem.item.price * cartItem.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
        <Separator />
        <div className="flex justify-between font-bold">
          <span>Total</span>
          <span>₹{order.total.toFixed(2)}</span>
        </div>
      </CardContent>
      {!isCollapsed && (
        <CardFooter className="flex justify-between">
          <div>
            <span className="text-sm font-medium">Status:</span>
            <OrderStatusBadge status={order.status} />
          </div>
        </CardFooter>
      )}
    </>
  );

  if (isCollapsed) {
    return cardContent;
  }

  return <Card>{cardContent}</Card>;
}
