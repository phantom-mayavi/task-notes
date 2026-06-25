import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { viewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Task, TaskService } from '../../services/task.service';
import { isValidTaskTitle } from '../../utils/task.utils';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.scss',
})
export class Tasks implements AfterViewInit {
  @ViewChild('taskInput') taskInput!: ElementRef<HTMLInputElement>;

  ngAfterViewInit() {
    this.taskInput.nativeElement.focus();
  }

  newTaskTitle = '';

  constructor(public taskService: TaskService) {}

  get tasks() {
    return this.taskService.getTasks();
  }

  toggle(task: Task) {
    this.taskService.toggleTask(task);
  }

  addTask() {
    const title = this.newTaskTitle.trim();
    if (!isValidTaskTitle(title)) {
      return;
    }

    this.taskService.addTask(title);
    this.newTaskTitle = '';
  }

  get isValidTitle(): boolean {
    return isValidTaskTitle(this.newTaskTitle);
  }

  confirmDelete(task: Task) {
    const ok = confirm('Delete this task?');
    if (ok) {
      this.taskService.deleteTask(task.id);
    }
  }

  get totalCount(): number {
    return this.taskService.totalCount;
  }

  get pendingCount(): number {
    return this.taskService.pendingCount;
  }

  get allCompleted(): boolean {
    return this.pendingCount === 0 && this.totalCount > 0;
  }

  get isEmpty(): boolean {
    return this.totalCount === 0;
  }

  trackById(_index: number, task: Task) {
    return task.id;
  }
}
