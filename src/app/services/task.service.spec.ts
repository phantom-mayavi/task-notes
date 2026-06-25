import { TestBed } from '@angular/core/testing';

import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('addTask', () => {
    it('should throw when title is empty', () => {
      expect(() => service.addTask('')).toThrowError('Cannot add task: title must be a non-empty string');
    });

    it('should throw when title is whitespace only', () => {
      expect(() => service.addTask('   ')).toThrowError('Cannot add task: title must be a non-empty string');
    });

    it('should add a task with valid title', () => {
      const initialLength = service.tasks.length;
      service.addTask('New task');
      expect(service.tasks.length).toBe(initialLength + 1);
      expect(service.tasks[service.tasks.length - 1].title).toBe('New task');
    });
  });

  describe('deleteTask', () => {
    it('should throw when task id does not exist', () => {
      expect(() => service.deleteTask(99999)).toThrowError('Cannot delete: task with id 99999 not found');
    });

    it('should delete an existing task', () => {
      const initialLength = service.tasks.length;
      const taskId = service.tasks[0].id;
      service.deleteTask(taskId);
      expect(service.tasks.length).toBe(initialLength - 1);
    });
  });

  describe('toggleTask', () => {
    it('should throw when task is null', () => {
      expect(() => service.toggleTask(null as any)).toThrowError('Cannot toggle: task is required');
    });

    it('should throw when task is not in the list', () => {
      const fakeTask = { id: 99999, title: 'Fake', done: false };
      expect(() => service.toggleTask(fakeTask)).toThrowError('Cannot toggle: task with id 99999 not found');
    });

    it('should toggle an existing task', () => {
      const task = service.tasks[0];
      expect(task.done).toBe(false);
      service.toggleTask(task);
      expect(task.done).toBe(true);
    });
  });

  describe('clearCompleted', () => {
    it('should return the number of cleared tasks', () => {
      service.tasks[0].done = true;
      const cleared = service.clearCompleted();
      expect(cleared).toBe(1);
    });

    it('should return 0 when no tasks are completed', () => {
      const cleared = service.clearCompleted();
      expect(cleared).toBe(0);
    });
  });
});
