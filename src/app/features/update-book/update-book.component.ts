import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { BookService } from '../../shared/services/book.service';

import { Book } from './../../core/models/books';

@Component({
  selector: 'app-update-book',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './update-book.component.html',
  styleUrls: ['./update-book.component.css'],
})
export class UpdateBookComponent implements OnInit {
  updateBookForm!: FormGroup;
  bookId!: string;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router,
    private bookService: BookService
  ) {}

  ngOnInit(): void {
    this.bookId = this.route.snapshot.paramMap.get('id')+"" || '';
    console.log("Book ID:", this.bookId);
    this.updateBookForm = this.fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      genre: ['', Validators.required],
      publishedYear: [null, [Validators.required, Validators.min(1900)]],
      rating: [null, [Validators.required, Validators.min(0), Validators.max(5)]],
      available: [true, Validators.required]
    });

    this.bookService.getBookByID(this.bookId).subscribe((book: Book) => {
      if (book) {
        this.updateBookForm.patchValue(book);
      }
    });
  }
    
  onUpdate() {
    if (this.updateBookForm.valid) {
      const updatedBook: Book = {
        id: this.bookId,
        ...this.updateBookForm.value
      };
      this.bookService.UpdateBook(updatedBook, this.bookId).subscribe(() => {
        alert(`Book With Id:${this.bookId} Updated Successfully : `);
        this.router.navigate(['/list-books']);

      });
    }
  }

  goBack() {
    this.router.navigate(['/list-books']);
  }
}
