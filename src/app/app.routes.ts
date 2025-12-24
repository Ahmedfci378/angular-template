import { Routes } from '@angular/router';
import { About } from './about/about/about';
import { Collections } from './collections/collections/collections';
import { Contacts } from './contacts/contacts/contacts';
import { Home } from './home/home/home';
import { Notfount } from './notfound/notfount/notfount';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},

    {path:'about',component:About},
   {path:'collections',component:Collections},
    {path:'contact',component:Contacts},
     {path:'**',component:Notfount}
];
