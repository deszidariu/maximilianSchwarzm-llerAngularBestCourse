import { Component, computed, DestroyRef, effect, inject, OnInit, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { interval, map, Observable } from 'rxjs';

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

  // this to Signal will automatically unsibscribe
  intervalSignal = toSignal(this.interval$, { initialValue: 0 });


  // Angular will recognize that we are using a signal (this.interval())
  // inside computed, and will recompute the computed function
  // and will change the value of doubleInterval
  // every time this.interval() value changes
  doubleInterval = computed(() => this.interval() * 2);

  private destoryRef = inject(DestroyRef);



  // custom observable
  // this function which we pass to the Observable, this arrow function
  // will be executed by rxjs whenever we subscribe to this Observable
  // subscriber from (subscriber), represents the observer.
  //
  // when we set up a subscribtion by calling .subscribe() we
  // define what happens when next event is triggered
  // but when creating the observable, we control when exacly
  // that next event will be emitted
  customInterval$ = new Observable((subscriber) => {
    let timesExecuted = 0;
    const interval = setInterval(() => {
      // you can emit errors
      //subscriber.error();

      if (timesExecuted >3){
        // stop emitting
        clearInterval(interval);
        subscriber.complete();
        return;
      }

      console.log('Emitting new value ...');
      subscriber.next({
        message: 'New value'
      });
      timesExecuted++;
    }, 2000);
  });




  constructor() {
    // the function that is inside effect(), will automatically be re-executed by Angular, 
    // whenever any Signal, you use inside this function, updates
    // effect(() => {
    //   console.log(`Clicked button ${this.clickCount()} times`);
    // });    
  }

  ngOnInit(): void {
    this.customInterval$.subscribe({
      next: (valueEmittedInObservableDefinitionLine42) => console.log(valueEmittedInObservableDefinitionLine42),
      complete: () => console.log("Completed"),
      error: (err) => console.log(err)
    });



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
