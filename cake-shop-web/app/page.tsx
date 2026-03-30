import { ProductCard } from "@/components/product-card";
import { getProducts } from "@/services/product.service";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold">Bolos artesanais</h1>
        <p className="mt-2 text-muted-foreground">Escolha seu sabor favorito e finalize o pedido em poucos cliques.</p>
      </div>

      {products.length === 0 ? (
        <p className="rounded-lg border border-border bg-card p-6 text-muted-foreground">Nenhum produto disponivel no momento.</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
