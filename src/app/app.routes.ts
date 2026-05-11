import { Routes } from '@angular/router';
import { Register } from './comp/register/register';
import { Login } from './comp/login/login';
import { Dashboard } from './comp/dashboard/dashboard';
import { Productcomponent } from './comp/productcomponent/productcomponent';

export const routes: Routes = [

    {path:'',component:Register},
    {path:'login',component:Login},
    {path:'dashboard',component:Dashboard},
    {path:'products',component:Productcomponent}
];
