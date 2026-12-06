import { Injectable } from "@angular/core";
import { StoragePort } from "./storage.port";

@Injectable({ providedIn: 'root' })
export class MemoryStorageService implements StoragePort {
  private store = new Map<string, string>();

  get<T>(key: string): T | null {
    const raw = this.store.get(key);
    return raw != null ? JSON.parse(raw) as T : null;
  }
  set<T>(key: string, value: T): void {
    this.store.set(key, JSON.stringify(value));
  }

}
