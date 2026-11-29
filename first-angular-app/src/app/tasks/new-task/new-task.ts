import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-new-task',
  styleUrl: './new-task.css',
  templateUrl: './new-task.html',
})
export class NewTask {
  @Output() cancel = new EventEmitter<void>();

  enteredTitle = signal<string>('');
  enteredSummary = signal<string>('');
  enteredDueDate = signal<string>('');

  onCancel() {
    this.cancel.emit();
  }
}
