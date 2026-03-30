import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION;
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!token) {
  console.error("Missing SANITY_API_WRITE_TOKEN. Set it in .env.local or shell env.");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token,
  useCdn: false
});

const products = [
  {
    _id: "product-bolo-brigadeiro",
    _type: "product",
    name: "Bolo de Brigadeiro",
    slug: { _type: "slug", current: "bolo-de-brigadeiro" },
    description: "Massa de chocolate macia com recheio cremoso de brigadeiro e granulado belga.",
    price: 89.9,
    images: [],
    stock: 12,
    available: true
  },
  {
    _id: "product-bolo-red-velvet",
    _type: "product",
    name: "Bolo Red Velvet",
    slug: { _type: "slug", current: "bolo-red-velvet" },
    description: "Camadas aveludadas com cobertura suave de cream cheese.",
    price: 109.9,
    images: [],
    stock: 8,
    available: true
  },
  {
    _id: "product-bolo-cenoura-brigadeiro",
    _type: "product",
    name: "Bolo de Cenoura com Brigadeiro",
    slug: { _type: "slug", current: "bolo-cenoura-com-brigadeiro" },
    description: "Tradicional bolo de cenoura com cobertura intensa de chocolate.",
    price: 79.9,
    images: [],
    stock: 15,
    available: true
  },
  {
    _id: "product-bolo-ninho-morango",
    _type: "product",
    name: "Bolo Ninho com Morango",
    slug: { _type: "slug", current: "bolo-ninho-com-morango" },
    description: "Recheio de leite em po com morangos frescos e massa branca fofinha.",
    price: 119.9,
    images: [],
    stock: 6,
    available: true
  },
  {
    _id: "product-bolo-limao",
    _type: "product",
    name: "Bolo Mousse de Limao",
    slug: { _type: "slug", current: "bolo-mousse-de-limao" },
    description: "Leve, citrico e cremoso, ideal para dias quentes.",
    price: 84.9,
    images: [],
    stock: 10,
    available: true
  },
  {
    _id: "product-bolo-churros",
    _type: "product",
    name: "Bolo de Churros",
    slug: { _type: "slug", current: "bolo-de-churros" },
    description: "Massa de canela com recheio de doce de leite e toque de acucar.",
    price: 94.9,
    images: [],
    stock: 0,
    available: true
  },
  {
    _id: "product-bolo-coco",
    _type: "product",
    name: "Bolo Gelado de Coco",
    slug: { _type: "slug", current: "bolo-gelado-de-coco" },
    description: "Textura umida e sabor de coco em cada fatia.",
    price: 74.9,
    images: [],
    stock: 11,
    available: true
  },
  {
    _id: "product-bolo-pistache",
    _type: "product",
    name: "Bolo de Pistache",
    slug: { _type: "slug", current: "bolo-de-pistache" },
    description: "Camadas sofisticadas com creme de pistache e acabamento premium.",
    price: 139.9,
    images: [],
    stock: 4,
    available: true
  }
];

async function run() {
  console.log(`Seeding ${products.length} products on ${projectId}/${dataset}...`);

  for (const product of products) {
    await client.createOrReplace(product);
    console.log(`Upserted: ${product.name}`);
  }

  console.log("Seed finished.");
}

run().catch((error) => {
  console.error("Seed failed:", error.message || error);
  process.exit(1);
});
