import Link from "next/link";
import { CartDialog } from "@/components/cart/cart-dialog";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-primary">
          Cake Shop
        </Link>
        <CartDialog />
      </div>
    </header>
  );
}
