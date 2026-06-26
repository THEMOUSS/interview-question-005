import { Routes } from '@angular/router';
import { ResetQueueComponent } from './pages/reset-queue/reset-queue.component';
import { ShowQueueComponent } from './pages/show-queue/show-queue.component';
import { TakeQueueComponent } from './pages/take-queue/take-queue.component';

export const routes: Routes = [
    { path: '', component: TakeQueueComponent },
    { path: 'show-queue', component: ShowQueueComponent },
    { path: 'reset-queue', component: ResetQueueComponent },
];
