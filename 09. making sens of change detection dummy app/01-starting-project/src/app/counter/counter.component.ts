import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';

import { InfoMessageComponent } from '../info-message/info-message.component';

@Component({
  selector: 'app-counter',
  standalone: true,
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css',
  imports: [InfoMessageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CounterComponent implements OnInit {
  ngOnInit(): void {
    // This timer is scheduled for about 4 seconds from now. When its
    // callback updates the count signal, Zone.js lets Angular know the
    // callback finished; Angular then checks the views and updates bindings
    // such as the displayed count and debugOutput.
    setTimeout(() => {
      this.count.set(0);
    }, 4000);

    setTimeout(() => {
      console.log('Timer expire');
    }, 5000);
  }
  count = signal(0);

  // Zone.js does not call this getter directly. It observes events such as
  // a button click and lets Angular know the event has finished. Angular
  // then runs change detection and re-evaluates this template binding; the
  // getter runs again whenever Angular checks it, even if its value is
  // unchanged.
  get debugOutput() {
    console.log('[Counter] "debugOutput" binding re-evaluated.');
    return 'Counter Component Debug Output';
  }

  onDecrement() {
    this.count.update((prevCount) => prevCount - 1);
  }

  onIncrement() {
    this.count.update((prevCount) => prevCount + 1);
  }
}
