import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  { path: 'book', loadChildren: () => import('./book/book.routes').then(m => m.BOOK_ROUTES) },
  { path: 'info', loadChildren: () => import('./info/info.routes').then(m => m.INFO_ROUTES) },
  { path: '', component: HomeComponent },
  { path: '**', component: PageNotFoundComponent }
];
