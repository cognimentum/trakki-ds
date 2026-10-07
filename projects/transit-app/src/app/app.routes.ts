import { Routes } from '@angular/router';

// Titles follow "Page · Transit" ("Transit" is the working title while the
// name is parked). Line and station pages set their own once data loads.
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'alerts' },
  { path: 'alerts', title: 'All alerts · Transit', loadComponent: () => import('./pages/alerts-page').then((m) => m.AlertsPage) },
  { path: 'lines/:id', title: 'Line · Transit', loadComponent: () => import('./pages/line-page').then((m) => m.LinePage) },
  // Until there's a station search, the Stations tab opens Union.
  { path: 'stations', pathMatch: 'full', redirectTo: 'stations/union' },
  { path: 'stations/:id', title: 'Station · Transit', loadComponent: () => import('./pages/station-page').then((m) => m.StationPage) },
  {
    path: 'my-lines',
    title: 'My lines · Transit',
    loadComponent: () => import('./pages/coming-soon-page').then((m) => m.ComingSoonPage),
    data: { heading: 'My lines', message: 'My lines is coming soon.', body: 'Pick the lines you ride, and see only what affects you.' },
  },
  {
    path: 'plan',
    title: 'Plan a trip · Transit',
    loadComponent: () => import('./pages/coming-soon-page').then((m) => m.ComingSoonPage),
    data: { heading: 'Plan a trip', message: 'Trip planning is coming soon.', body: 'Search a station or a place, with a step-free option.' },
  },
  {
    path: '**',
    title: 'Page not found · Transit',
    loadComponent: () => import('./pages/coming-soon-page').then((m) => m.ComingSoonPage),
    data: { heading: 'Page not found', message: 'There’s no page at this address.', body: 'Check the address, or use the menu to find your line or station.' },
  },
];
