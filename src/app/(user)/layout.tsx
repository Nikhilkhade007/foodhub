import { CartProvider } from "@/hooks/use-cart";
import { Logo } from "@/components/common/logo";
import { CartDialog } from "@/components/cart/CartDialog";
import { ViewOrdersButton } from "@/components/order/ViewOrdersButton";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <div className="flex min-h-screen w-full flex-col">
        <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur md:px-6">
          <Logo />
          <div className="ml-auto flex items-center gap-4">
            <ViewOrdersButton />
            <CartDialog />
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t bg-background/80 py-6 text-center text-sm text-muted-foreground">
          <div className="container">
            <p>
              &copy; {new Date().getFullYear()} FoodHub. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}
