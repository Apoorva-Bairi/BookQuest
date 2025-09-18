import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { BookService } from '../../shared/services/book.service';
import { Book } from '../../core/models/books';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-book.component.html',
  styleUrl: './add-book.component.css'
})
export class AddBookComponent {
  bookForm: FormGroup;

  constructor(private fb: FormBuilder, private bookService: BookService,private router:Router) {
    this.bookForm = this.fb.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      genre: ['', Validators.required],
      publishedYear: [null, [Validators.required, Validators.min(1900)]],
      rating: [null, [Validators.required, Validators.min(0), Validators.max(5)]],
      available: [true, Validators.required]
    });
  }

  onSubmit() {
    if (this.bookForm.valid) {
      let book: Book = {
   
        ...this.bookForm.value
      }
      this.bookService.addBook(book).subscribe((res:any) => {
        alert('Book added successfully:');
        this.router.navigate(['list-books'])

      });
      console.log(this.bookForm.value);
    }
  }
}
