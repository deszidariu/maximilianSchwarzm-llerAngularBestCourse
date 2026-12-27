import { Component, inject, Input } from '@angular/core';
import { TasksService } from './tasks.service';

@Component({
  standalone: false,
  selector: 'app-tasks',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class Tasks {
  @Input({required: true}) name!: string;
  @Input({required: true}) userId!: string;

  private tasksService = inject(TasksService);

  isAddingTask: boolean = false;

  get selectedUserTasks() {
    return this.tasksService.getUserTasks(this.userId);
  }

  onStartAddTask(){
    this.isAddingTask = true;
  }

  onCloseAddTask(){
    this.isAddingTask = false;
  }
}
