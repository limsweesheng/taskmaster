import { Routes } from '@angular/router';
import { TabsPage } from './pages/tabs/tabs.page';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [

  // Default redirect
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // Auth pages
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then(m => m.LoginPage)
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register.page').then(m => m.RegisterPage)
  },

  // Upgrade route (must be BEFORE wildcard)
  {
    path: 'upgrade',
    loadComponent: () =>
      import('./pages/upgrade/upgrade.page').then(m => m.UpgradePage)
  },

  // TABS + PROTECTED ROUTES
  {
    path: 'tabs',
    component: TabsPage,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'tasks',
        loadComponent: () =>
          import('./pages/tasks/tasks.page').then(m => m.TasksPage)
      },

      {
        path: 'task-details/:task',
        loadComponent: () =>
          import('./pages/task-details/task-details.page').then(m => m.TaskDetailPage)
      },

      {
        path: 'pomodoro',
        loadComponent: () =>
          import('./pages/pomodoro/pomodoro.page').then(m => m.PomodoroPage)
      },

      {
        path: 'calendar',
        loadComponent: () =>
          import('./pages/calendar/calendar.page').then(m => m.CalendarPage)
      },

      {
        path: 'analytics',
        loadComponent: () =>
          import('./pages/analytics/analytics.page').then(m => m.AnalyticsPage)
      },

      {
        path: 'settings',
        loadComponent: () =>
          import('./pages/settings/settings.page').then(m => m.SettingsPage)
      },

      // Default tab
      { path: '', redirectTo: 'tasks', pathMatch: 'full' }
    ]
  },

  // Wildcard (must be LAST)
  {
    path: '**',
    redirectTo: 'login'
  }
];
