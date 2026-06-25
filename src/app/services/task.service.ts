import { Injectable } from '@angular/core';
import { filterPendingTasks, isValidTaskTitle } from '../utils/task.utils';

export type Task = {
  id: number;
  title: string;
  done: boolean;
};

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  tasks: Task[] = [
    { id: 1, title: 'Learn Angular Basics', done: false },
    { id: 2, title: 'Build Task Manager', done: false },
    { id: 3, title: 'Prepare for project work', done: false },
  ];

  getTasks(): Task[] {
    return this.tasks;
  }

  toggleTask(task: Task): void {
    task.done = !task.done;
  }

  addTask(title: string): void {
    if (!isValidTaskTitle(title)) {
      return;
    }

    this.tasks.push({
      id: Date.now(),
      title,
      done: false,
    });
  }

  deleteTask(taskId: number): void {
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
  }

  get totalCount(): number {
    return this.tasks.length;
  }

  get pendingCount(): number {
    return filterPendingTasks(this.tasks).length;
  }

  clearCompleted(): void {
    this.tasks = filterPendingTasks(this.tasks);
  }
}
