import { InjectionToken } from "@angular/core";
import { StoragePort } from "./storage.port";

export const STORAGE_PORT_TOKEN = new InjectionToken<StoragePort>('STORAGE_PORT_TOKEN');
