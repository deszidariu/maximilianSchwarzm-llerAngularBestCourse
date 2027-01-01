import { CanMatchFn, RedirectCommand, Router, Routes } from '@angular/router';
import { routes as userRoutes } from './users/users.routes';
import { NoTaskComponent } from './tasks/no-task/no-task.component';
import {
  resolvePageTitle,
  resolveUserName,
  UserTasksComponent,
} from './users/user-tasks/user-tasks.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { inject } from '@angular/core';

const dummyCanMatch: CanMatchFn = (route, segments) => {
  const router = inject(Router);

  const shouldGetAccess = Math.random();
  // make always authorized
  if (shouldGetAccess < 1) {
    return true;
  }

  return new RedirectCommand(router.parseUrl('/unauthorized'));
};

export const routes: Routes = [
  {
    path: '',
    component: NoTaskComponent,
    // redirectTo: 'users/u1',
    // pathMatch: 'full'
    title: 'Dariuuuu',
  },
  {
    path: 'users/:userId', // <your-domain>/users/<userId>
    component: UserTasksComponent,
    children: userRoutes,
    canMatch: [dummyCanMatch],
    data: {
      message: 'Hello',
    },
    runGuardsAndResolvers: 'always',
    resolve: {
      userName: resolveUserName,
    },
    title: resolvePageTitle,
  },
  {
    path: '**',
    component: NotFoundComponent,
  },
];
