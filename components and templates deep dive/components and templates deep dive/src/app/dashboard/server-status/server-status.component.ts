import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'app-server-status',
  standalone: true,
  imports: [],
  templateUrl: './server-status.component.html',
  styleUrl: './server-status.component.css'
})
export class ServerStatusComponent implements OnInit, AfterViewInit, OnDestroy {
    currentStatus: 'online' | 'offline' | 'unknown' = 'offline';
    private intervalId?: ReturnType<typeof setInterval>;

    ngOnInit() {
      console.log('ON INIT');
      // setInterval is used to simulate server status changes every 5 seconds, 
      // will be run automatically at every 5 seconds after the component is initialized
      this.intervalId = setInterval(() => {
        const rnd = Math.random();
        if (rnd < 0.5) {
          this.currentStatus = 'online';
        } else if (rnd < 0.9) {
          this.currentStatus = 'offline';
        } else {
          this.currentStatus = 'unknown';
        }
      }, 5000);
    }

    ngAfterViewInit() {
      console.log('AFTER VIEW INIT');
    }

    ngOnDestroy() {
      console.log('ON DESTROY');

      clearTimeout(this.intervalId);
    }
}
