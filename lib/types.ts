export type Product = {
  id: string; name: string; description: string; price: number;
  image_url: string; category: string; stock: number; featured?: boolean;
};
export type CartItem = Product & { quantity: number };
