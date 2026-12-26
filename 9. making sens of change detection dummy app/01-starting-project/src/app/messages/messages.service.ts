import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MessagesService {
  private messages: string[] = [];
  get allMessages() {
    // return a copy of this.messages
    return [...this.messages];
  } 

  addMessage(message: string) {
    this.messages = [...this.messages, message];
  }
}