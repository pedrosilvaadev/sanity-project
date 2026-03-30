export const PRODUCTS_QUERY = `*[_type == "product" && available == true && stock > 0] | order(name asc){
  "id": _id,
  name,
  description,
  price,
  stock,
  available,
  "slug": slug.current,
  "images": images[].asset->url
}`;

export const PRODUCT_BY_SLUG_QUERY = `*[_type == "product" && slug.current == $slug][0]{
  "id": _id,
  name,
  description,
  price,
  stock,
  available,
  "slug": slug.current,
  "images": images[].asset->url
}`;
