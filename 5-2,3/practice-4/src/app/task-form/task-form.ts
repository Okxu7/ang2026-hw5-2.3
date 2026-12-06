// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-task-form',
//   imports: [],
//   templateUrl: './task-form.html',
//   styleUrl: './task-form.css',
// })
// export class TaskForm {

// }

import { Component, inject, signal } from '@angular/core';
import { TasksService } from '../services/tasks.service';

@Component({
  selector: 'app-task-form',
  imports: [],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
})
export class TaskForm {
  // Підключаємо сервіс задач
  private readonly tasksService = inject(TasksService);

  // Два сигнали: для назви задачі і для галочки «Виконано»
  title = signal('');
  done = signal(false);

  onTitleInput(event: Event): void {
    this.title.set((event.target as HTMLInputElement).value);
  }

  onDoneChange(event: Event): void {
    this.done.set((event.target as HTMLInputElement).checked);
  }

  onSave(): void {
    const taskTitle = this.title().trim();
    if (!taskTitle) return; // не зберігаємо порожню задачу

    // Передаємо нову задачу в TasksService
    this.tasksService.add({
       name: taskTitle,
      done: this.done(),
    });

    // Очищаємо форму після збереження
    this.title.set('');
    this.done.set(false);
  }
}
