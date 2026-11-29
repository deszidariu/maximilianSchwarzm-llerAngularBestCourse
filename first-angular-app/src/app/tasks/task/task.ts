import { Component, EventEmitter, Input, Output } from '@angular/core';
import { type TaskModel } from './task.model';

@Component({
  imports: [],
  selector: 'app-task',
  styleUrl: './task.css',
  templateUrl: './task.html',
})
export class Task {
  @Input({required: true}) task!: TaskModel;
  @Output() complete = new EventEmitter<string>();

  onCompletedTask() {
    this.complete.emit(this.task.id);
  }
}
