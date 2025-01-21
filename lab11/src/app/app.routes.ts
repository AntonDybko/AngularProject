import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';

export const routes: Routes = [
  { path: '', loadChildren: () => import('./book/book.routes').then(m => m.BOOK_ROUTES) },
  { path: '**', component: PageNotFoundComponent }
];