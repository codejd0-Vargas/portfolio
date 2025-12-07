import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Project } from './project/project';
import { Contact } from './contact/contact';

export const routes: Routes = [
    {path : '' ,component : Home},
    {path : 'about', component : About},
    {path : 'project', component : Project},
    {path : 'contact', component: Contact},
    { path: '**', redirectTo: '', pathMatch: 'full' }
];
