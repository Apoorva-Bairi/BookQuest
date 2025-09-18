import { Routes } from '@angular/router';
import { AddBookComponent } from './features/add-book/add-book.component';
import { ListBooksComponent } from './features/list-books/list-books.component';
import { UpdateBookComponent } from './features/update-book/update-book.component';


export const routes: Routes = [{
    path: '', redirectTo: 'list-books', pathMatch: 'full'
},{
    path: 'add-book', component: AddBookComponent
},
{
    path: 'list-books', component: ListBooksComponent
}, {
    path: 'update-book/:id', component: UpdateBookComponent
}];

