// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-task-list',
//   imports: [],
//   templateUrl: './task-list.html',
//   styleUrl: './task-list.css',
// })
// export class TaskList {

// }


import { Component, inject } from '@angular/core';
import { TasksService } from '../services/tasks.service';
import { Task } from '../model/task';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  private readonly tasksService = inject(TasksService);

  // Геттер, щоб список завжди бачив актуальні задачі після змін
  get tasks(): Task[] {
    return this.tasksService.tasks;
  }

  onToggle(id: number): void {
    this.tasksService.toggleDone(id);
  }

  onEdit(task: Task): void {
    const newName = prompt('Введіть нову назву задачі:', task.name);
    if (newName && newName.trim()) {
      this.tasksService.update(task.id, { name: newName.trim() });
    }
  }

  onDelete(id: number): void {
    this.tasksService.delete(id);
  }
}