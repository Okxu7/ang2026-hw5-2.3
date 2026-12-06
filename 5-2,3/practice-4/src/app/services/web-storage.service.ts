import { Injectable } from "@angular/core";
import { StoragePort } from "./storage.port";

@Injectable({ providedIn: 'root' })
export class WebStorageService implements StoragePort {

  get<T>(key: string): T | null {
    const raw = localStorage.getItem(key);

    try {
      return raw != null ? JSON.parse(raw) as T : null;
    } catch {
      return null;
    }
  }
  set<T>(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

}
