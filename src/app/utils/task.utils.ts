import { Task } from '../services/task.service';

export function filterPendingTasks(tasks: Task[]): Task[] {
  return tasks.filter((task) => !task.done);
}

export function isValidTaskTitle(title: string): boolean {
  return title.trim().length > 0;
}
