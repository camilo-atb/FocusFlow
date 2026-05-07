import { Routes } from '@angular/router';
import { TaskPage } from './features/tasks/containers/task-page/task-page';
import { FocusPage } from './features/focus/containers/focus-page/focus-page';
import { ArchivePage } from './features/archive/containers/archive-page/archive-page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'tasks',
    pathMatch: 'full'
  },
  {
    path: 'tasks',
    component: TaskPage
  },
  {
    path: 'focus',
    component: FocusPage
  },
  {
    path: 'archive',
    component: ArchivePage
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./features/settings/containers/settings-page/settings-page').then(m => m.SettingsPage)
  }

];
