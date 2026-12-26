import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-info-message',
  standalone: true,
  imports: [],
  templateUrl: './info-message.component.html',
  styleUrl: './info-message.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class InfoMessageComponent {
  // Zone.js does not call this getter directly. It observes events such as
  // a button click and lets Angular know the event has finished. Angular
  // then runs change detection and re-evaluates this template binding; the
  // getter runs again whenever Angular checks it, even if its value is
  // unchanged.
  get debugOutput() {
    console.log('[InfoMessages] "debugOutput" binding re-evaluated.');
    return 'InfoMessage Component Debug Output';
  }

  onLog() {
    console.log('Clicked!');
  }
}
