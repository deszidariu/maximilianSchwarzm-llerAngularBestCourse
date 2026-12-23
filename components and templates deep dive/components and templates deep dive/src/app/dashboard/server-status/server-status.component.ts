import { AfterViewInit, Component, DestroyRef, effect, inject, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-server-status',
  standalone: true,
  imports: [],
  templateUrl: './server-status.component.html',
  styleUrl: './server-status.component.css'
})
export class ServerStatusComponent implements OnInit {
    // Stores the current server status.
    // Calling the signal reads its value; set() updates the value and notifies Angular.
    currentStatus = signal<'online' | 'offline' | 'unknown'>('offline');
    private destroyRef: DestroyRef = inject(DestroyRef);

    constructor() {
      // Runs when Angular creates the component effect and whenever currentStatus changes.
      // This example logs the latest value, but effects are usually used for side effects.
      effect(() => {
        console.log('server status: %o',this.currentStatus());
      });
    }
    
    ngOnInit() {
      console.log('ON INIT');
      // Simulates server status updates every five seconds.
      // setInterval runs the callback repeatedly until it is cleared.
      const intervalId = setInterval(() => {
        const rnd = Math.random();
        if (rnd < 0.5) {
          this.currentStatus.set('online');
        } else if (rnd < 0.9) {
          this.currentStatus.set('offline');
        } else {
          this.currentStatus.set('unknown');
        }
      }, 5000);

      // Clear the interval when Angular destroys this component.
      // This prevents the callback from continuing after the component is removed.
      this.destroyRef.onDestroy(() => {
        clearInterval(intervalId);
      });
    }

    ngAfterViewInit() {
      console.log('AFTER VIEW INIT');
    }
}
