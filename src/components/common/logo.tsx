import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  inAdmin = false,
}: {
  className?: string;
  inAdmin?: boolean;
}) {
  return (
    <Link
      href={inAdmin ? "/admin" : "/"}
      className={cn(
        "font-headline text-2xl font-bold tracking-tight text-primary",
        className,
      )}
    >
      🍕 FoodHub
    </Link>
  );
}
