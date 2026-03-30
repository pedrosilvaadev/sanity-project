import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrencyBRL } from "@/lib/format";
import type { Product } from "@/types";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const image = product.images[0] ?? "/placeholder-cake.svg";

  return (
    <Card className="h-full overflow-hidden">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative h-56 w-full bg-muted">
          <Image src={image} alt={product.name} fill className="object-cover" />
        </div>
      </Link>
      <CardHeader>
        <CardTitle className="line-clamp-1 text-lg">{product.name}</CardTitle>
        <p className="text-xl font-bold text-primary">{formatCurrencyBRL(product.price)}</p>
      </CardHeader>
      <CardContent>
        <p className="line-clamp-3 text-sm text-muted-foreground">{product.description}</p>
      </CardContent>
      <CardFooter>
        <AddToCartButton product={product} className="w-full" />
      </CardFooter>
    </Card>
  );
}
