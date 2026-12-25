import { Injectable, signal } from '@angular/core';
import { Task, TaskStatus } from './task.model';

// @Injectable({
//   providedIn: 'root',
// })
export class TasksService {
  private tasks = signal<Task[]>([]);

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
  }

  updateTasksStatus(taskId: string, newStatus: TaskStatus)
  {
    this.tasks.update((oldTasks) => 
      oldTasks.map((task) => 
        task.id === taskId ? { ...task, status: newStatus } : task));
  }
}
