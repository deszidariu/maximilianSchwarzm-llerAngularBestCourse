import { Component, computed, DestroyRef, inject, input, signal } from '@angular/core';

import { TaskComponent } from './task/task.component';
import { Task } from './task/task.model';
import { TasksService } from './tasks.service';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-tasks',
  standalone: true,
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
  imports: [TaskComponent, RouterLink],
})
export class TasksComponent {
  //order = input<'asc' | 'desc'>();
  order =  signal<'asc' | 'desc'>('desc');
  userId = input.required<string>();
  private tasksService = inject(TasksService);
  userTasks = computed(() => this.tasksService.allTasks().filter(task => task.userId === this.userId())
  .sort((a, b) => {
    if(this.order() === 'desc'){
      return a.title > b.title ? -1 : 1;
    } else {
      return a.title > b.title ? 1 : -1;
    }
  }));

  private activatedRoute = inject(ActivatedRoute);

  private destroy = inject(DestroyRef);


  ngOnInit() {
    const subscription = this.activatedRoute.queryParams.subscribe({
      next: params => this.order.set(params['order'])
    });

    this.destroy.onDestroy(() => {
      subscription.unsubscribe();
    });
  }
}
