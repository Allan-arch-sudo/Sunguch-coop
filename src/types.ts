export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'Bucket' | 'Box Meal' | 'Side' | 'Drink';
  image: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface User {
  tokens: number;
}
