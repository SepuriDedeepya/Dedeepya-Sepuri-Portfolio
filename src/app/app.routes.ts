import { Routes } from '@angular/router';
import { LayoutShell } from './layout/layout-shell/layout-shell';

export const routes: Routes = [
  {
    path: '',
    component: LayoutShell,
    children: [
      { path: '', loadComponent: () => import('./pages/overview/overview').then((m) => m.Overview) },
      { path: 'competencies', loadComponent: () => import('./pages/competencies/competencies').then((m) => m.Competencies) },
      { path: 'experience', loadComponent: () => import('./pages/experience/experience').then((m) => m.Experience) },
      { path: 'case-studies', loadComponent: () => import('./pages/case-studies/case-studies').then((m) => m.CaseStudies) },
      { path: 'contact', loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact) },
    ],
  },
];
