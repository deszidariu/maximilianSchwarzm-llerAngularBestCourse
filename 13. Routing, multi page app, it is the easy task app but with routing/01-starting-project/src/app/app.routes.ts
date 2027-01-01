import { Routes } from "@angular/router";
import { routes as userRoutes } from "./users/users.routes";
import { NoTaskComponent } from "./tasks/no-task/no-task.component";
import { resolvePageTitle, resolveUserName, UserTasksComponent } from "./users/user-tasks/user-tasks.component";
import { NotFoundComponent } from "./not-found/not-found.component";

export const routes: Routes = [
    {
        path: '',
        component: NoTaskComponent,
        // redirectTo: 'users/u1',
        // pathMatch: 'full'
        title: 'Dariuuuu'
    },
    {
        path: 'users/:userId', // <your-domain>/users/<userId>
        component: UserTasksComponent,
        children: userRoutes,
        data: {
            message: 'Hello'
        },
        runGuardsAndResolvers: 'paramsOrQueryParamsChange',
        resolve: {
            userName: resolveUserName
        },
        title: resolvePageTitle
    },
    {
        path: '**',
        component: NotFoundComponent
    }
];