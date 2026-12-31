import { bootstrapApplication } from '@angular/platform-browser';

import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { TaskComponent } from './app/tasks/task/task.component';

bootstrapApplication(AppComponent, {
    providers: [provideRouter([
    {
        path: 'tasks', // <your-domain>/tasks
        component: TaskComponent
    }
    ])]
}).catch((err) => console.error(err));
