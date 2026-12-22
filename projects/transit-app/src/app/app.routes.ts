import { Routes } from '@angular/router';

// Titles follow "Page · Trakki". Line and station pages set their own
// once data loads.
export const routes: Routes = [
  { path: '', pathMatch: 'full', title: 'My lines · Trakki', loadComponent: () => import('./pages/home-page').then((m) => m.HomePage) },
  { path: 'alerts', title: 'All alerts · Trakki', loadComponent: () => import('./pages/alerts-page').then((m) => m.AlertsPage) },
  { path: 'lines/:id', title: 'Line · Trakki', loadComponent: () => import('./pages/line-page').then((m) => m.LinePage) },
  // Until there's a station search, the Stations tab opens Union.
  { path: 'stations', pathMatch: 'full', redirectTo: 'stations/union' },
  { path: 'stations/:id', title: 'Station · Trakki', loadComponent: () => import('./pages/station-page').then((m) => m.StationPage) },
  { path: 'my-lines', redirectTo: '' },
  { path: 'plan', title: 'Plan a trip · Trakki', loadComponent: () => import('./pages/plan-page').then((m) => m.PlanPage) },
  {
    path: '**',
    title: 'Page not found · Trakki',
    loadComponent: () => import('./pages/coming-soon-page').then((m) => m.ComingSoonPage),
    data: { heading: 'Page not found', message: 'There’s no page at this address.', body: 'Check the address, or use the menu to find your line or station.' },
  },
];
