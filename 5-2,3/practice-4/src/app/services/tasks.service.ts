import { inject, Injectable } from "@angular/core";
import { Task } from "../model/task";
import { STORAGE_PORT_TOKEN } from "./storage.token";
import { StoragePort } from "./storage.port";

@Injectable({ providedIn: 'root' })
export class TasksService {
  private readonly storage: StoragePort = inject(STORAGE_PORT_TOKEN);
  private readonly key = 'TASKS';

  private tasksList: Task[];

  constructor() {
    this.tasksList = this.loadTasks();
  }

  public get tasks(): Task[] {
    return [...this.tasksList]; // Повертаємо копію для захисту від мутацій
  }

  public add(task: Omit<Task, 'id'>): Task {
    const nextId = this.getNextId();
    const newTask: Task = { ...task, id: nextId };
    this.tasksList.push(newTask);
    this.saveTasks();
    return newTask;
  }

  public getAll(): Task[] {
    return this.tasks;
  }

  public delete(id: number): boolean {
    const index = this.tasksList.findIndex(task => task.id === id);
    if (index !== -1) {
      this.tasksList.splice(index, 1);
      this.saveTasks();
      return true;
    }
    return false;
  }

  public update(id: number, updatedTask: Partial<Task>): boolean {
    const index = this.tasksList.findIndex(task => task.id === id);
    if (index !== -1) {
      this.tasksList[index] = { ...this.tasksList[index], ...updatedTask };
      this.saveTasks();
      return true;
    }
    return false;
  }

  public getById(id: number): Task | undefined {
    return this.tasksList.find(task => task.id === id);
  }

  public toggleDone(id: number): boolean {
    const task = this.getById(id);
    if (task) {
      return this.update(id, { done: !task.done });
    }
    return false;
  }

  private getNextId(): number {
    if (this.tasksList.length === 0) {
      return 1;
    }
    const maxId = Math.max(...this.tasksList.map(task => task.id));
    return maxId + 1;
  }

  private loadTasks(): Task[] {
    const tasks = this.storage.get<Task[]>(this.key);
    return tasks || [];
  }

  private saveTasks(): void {
    this.storage.set(this.key, this.tasksList);
  }
}
