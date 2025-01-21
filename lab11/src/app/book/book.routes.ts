import {  Routes } from '@angular/router';
import { BookListComponent } from './book-list/book-list.component';
import { BookFormComponent } from './book-form/book-form.component';
import { BookDetailsComponent } from './book-details/book-details.component';
import { MenuComponent } from './menu/menu.component';

export const BOOK_ROUTES: Routes = [
  { path: '', component: MenuComponent },
  { path: 'list', component: BookListComponent },
  { path: 'form/:id', component: BookFormComponent },
  { path: 'form', component: BookFormComponent },
  { path: 'details/:id', component: BookDetailsComponent },
];