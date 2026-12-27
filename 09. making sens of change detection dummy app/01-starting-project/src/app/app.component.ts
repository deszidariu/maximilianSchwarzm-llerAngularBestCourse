import { Component } from '@angular/core';

import { CounterComponent } from './counter/counter.component';
import { MessagesComponent } from './messages/messages.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [CounterComponent, MessagesComponent],
})
export class AppComponent {
  // Zone.js does not call this getter directly. It observes events such as
  // a button click and lets Angular know the event has finished. Angular
  // then runs change detection and re-evaluates this template binding; the
  // getter runs again whenever Angular checks it, even if its value is
  // unchanged.
  get debugOutput() {
    console.log('[AppComponent] "debugOutput" binding re-evaluated.');
    return 'AppComponent Component Debug Output';
  }
}
