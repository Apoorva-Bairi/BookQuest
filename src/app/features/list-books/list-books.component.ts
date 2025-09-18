import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BookService } from '../../shared/services/book.service';
import { Book } from '../../core/models/books';

@Component({
  selector: 'app-list-books',
  standalone: true,
  imports: [CommonModule, HttpClientModule, RouterLink, RouterLinkActive],
templateUrl: './list-books.component.html',
  styleUrl: './list-books.component.css'
})
export class ListBooksComponent implements OnInit {
  books: Book[]=[];

  constructor(private http: HttpClient,private bookService: BookService) { }

  ngOnInit(): void {
    this.bookService.fetchBooks().subscribe((books: Book[]) => {
      this.books = books;

    });
  }
  deleteBookById(bookid: string): void {
    
    this.bookService.deleteBookById(bookid).subscribe(() => {
      alert(`Book with ID: ${bookid} deleted successfully.`);
      this.books = this.books.filter(book => book.id !== bookid);
    }, error => {
      console.error('Error deleting book:', error);
      alert('Failed to delete the book. Please try again later.');
    });
  }
}
