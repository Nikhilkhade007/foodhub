"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/use-cart";
import { ShoppingCart, Plus, Minus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { addOrder } from "@/lib/data";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";

export function CartDialog() {
  const { cart, updateQuantity, removeFromCart, total, itemCount, clearCart } =
    useCart();
  const router = useRouter();
  const params = useParams();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handlePlaceOrder = () => {
    const tableId = parseInt(params.tableId as string, 10);
    if (isNaN(tableId)) {
      toast("Invalid Table", {
        description: "Cannot place order without a valid table.",
      });
      return;
    }

    const newOrderData = {
      tableId: tableId,
      items: cart,
      total: total,
      status: "Pending" as const,
      createdAt: new Date(),
    };

    const newOrder = addOrder(newOrderData);

    toast("Order Placed!", {
      description: "Your order has been sent to the kitchen.",
    });

    clearCart();
    setIsDialogOpen(false);
    router.push(`/order/${newOrder.id}?tableId=${tableId}`);
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          <ShoppingCart />
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              {itemCount}
            </span>
          )}
          <span className="sr-only">Open Cart</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="flex w-full flex-col sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-headline text-lg text-left text-primary">
            Your Cart {itemCount > 0 ? `(${itemCount} items)` : "(empty)"}
          </DialogTitle>
        </DialogHeader>
        <Separator />
        {cart.length > 0 ? (
          <>
            <ScrollArea className="flex-grow">
              <div className="flex flex-col gap-4 px-2 py-1">
                {cart.map(({ item, quantity }) => (
                  <div key={item.id} className="flex items-start gap-4">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      width={80}
                      height={80}
                      className="rounded-md object-cover"
                      data-ai-hint={item.imageHint}
                    />
                    <div className="flex-grow">
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        ₹{item.price.toFixed(2)}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => updateQuantity(item.id, quantity - 1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span>{quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => updateQuantity(item.id, quantity + 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">
                        ₹{(item.price * quantity).toFixed(2)}
                      </p>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <DialogFooter className="mt-auto">
              <div className="w-full space-y-4 p-4">
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handlePlaceOrder}
                  disabled={!params.tableId}
                >
                  Place Order
                </Button>
              </div>
            </DialogFooter>
          </>
        ) : (
          <div className="flex flex-grow flex-col items-center justify-center gap-4 text-center">
            <ShoppingCart className="h-16 w-16 text-muted-foreground" />
            <h3 className="font-headline text-xl font-semibold">
              Your cart is empty
            </h3>
            <p className="text-muted-foreground">
              Add some delicious items from the menu to get started.
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
