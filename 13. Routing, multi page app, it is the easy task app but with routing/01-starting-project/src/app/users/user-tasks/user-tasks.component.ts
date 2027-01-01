import { Component, computed, DestroyRef, inject, input, OnInit } from '@angular/core';
import { UsersService } from '../users.service';
import { ActivatedRoute, RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-tasks',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './user-tasks.component.html',
  styleUrl: './user-tasks.component.css',
})
export class UserTasksComponent implements OnInit {
  //userId = input.required<string>();
  userName = '';
  message = input.required<string>();
  private destroyRef = inject(DestroyRef);
  private usersServie = inject(UsersService);

  private activateRoute = inject(ActivatedRoute);

  // userName = computed(() => this.usersServie.users.find(user => user.id === this.userId())?.name);

  ngOnInit(): void {
    console.log(this.message());

    // when you ahcnge the user the snapshot is not changing
    console.log(this.activateRoute.snapshot.paramMap.get('userId'));
      // alternative to userId = input.required<string>();
    const subscription = this.activateRoute.paramMap.subscribe({
      next: paramMap => { this.userName = this.usersServie.users.find(user => user.id === paramMap.get('userId'))?.name || '' }
    });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }
}
