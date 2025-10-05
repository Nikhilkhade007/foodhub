"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/use-cart";
import type { MenuItem, Category } from "@/lib/types";
import { Plus } from "lucide-react";

type CategorizedMenu = {
  category: Category;
  items: MenuItem[];
}[];

export function MenuDisplay({
  categorizedMenu,
}: {
  categorizedMenu: CategorizedMenu;
}) {
  const { addToCart } = useCart();

  return (
    <div className="space-y-12">
      {categorizedMenu.map(({ category, items }) => (
        <section key={category}>
          <h2 className="font-headline text-3xl font-semibold mb-6 border-b-2 border-primary pb-2">
            {category}
          </h2>
          {items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((item) => (
                <Card
                  key={item.id}
                  className="relative overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-80 group"
                >
                  <div className="absolute inset-0">
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      width={600}
                      height={400}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={item.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    {!item.isAvailable && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <Badge variant="destructive" className="text-lg">
                          Not Available
                        </Badge>
                      </div>
                    )}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-2 z-10">
                    <div className="flex items-center bg-white/10 backdrop-blur-md rounded-lg p-2 border border-white/20">
                      <div className="flex-1 justify-between items-start mb-3">
                        <h3 className="font-semibold text-lg text-white">
                          {item.name}
                        </h3>
                        <span className="text-lg font-bold text-amber-400">
                          ₹{Math.round(item.price * 75)}
                        </span>
                      </div>
                      <Button
                        onClick={() => addToCart(item)}
                        disabled={!item.isAvailable}
                        aria-label={`Add ${item.name} to cart`}
                        className="w-[100px] bg-amber-600/90 hover:bg-amber-700 backdrop-blur-sm border-0 text-white"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">
              No items in this category at the moment.
            </p>
          )}
        </section>
      ))}
    </div>
  );
}
