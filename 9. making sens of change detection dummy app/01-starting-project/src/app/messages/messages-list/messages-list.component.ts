// Angular tools for this component, its setup, and OnPush change detection.
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, inject, input, OnInit } from '@angular/core';
// Provides the message updates this component displays.
import { MessagesService } from '../messages.service';

@Component({
  selector: 'app-messages-list',
  standalone: true,
  templateUrl: './messages-list.component.html',
  styleUrl: './messages-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MessagesListComponent implements OnInit {
  // Start listening for message updates when the component initializes.
  ngOnInit(): void {
    // Receive each new message list from the service.
    const subscription = this.messageService.messages$.subscribe((messages) => {
      // Save the latest list for the template.
      this.messages = messages;
      // Ask Angular to check this OnPush component.
      this.changeDetectorRef.markForCheck();
    });

    this.destroyRef.onDestroy(() => {
      subscription.unsubscribe();
    });
  }

  private destroyRef = inject(DestroyRef);

  private messageService = inject(MessagesService); // Get the shared message service.

  private changeDetectorRef = inject(ChangeDetectorRef); // Get the tool that marks this view for checking.

  messages: string[] = []; // Hold the messages shown in the template.

  // Zone.js does not call this getter directly. It observes events such as
  // a button click and lets Angular know the event has finished. Angular
  // then runs change detection and re-evaluates this template binding; the
  // getter runs again whenever Angular checks it, even if its value is
  // unchanged.
  get debugOutput() {
    console.log('[MessagesList] "debugOutput" binding re-evaluated.');
    return 'MessagesList Component Debug Output';
  }
}
