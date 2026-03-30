export type Product = {
  id: number;
  title: string;
  price: number;
  image?: string;
  category:string,
  thumbnail:string,
  stock:number
};

export type CartItem = Product & {
  quantity: number;
};