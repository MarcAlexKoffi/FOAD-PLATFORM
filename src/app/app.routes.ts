import { Register } from './register/register';
import { Routes } from '@angular/router';
import { Login } from './login/login';
import { AdminLayout } from './admin-layout/admin-layout';
import { CreatorLayout } from './creator-layout/creator-layout';
import { TeacherLayout } from './teacher-layout/teacher-layout';

export const routes: Routes = [
    {
    path: '',
    redirectTo: 'adminlayout',
    pathMatch: 'full',
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: 'register',
        component: Register
    },
    {
        path: 'adminlayout',
        component: AdminLayout
    },
    {
        path: 'creatorlayout',
        component: CreatorLayout
    },
    {
        path: 'teacherlayout',
        component: TeacherLayout
    }
];
