import { Routes } from '@angular/router';
import { ListBooksComponent }   from './components/books/list-books/list-books.component';
import { AddBookComponent }     from './components/books/add-book/add-book.component';
import { EditBookComponent }    from './components/books/edit-book/edit-book.component';
import { BookDetailComponent }  from './components/books/book-detail/book-detail.component';
import { ListAuthorsComponent } from './components/authors/list-authors/list-authors.component';
import { AddAuthorComponent }   from './components/authors/add-author/add-author.component';
import { UpdateAuthorComponent } from './components/authors/update-author/update-author.component';

export const routes: Routes = [
  { path: '',              redirectTo: 'livres', pathMatch: 'full' },
  { path: 'livres',       component: ListBooksComponent },
  { path: 'livres/ajouter', component: AddBookComponent },
  { path: 'livres/edit/:id', component: EditBookComponent },
  { path: 'livres/:id',   component: BookDetailComponent },
  { path: 'auteurs',      component: ListAuthorsComponent },
  { path: 'auteurs/ajouter', component: AddAuthorComponent },
  { path: 'auteurs/edit/:id', component: UpdateAuthorComponent },
];
