// import { Component } from '@angular/core';
import { Component, inject } from '@angular/core'; // 1. Додали inject
import { APP_DATA_TOKEN } from '../app.config';    // 2. Імпортували токен


@Component({
  selector: 'app-app-info',
  imports: [],
  template: `
    <p>
      app-info works!
    </p>
   
    <div class="app-info">
      <h3>{{ appData.appName }}</h3>
      <p>Версія: {{ appData.version }}</p>
      <p>API URL: {{ appData.apiUrl }}</p>
    </div>
  `,
  styles: ``,
})
export class AppInfo {
// 3. Отримуємо об'єкт APP_DATA через Dependency Injection
  readonly appData = inject(APP_DATA_TOKEN);
}
