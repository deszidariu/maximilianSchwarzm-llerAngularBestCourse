import { Component, computed, inject, input, OnInit } from '@angular/core';
import { UsersService } from '../users.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-tasks',
  standalone: true,
  templateUrl: './user-tasks.component.html',
  styleUrl: './user-tasks.component.css',
})
export class UserTasksComponent implements OnInit {
  //userId = input.required<string>();
  userName = '';
  private usersServie = inject(UsersService);

  private activateRoute = inject(ActivatedRoute);

  // userName = computed(() => this.usersServie.users.find(user => user.id === this.userId())?.name);

  ngOnInit(): void {
      // alternative to userId = input.required<string>();
    this.activateRoute.paramMap.subscribe({
      next: paramMap => { this.userName = this.usersServie.users.find(user => user.id === paramMap.get('userId'))?.name || '' }
    });
  }
}
