import { Component, EventEmitter, Input, Output } from '@angular/core';
import { type TaskModel } from './task.model';
import { Card } from '../../shared/card/card';

@Component({
  imports: [Card],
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
