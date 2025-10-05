"use client";

import { categories, getAllMenuItems, getAllTables } from "@/lib/data";
import type { MenuItem } from "@/lib/types";
import { MenuDisplay } from "@/components/menu/MenuDisplay";
import { AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import React from "react";
export default function TablePage({
  params,
}: {
  params: Promise<{ tableId: string }>;
}) {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [isTableValid, setIsTableValid] = useState<boolean | undefined>(
    undefined,
  );
  const { tableId } = React.use(params);

  useEffect(() => {
    // Fetch all menu items
    const menuItems = getAllMenuItems();
    setMenu(menuItems);

    // Check table validity
    const tables = getAllTables();
    const validTable = tables.some(
      (t) => t.tableNumber === parseInt(tableId, 10),
    );
    setIsTableValid(validTable);
  }, [tableId]);

  if (typeof isTableValid === "undefined") {
    return <div>Loading...</div>;
  }

  if (!isTableValid) {
    return (
      <div className="container mx-auto max-w-md py-12 px-4 text-center">
        <Card className="border-destructive">
          <CardHeader>
            <div className="flex justify-center mb-4">
              <AlertTriangle className="h-16 w-16 text-destructive" />
            </div>
            <CardTitle className="font-headline text-3xl font-bold text-destructive">
              Invalid Table
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-muted-foreground">
              The table number '{tableId}' is not valid. Please scan a valid QR
              code or ask staff for assistance.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const categorizedMenu = categories.map((category) => ({
    category,
    items: menu.filter((item) => item.category === category),
  }));

  return (
    <div className="container mx-auto max-w-5xl py-8 px-4">
      <MenuDisplay categorizedMenu={categorizedMenu} />
    </div>
  );
}
