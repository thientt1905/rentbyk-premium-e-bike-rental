
export interface Bike {
  id: string;
  name: string;
  brand: string;
  type: string;
  price: number;
  unit: string;
  image: string;
  rating: number;
  reviews: number;
  specs: {
    range: string;
    speed: string;
    weight: string;
  };
  colors: string[];
}

export interface CartItem extends Bike {
  quantity: number;
  rentalPeriod: 'hourly' | 'daily';
}

export interface Order {
  id: string;
  bikeName: string;
  status: 'Renting' | 'Pending' | 'Completed' | 'Cancelled';
  date: string;
  amount: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  author: string;
  date: string;
  image: string;
  authorImage: string;
  excerpt: string;
}
