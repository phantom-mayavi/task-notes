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

  describe('getTasks', () => {
    it('should return the initial list of tasks', () => {
      const tasks = service.getTasks();
      expect(tasks.length).toBe(3);
      expect(tasks[0].title).toBe('Learn Angular Basics');
      expect(tasks[1].title).toBe('Build Task Manager');
      expect(tasks[2].title).toBe('Prepare for project work');
    });

    it('should return tasks with correct structure', () => {
      const tasks = service.getTasks();
      tasks.forEach(task => {
        expect(task).toHaveProperty('id');
        expect(task).toHaveProperty('title');
        expect(task).toHaveProperty('done');
      });
    });

    it('should return tasks that are initially not done', () => {
      const tasks = service.getTasks();
      tasks.forEach(task => {
        expect(task.done).toBe(false);
      });
    });
  });

  describe('toggleTask', () => {
    it('should mark an incomplete task as done', () => {
      const task = service.getTasks()[0];
      expect(task.done).toBe(false);
      service.toggleTask(task);
      expect(task.done).toBe(true);
    });

    it('should mark a completed task as not done', () => {
      const task = service.getTasks()[0];
      task.done = true;
      service.toggleTask(task);
      expect(task.done).toBe(false);
    });

    it('should only toggle the specified task', () => {
      const tasks = service.getTasks();
      service.toggleTask(tasks[0]);
      expect(tasks[0].done).toBe(true);
      expect(tasks[1].done).toBe(false);
      expect(tasks[2].done).toBe(false);
    });
  });

  describe('addTask', () => {
    it('should add a new task with the given title', () => {
      service.addTask('New Task');
      const tasks = service.getTasks();
      expect(tasks.length).toBe(4);
      expect(tasks[3].title).toBe('New Task');
    });

    it('should add a task that is initially not done', () => {
      service.addTask('New Task');
      const tasks = service.getTasks();
      expect(tasks[3].done).toBe(false);
    });

    it('should assign a numeric id to new tasks', () => {
      service.addTask('New Task');
      const tasks = service.getTasks();
      expect(typeof tasks[3].id).toBe('number');
    });

    it('should not add a task with an empty title', () => {
      service.addTask('');
      const tasks = service.getTasks();
      expect(tasks.length).toBe(3);
    });
  });

  describe('deleteTask', () => {
    it('should remove a task by id', () => {
      const tasks = service.getTasks();
      const idToDelete = tasks[0].id;
      service.deleteTask(idToDelete);
      expect(service.getTasks().length).toBe(2);
      expect(service.getTasks().find(t => t.id === idToDelete)).toBeUndefined();
    });

    it('should not remove anything if id does not exist', () => {
      service.deleteTask(99999);
      expect(service.getTasks().length).toBe(3);
    });

    it('should only remove the specified task', () => {
      const tasks = service.getTasks();
      const idToDelete = tasks[1].id;
      service.deleteTask(idToDelete);
      const remaining = service.getTasks();
      expect(remaining.length).toBe(2);
      expect(remaining[0].title).toBe('Learn Angular Basics');
      expect(remaining[1].title).toBe('Prepare for project work');
    });
  });

  describe('pendingCount', () => {
    it('should return the total count when no tasks are done', () => {
      expect(service.pendingCount).toBe(3);
    });

    it('should decrease when a task is marked as done', () => {
      service.toggleTask(service.getTasks()[0]);
      expect(service.pendingCount).toBe(2);
    });

    it('should return 0 when all tasks are done', () => {
      service.getTasks().forEach(task => service.toggleTask(task));
      expect(service.pendingCount).toBe(0);
    });
  });

  describe('clearCompleted', () => {
    it('should remove all completed tasks', () => {
      service.toggleTask(service.getTasks()[0]);
      service.toggleTask(service.getTasks()[1]);
      service.clearCompleted();
      const tasks = service.getTasks();
      expect(tasks.length).toBe(1);
      expect(tasks[0].title).toBe('Prepare for project work');
    });

    it('should not remove any tasks if none are completed', () => {
      service.clearCompleted();
      expect(service.getTasks().length).toBe(3);
    });

    it('should remove all tasks if all are completed', () => {
      service.getTasks().forEach(task => service.toggleTask(task));
      service.clearCompleted();
      expect(service.getTasks().length).toBe(0);
    });
  });
});
