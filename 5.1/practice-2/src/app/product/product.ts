// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-product',
//   imports: [],
//   templateUrl: './product.html',
//   styleUrl: './product.css',
// })
// export class Product {

// }

import { Component, inject } from '@angular/core';
import { Product as ProductItem } from '../data/products';
import { ProductService } from '../services/product'; //  

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  private productService = inject(ProductService);

  readonly products: ProductItem[] = this.productService.getProducts();

  getImageUrl(imageFile: string): string {
    return imageFile.replace(/^public\//, '');
  }
}
