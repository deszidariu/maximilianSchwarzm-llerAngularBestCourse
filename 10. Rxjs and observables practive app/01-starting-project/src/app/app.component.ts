import { Component, DestroyRef, effect, inject, OnInit, signal } from '@angular/core';
import { interval, map } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  clickCount = signal(0);
  private destoryRef = inject(DestroyRef);

  constructor() {
    // the function that is inside effect(), will automatically be re-executed by Angular, 
    // whenever any Signal, you use inside this function, updates
    effect(() => {
      console.log(`Clicked button ${this.clickCount()} times`);
    });
  }

  ngOnInit(): void {
    const subscription = interval(1000).pipe(
      map((val) => val * 2)
    ).subscribe({
      next: (val) => console.log(),
      complete: () => {},
      error: (error) => { console.log(error) }
    });

    this.destoryRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  onClick() {
    // clickCount by calling update function is emitting new values
    this.clickCount.update(previosCount => previosCount + 1);
  }
}
