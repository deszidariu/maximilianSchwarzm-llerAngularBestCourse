import { Injectable } from '@angular/core';
// Provides a stream that keeps and emits the latest message list.
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MessagesService {
  // Start with an empty list and send it to subscribers.
  messages$ = new BehaviorSubject<string[]>([]);

  private messages: string[] = [];
  get allMessages() {
    // return a copy of this.messages
    return [...this.messages];
  } 

  addMessage(message: string) {
    this.messages = [...this.messages, message];

    // Send the updated list to every subscriber.
    this.messages$.next(this.messages);
  }
}