import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-message',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-message.component.html',
  styleUrl: './new-message.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NewMessageComponent {
  add = output<string>();
  enteredText = signal('');

  // Zone.js does not call this getter directly. It observes events such as
  // a button click and lets Angular know the event has finished. Angular
  // then runs change detection and re-evaluates this template binding; the
  // getter runs again whenever Angular checks it, even if its value is
  // unchanged.
  get debugOutput() {
    console.log('[NewMessage] "debugOutput" binding re-evaluated.');
    return 'NewMessage Component Debug Output';
  }

  onSubmit() {
    this.add.emit(this.enteredText());
    this.enteredText.set('');
  }
}
