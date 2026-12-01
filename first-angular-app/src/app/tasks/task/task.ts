import { Component, inject, Input } from '@angular/core';
import { type TaskModel } from './task.model';
import { TasksService } from '../tasks.service';

@Component({
  standalone: false,
  selector: 'app-task',
  styleUrl: './task.css',
  templateUrl: './task.html',
})
export class Task {
  @Input({required: true}) task!: TaskModel;
  private taskService = inject(TasksService);

  onCompletedTask() {
    this.taskService.removeTask(this.task.id);
  }
}
