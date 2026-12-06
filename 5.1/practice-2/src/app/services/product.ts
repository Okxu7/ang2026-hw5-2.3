// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root',
// })
// export class Product {
  
// }

import { Injectable } from '@angular/core';
import { CATALOG, Category, Product } from '../data/products';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  getProducts(): Product[] {
    return CATALOG;
  }

  getCategories(): Category[] {
    return ['Bags', 'Shoes', 'Electronics', 'Beauty', 'Groceries'];
  }

  getMaxPrice(): number {
    return Math.max(...CATALOG.map((p) => p.price), 0);
  }
}
