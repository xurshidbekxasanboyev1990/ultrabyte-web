import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./pages/home/home').then(m => m.Home),
        data: { animation: 'HomePage' }
    },
    {
        path: 'profile',
        loadComponent: () => import('./pages/profile/profile').then(m => m.Profile),
        data: { animation: 'ProfilePage' }
    },
    {
        path: 'projects',
        loadComponent: () => import('./pages/projects-page/projects-page').then(m => m.ProjectsPage),
        data: { animation: 'ProjectsPage' }
    },
    {
        path: 'admin',
        loadChildren: () => import('./admin/admin.routes').then(m => m.adminRoutes)
    },
    {
        path: '**',
        redirectTo: ''
    }
];
