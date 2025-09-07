import { RouterModule, Routes } from '@angular/router';
import { NavComponent } from './Components/nav/nav.component';
import { DataBindingComponent } from './Components/data-binding/data-binding.component';
import { NgclassComponent } from './Components/ngclass/ngclass.component';

export const routes: Routes = [

    {
        path: '',
        redirectTo: '',
        pathMatch : 'full'
    },

    {
        path:'nav',
        component:NavComponent

    },
    {
        path:'dataBinding',
        component: DataBindingComponent
    },
    {
        path: 'ngClass', component: NgclassComponent
    }
];

imports:[RouterModule]
