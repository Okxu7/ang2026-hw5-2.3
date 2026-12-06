export type Category = 'Bags' | 'Shoes' | 'Electronics' | 'Beauty' | 'Groceries';

export interface Product {
  id: string;              // унікальний ідентифікатор
  name: string;            // назва товару
  imageFile: string;       // ім'я файлу зображення
  category: Category;      // категорія
  price: number;           // ціна в гривнях
  hasDiscount: boolean;    // чи є знижка
  discount: number;        // знижка якщо hasDiscount true
}
const IMG = 'public/images/';

export const CATALOG: Product[] = [
  // Bags
  {
    id: 'bag-blue',
    name: 'Blue City Bag',
    imageFile: IMG + 'bag-blue.jpg',
    category: 'Bags',
    price: 1699,
    hasDiscount: false,
    discount: 0.25,
  },
  {
    id: 'bag-leather',
    name: 'Leather Shoulder Bag',
    imageFile: IMG + 'bag-leather.jpg',
    category: 'Bags',
    price: 3399,
    hasDiscount: true,
    discount: 0.25,
  },
  {
    id: 'green-bag',
    name: 'Green Eco Tote',
    imageFile: IMG + 'green-bag.jpg',
    category: 'Bags',
    price: 899,
    hasDiscount: false,
    discount: 0.25,
  },

  // Shoes
  {
    id: 'shoes-green',
    name: 'Casual Green Shoes',
    imageFile: IMG + 'shoes-green.jpg',
    category: 'Shoes',
    price: 2499,
    hasDiscount: true,
    discount: 0.25,
  },
  {
    id: 'shoes-sport-black',
    name: 'Sport Shoes Black',
    imageFile: IMG + 'shoes-sport-black.jpg',
    category: 'Shoes',
    price: 2899,
    hasDiscount: false,
    discount: 0.25,
  },
  {
    id: 'shoes-sport-red',
    name: 'Sport Shoes Red',
    imageFile: IMG + 'shoes-sport-red.jpg',
    category: 'Shoes',
    price: 2899,
    hasDiscount: true,
    discount: 0.25,
  },

  // Electronics
  {
    id: 'analog-clock',
    name: 'Analog Desk Clock',
    imageFile: IMG + 'analog-clock.jpg',
    category: 'Electronics',
    price: 799,
    hasDiscount: false,
    discount: 0.25,
  },
  {
    id: 'headphone',
    name: 'Over-Ear Headphones',
    imageFile: IMG + 'headphone.jpg',
    category: 'Electronics',
    price: 2199,
    hasDiscount: true,
    discount: 0.25,
  },
  {
    id: 'smart-watch-1',
    name: 'Smart Watch S1',
    imageFile: IMG + 'smart-watch-1.jpg',
    category: 'Electronics',
    price: 4599,
    hasDiscount: true,
    discount: 0.25,
  },
  {
    id: 'smart-watch-2',
    name: 'Smart Watch S2',
    imageFile: IMG + 'smart-watch-2.jpg',
    category: 'Electronics',
    price: 4999,
    hasDiscount: false,
    discount: 0.25,
  },

  // Beauty
  {
    id: 'cosmetics-curology',
    name: 'Curology Serum',
    imageFile: IMG + 'cosmetics-curology.jpg',
    category: 'Beauty',
    price: 649,
    hasDiscount: false,
    discount: 0.25,
  },
  {
    id: 'cosmetics-set',
    name: 'Cosmetics Gift Set',
    imageFile: IMG + 'cosmetics-set.jpg',
    category: 'Beauty',
    price: 1899,
    hasDiscount: true,
    discount: 0.25,
  },
  {
    id: 'bottle',
    name: 'Skincare Pump Bottle',
    imageFile: IMG + 'bottle.jpg',
    category: 'Beauty',
    price: 249,
    hasDiscount: false,
    discount: 0.25,
  },
  {
    id: 'glasses',
    name: 'Classic Glasses',
    imageFile: IMG + 'glasses.jpg',
    category: 'Beauty',
    price: 1299,
    hasDiscount: true,
    discount: 0.25,
  },

  // Groceries
  {
    id: 'avokado',
    name: 'Avocado',
    imageFile: IMG + 'avokado.jpg',
    category: 'Groceries',
    price: 59,
    hasDiscount: false,
    discount: 0.25,
  },
  {
    id: 'banana',
    name: 'Banana (1 kg)',
    imageFile: IMG + 'banana.jpg',
    category: 'Groceries',
    price: 52,
    hasDiscount: true,
    discount: 0.25,
  },
  {
    id: 'orange',
    name: 'Orange (1 kg)',
    imageFile: IMG + 'orange.jpg',
    category: 'Groceries',
    price: 65,
    hasDiscount: false,
    discount: 0.25,
  },
];
