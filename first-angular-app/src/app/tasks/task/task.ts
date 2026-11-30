import { Component, inject, Input } from '@angular/core';
import { type TaskModel } from './task.model';
import { Card } from '../../shared/card/card';
import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks.service';

@Component({
  imports: [Card, DatePipe],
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
