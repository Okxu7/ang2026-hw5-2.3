// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   protected readonly title = signal('practice-2');
// }
import { Component } from '@angular/core';
import { Product } from './product/product';

@Component({
  selector: 'app-root',
  imports: [Product],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}