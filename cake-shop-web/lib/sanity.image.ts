import imageUrlBuilder from "@sanity/image-url";
import { sanityClient } from "@/lib/sanity.client";

const builder = imageUrlBuilder(sanityClient);

export function urlForImage(source: any) {
  return builder.image(source);
}
