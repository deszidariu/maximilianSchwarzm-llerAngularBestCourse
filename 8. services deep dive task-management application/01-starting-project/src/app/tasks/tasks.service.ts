import { inject, Injectable, signal } from '@angular/core';
import { Task, TaskStatus } from './task.model';
import { LoggingService } from '../logging.service';

@Injectable({
  providedIn: 'root',
})
export class TasksService {
  private tasks = signal<Task[]>([]);
  private loggingService = inject(LoggingService);

  allTasks = this.tasks.asReadonly();

  addTask(taskData: { title: string; description: string }) {
    // Defines the addTask method; taskData receives an object, for example { title: 'Learn Angular', description: 'Study services' }.
    const newTask: Task = {
        // Copies title and description from taskData into the new task; for example, title becomes 'Learn Angular'.
        ...taskData,
        // Generates a random string ID for the new task; for example, '0.123456789'.
        id: Math.random().toString(),
        // Sets the initial task status to OPEN; for example, a newly created task is not marked as completed.
        status: 'OPEN'
    }; // Creates and closes the new Task object.

    // Updates the tasks signal using the previous task list and appends newTask; for example, [task1, task2] becomes [task1, task2, newTask].
    this.tasks.update((oldTasks) => [...oldTasks, newTask]);

    this.loggingService.log('Added task with title' + taskData.title);
  }

  updateTasksStatus(taskId: string, newStatus: TaskStatus) {
    const task = this.tasks().find((task) => task.id === taskId);

    if (task) {
      this.loggingService.log(`Change task "${task.title}" to ${newStatus}`);
    }

    this.tasks.update((oldTasks) =>
      oldTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  }
}
