import { AfterViewInit, Component, DestroyRef, inject, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-server-status',
  standalone: true,
  imports: [],
  templateUrl: './server-status.component.html',
  styleUrl: './server-status.component.css'
})
export class ServerStatusComponent implements OnInit {
    currentStatus: 'online' | 'offline' | 'unknown' = 'offline';
    private destroyRef: DestroyRef = inject(DestroyRef);
    
    ngOnInit() {
      console.log('ON INIT');
      // setInterval is used to simulate server status changes every 5 seconds, 
      // will be run automatically at every 5 seconds after the component is initialized
      const intervalId = setInterval(() => {
        const rnd = Math.random();
        if (rnd < 0.5) {
          this.currentStatus = 'online';
        } else if (rnd < 0.9) {
          this.currentStatus = 'offline';
        } else {
          this.currentStatus = 'unknown';
        }
      }, 5000);

      this.destroyRef.onDestroy(() => {
        clearInterval(intervalId);
      });
    }

    ngAfterViewInit() {
      console.log('AFTER VIEW INIT');
    }
}
