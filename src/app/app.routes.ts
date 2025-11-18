import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth',
    pathMatch: 'full',
  },
  {
    path: 'folder/:id',
    loadComponent: () =>
      import('./folder/folder.page').then((m) => m.FolderPage),
  },

  {
    path: 'alarm-mon',
    loadComponent: () =>
      import('./folder/alarm-mon/alarm-mon.page').then((m) => m.AlarmMonPage),
  },
  {
    path: 'auth',
    loadComponent: () =>
      import('./features/auth/auth.page').then((m) => m.AuthPage),
  },

  {
    path: 'alarm',
    loadComponent: () =>
      import('./features/dashboard/pages/alarm/alarm.page').then(
        (m) => m.AlarmPage
      ),
  },
];
