import { Component, signal } from '@angular/core';
import { TaskForm } from "./task-form/task-form";
import { TaskList } from "./task-list/task-list";
import { AppInfo } from './app-info/app-info'; // додайте AppInfo 


@Component({
  selector: 'app-root',
  imports: [TaskForm, TaskList,AppInfo ],//  до наявних компонентів
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('samples');
}
