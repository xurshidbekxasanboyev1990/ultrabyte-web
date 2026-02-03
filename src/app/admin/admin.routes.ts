import { Routes } from '@angular/router';
import { AdminLayout } from './layout/admin-layout';
import { authGuard } from './guards/auth.guard';

export const adminRoutes: Routes = [
    {
        path: 'login',
        loadComponent: () => import('./login/login').then(m => m.AdminLogin)
    },
    {
        path: '',
        component: AdminLayout,
        canActivate: [authGuard],
        children: [
            {
                path: '',
                loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard)
            },
            {
                path: 'projects',
                loadComponent: () => import('./projects/projects').then(m => m.AdminProjects)
            },
            {
                path: 'faqs',
                loadComponent: () => import('./faqs/faqs').then(m => m.AdminFaqs)
            },
            {
                path: 'messages',
                loadComponent: () => import('./messages/messages').then(m => m.AdminMessages)
            }
        ]
    }
];
