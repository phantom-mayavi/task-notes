import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ElementRef, AfterViewInit } from '@angular/core';
import { Task, TaskService } from '../../services/task.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.scss',
})
export class Tasks implements AfterViewInit {

  @ViewChild('taskInput') taskInput!: ElementRef<HTMLInputElement>;

  errorMessage = '';
  newTaskTitle = '';

  constructor(public taskService: TaskService) {}

  ngAfterViewInit() {
    if (this.taskInput?.nativeElement) {
      this.taskInput.nativeElement.focus();
    }
  }

  get tasks() {
    return this.taskService.getTasks();
  }

  toggle(task: Task) {
    try {
      this.taskService.toggleTask(task);
      this.clearError();
    } catch (error) {
      this.setError(error);
    }
  }

  addTask() {
    const title = this.newTaskTitle.trim();
    if (!title) {
      return;
    }

    try {
      this.taskService.addTask(title);
      this.newTaskTitle = '';
      this.clearError();
    } catch (error) {
      this.setError(error);
    }
  }

  confirmDelete(task: Task) {
    const ok = confirm('Delete this task?');
    if (!ok) {
      return;
    }

    try {
      this.taskService.deleteTask(task.id);
      this.clearError();
    } catch (error) {
      this.setError(error);
    }
  }

  get pendingCount() {
    return this.taskService.pendingCount;
  }

  trackById(_index: number, task: Task) {
    return task.id;
  }

  private setError(error: unknown) {
    this.errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
  }

  private clearError() {
    this.errorMessage = '';
  }
}
