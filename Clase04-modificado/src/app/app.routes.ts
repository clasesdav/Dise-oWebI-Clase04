import { Routes } from '@angular/router';
import { InicioPage } from './pages/inicio-page/inicio-page';
import { AcercaDePage } from './pages/acerca-de-page/acerca-de-page';

export const routes: Routes = [
    {path:'inicio',component:InicioPage},
    {path:'acercade',component:AcercaDePage},

    {path:'**',component:InicioPage},
];
