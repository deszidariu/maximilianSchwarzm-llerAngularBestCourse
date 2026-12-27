import { Component, computed, DestroyRef, effect, inject, OnInit, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { interval, map } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  clickCount = signal(0);
  interval = signal(0);

  clickCount$ = toObservable(this.clickCount);

  
  interval$ = interval(1000);
  intervalSignal = toSignal(this.interval$, { initialValue: 0 });


  // Angular will recognize that we are using a signal (this.interval())
  // inside computed, and will recompute the computed function
  // and will change the value of doubleInterval
  // every time this.interval() value changes
  doubleInterval = computed(() => this.interval() * 2);

  private destoryRef = inject(DestroyRef);

  constructor() {
    // the function that is inside effect(), will automatically be re-executed by Angular, 
    // whenever any Signal, you use inside this function, updates
    // effect(() => {
    //   console.log(`Clicked button ${this.clickCount()} times`);
    // });    
  }

  ngOnInit(): void {
    this.clickCount$.subscribe({
      next: (val) => console.log(`Clicked button ${this.clickCount()} times`)
    });

    // const subscription = interval(1000).pipe(
    //   map((val) => val * 2)
    // ).subscribe({
    //   next: (val) => console.log(val),
    //   complete: () => {},
    //   error: (error) => { console.log(error) }
    // });

    // this.destoryRef.onDestroy(() => {
    //   subscription.unsubscribe();
    // });

     // another way of doing what the commented code from above does but with signals
     // 
     // difference between this way of doing this dummy value doubled
     // and the old way is that 
     // old way is not emitting the value until someone subscribes to the observable
    setInterval(() => {
      this.interval.update(previosIntervalNumber => previosIntervalNumber + 1);
      //console.log(this.doubleInterval());
    }, 1000);
  }

  onClick() {
    // clickCount by calling update function is emitting new values
    this.clickCount.update(previosCount => previosCount + 1);
  }
}
