"use client";

import { useParams, usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ListOrdered } from "lucide-react";

export function ViewOrdersButton() {
  const params = useParams();
  const pathname = usePathname();
  const tableId = params.tableId as string;

  // Only show the button if we are on a table-specific page, but not on the order history page itself.
  if (!tableId || pathname.includes("/orders")) {
    return null;
  }

  return (
    <Button variant="outline" asChild>
      <Link href={`/table/${tableId}/orders`}>
        <ListOrdered />
        <span>View Orders</span>
      </Link>
    </Button>
  );
}
