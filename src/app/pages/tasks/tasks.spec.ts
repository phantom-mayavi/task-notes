import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tasks } from './tasks';
import { TaskService, Task } from '../../services/task.service';

describe('Tasks', () => {
  let component: Tasks;
  let fixture: ComponentFixture<Tasks>;
  let taskService: TaskService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tasks],
    }).compileComponents();

    fixture = TestBed.createComponent(Tasks);
    component = fixture.componentInstance;
    taskService = TestBed.inject(TaskService);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('tasks getter', () => {
    it('should return tasks from the service', () => {
      expect(component.tasks).toEqual(taskService.getTasks());
    });

    it('should reflect changes when tasks are added', () => {
      const initialLength = component.tasks.length;
      taskService.addTask('Extra Task');
      expect(component.tasks.length).toBe(initialLength + 1);
    });
  });

  describe('toggle', () => {
    it('should delegate to taskService.toggleTask', () => {
      const spy = vi.spyOn(taskService, 'toggleTask');
      const task = component.tasks[0];
      component.toggle(task);
      expect(spy).toHaveBeenCalledWith(task);
    });

    it('should toggle the done state of a task', () => {
      const task = component.tasks[0];
      expect(task.done).toBe(false);
      component.toggle(task);
      expect(task.done).toBe(true);
    });
  });

  describe('addTask', () => {
    it('should add a task when newTaskTitle is non-empty', () => {
      component.newTaskTitle = '  My New Task  ';
      const initialLength = component.tasks.length;
      component.addTask();
      expect(component.tasks.length).toBe(initialLength + 1);
      expect(component.tasks[component.tasks.length - 1].title).toBe('My New Task');
    });

    it('should reset newTaskTitle after adding', () => {
      component.newTaskTitle = 'Test Task';
      component.addTask();
      expect(component.newTaskTitle).toBe('');
    });

    it('should not add a task when newTaskTitle is empty', () => {
      component.newTaskTitle = '   ';
      const initialLength = component.tasks.length;
      component.addTask();
      expect(component.tasks.length).toBe(initialLength);
    });

    it('should not add a task when newTaskTitle is blank', () => {
      component.newTaskTitle = '';
      const initialLength = component.tasks.length;
      component.addTask();
      expect(component.tasks.length).toBe(initialLength);
    });
  });

  describe('confirmDelete', () => {
    it('should delete the task when user confirms', () => {
      vi.spyOn(window, 'confirm').mockReturnValue(true);
      const task = component.tasks[0];
      const initialLength = component.tasks.length;
      component.confirmDelete(task);
      expect(component.tasks.length).toBe(initialLength - 1);
    });

    it('should not delete the task when user cancels', () => {
      vi.spyOn(window, 'confirm').mockReturnValue(false);
      const task = component.tasks[0];
      const initialLength = component.tasks.length;
      component.confirmDelete(task);
      expect(component.tasks.length).toBe(initialLength);
    });

    it('should call confirm with expected message', () => {
      const confirmSpy = vi.spyOn(window, 'confirm').mockReturnValue(false);
      const task = component.tasks[0];
      component.confirmDelete(task);
      expect(confirmSpy).toHaveBeenCalledWith('Delete this task?');
    });
  });

  describe('pendingCount', () => {
    it('should return the count of pending tasks', () => {
      expect(component.pendingCount).toBe(taskService.pendingCount);
    });

    it('should decrease after toggling a task', () => {
      const initial = component.pendingCount;
      component.toggle(component.tasks[0]);
      expect(component.pendingCount).toBe(initial - 1);
    });
  });

  describe('trackById', () => {
    it('should return the task id', () => {
      const task: Task = { id: 42, title: 'Test', done: false };
      expect(component.trackById(0, task)).toBe(42);
    });

    it('should return different ids for different tasks', () => {
      const task1: Task = { id: 1, title: 'One', done: false };
      const task2: Task = { id: 2, title: 'Two', done: false };
      expect(component.trackById(0, task1)).not.toBe(component.trackById(1, task2));
    });
  });

  describe('template rendering', () => {
    it('should display total task count', () => {
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      expect(compiled.textContent).toContain('Total Tasks: 3');
    });

    it('should display pending task count', () => {
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      expect(compiled.textContent).toContain('Pending Tasks: 3');
    });

    it('should render task items in the list', () => {
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      const listItems = compiled.querySelectorAll('li');
      expect(listItems.length).toBe(3);
    });

    it('should display add button as disabled when input is empty', () => {
      component.newTaskTitle = '';
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      const addButton = compiled.querySelector('button') as HTMLButtonElement;
      expect(addButton.disabled).toBe(true);
    });
  });
});
