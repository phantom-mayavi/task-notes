import { Injectable } from '@angular/core';

export type Task = {
  id: number;
  title: string;
  done: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  tasks: Task[] = [
    { id: 1, title: 'Learn Angular Basics', done: false },
    { id: 2, title: 'Build Task Manager', done: false },
    { id: 3, title: 'Prepare for project work', done: false }
  ];

  getTasks(): Task[] {
    return this.tasks;
  }

  toggleTask(task: Task): void {
    if (!task) {
      throw new Error('Cannot toggle: task is required');
    }
    const found = this.tasks.find(t => t.id === task.id);
    if (!found) {
      throw new Error(`Cannot toggle: task with id ${task.id} not found`);
    }
    found.done = !found.done;
  }

  addTask(title: string): void {
    if (!title || !title.trim()) {
      throw new Error('Cannot add task: title must be a non-empty string');
    }

    this.tasks.push({
      id: Date.now(),
      title: title.trim(),
      done: false
    });
  }

  deleteTask(taskId: number): void {
    const index = this.tasks.findIndex(task => task.id === taskId);
    if (index === -1) {
      throw new Error(`Cannot delete: task with id ${taskId} not found`);
    }
    this.tasks.splice(index, 1);
  }

  get pendingCount(): number {
    return this.tasks.filter(task => !task.done).length;
  }

  clearCompleted(): number {
    const before = this.tasks.length;
    this.tasks = this.tasks.filter(task => !task.done);
    return before - this.tasks.length;
  }
}
