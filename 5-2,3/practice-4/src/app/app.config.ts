import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { STORAGE_PORT_TOKEN } from "./services/storage.token";
import { WebStorageService } from "./services/web-storage.service";

// Додати InjectionToken в імпорт із '@angular/core'.
import {InjectionToken } from '@angular/core';


import { MemoryStorageService } from './services/memory-storage.service';
 





//   звичайний об’єкт із трьома полями (apiUrl, appName, version).
const APP_DATA = {
  apiUrl: 'https://api.example.com',
  appName: 'My Angular App',
  version: '1.0.0'
};

// Створити й експортувати токен-ключ: 
export const APP_DATA_TOKEN = new InjectionToken<typeof APP_DATA>('APP_DATA_TOKEN');

export const appConfig: ApplicationConfig = {
  providers: [                        // У масиві providers реєструєте все, що компоненти зможуть «замовляти» через inject()
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    
// 1-й провайдер (окремий об'єкт):Коли хтось попросить сховище за ключем STORAGE_PORT_TOKEN, видай йому клас WebStorageService».
// Натисни F5 — задачі залишилися (вони збережені в localStorage браузера)
    { provide: STORAGE_PORT_TOKEN, useClass: WebStorageService },

    // 2-й провайдер (окремий об'єкт):Зареєструвати пару «ключ → значення» у масиві providers:
    { provide: APP_DATA_TOKEN, useValue: APP_DATA },

    // Для3 завдання  натисни F5 — список очистився, бо MemoryStorageService тримає дані лише в оперативній пам’яті до перезавантаження.
  //  { provide: STORAGE_PORT_TOKEN, useClass: MemoryStorageService },


]
};
