import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { App } from './app';
import { Tasks } from './tasks/tasks';
import { User } from './user/user';
import { Header } from './header/header';
import { Task } from './tasks/task/task';

@NgModule({
  declarations: [App],
  bootstrap: [App],
  imports: [BrowserModule, Header, User, Tasks, Task],
})
export class AppModule {}
