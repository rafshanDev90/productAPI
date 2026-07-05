export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount?: number;
  description: string;
  size: string;
  image: string;
  category: string;
  stock: number;
  howToUse: string;
  benefits: string;
  ingredients: string;
  returnPolicy: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  isSubscription: boolean;
  subscriptionInterval?: number; // e.g. 30 days
}
