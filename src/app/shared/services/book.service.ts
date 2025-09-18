import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Book } from '../../core/models/books';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  book!: Book;
  
  constructor(private http: HttpClient) {

  }



  getBookByID(bookID: string): Observable<Book> {
    return this.http.get<Book>(`http://localhost:3000/books/${bookID}`);
  
  }

  UpdateBook(book: Book, bookId: string) {
    
    return this.http.put(`http://localhost:3000/books/${bookId}`, book);
    
    
  }
  deleteBookById(bookId: string): Observable<void> {
    return this.http.delete<void>(`http://localhost:3000/books/${bookId}`);
  }
  addBook(book: Book): Observable<Book> {
    return this.http.post<Book>('http://localhost:3000/books', book);
  }
  fetchBooks(): Observable<Book[]> {
    return this.http.get<Book[]>('http://localhost:3000/books');
  }
}