export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  stock: number;
  available: boolean;
  slug: string;
};

export type CartItem = {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  price: number;
  stock: number;
  quantity: number;
};

export type CheckoutCustomer = {
  name: string;
  phone: string;
  email?: string;
};

export type OrderItemPayload = {
  productId: string;
  quantity: number;
  price: number;
};

export type CreateOrderPayload = {
  customer: CheckoutCustomer;
  items: OrderItemPayload[];
  total: number;
};
