import { Component, Input, OnInit } from '@angular/core';
import { Book } from '../../module/book.module';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookService } from '../../service/book.service';
import { v4 as uuidv4 } from 'uuid';
import { ActivatedRoute, Router, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './book-form.component.html',
  styleUrl: './book-form.component.scss'
})
export class BookFormComponent implements OnInit {
  id?: string;
  books!: Book[];
  bookForm!: FormGroup<{
    title: FormControl<string | null>;
    author: FormControl<string | null>;
  }>
  book!: Book;
  constructor(
    private route: ActivatedRoute, 
    private router: Router,
    private formBuilder: FormBuilder, 
    private bookService: BookService
  ){}

  ngOnInit(): void {
    this.route.paramMap.subscribe((res) => {
      this.id = res.get('id') ?? undefined;
    });
    if (this.id) {
      this.book = this.bookService.getBook(this.id);
      if(this.book.id === ""){
        this.router.navigate(['/not-found'])
      }
    } else {
      this.book = this.bookService.getEmptyBook();
    }
    this.books = this.bookService.getBooks();
    this.bookForm = this.formBuilder.group({
      title: [this.book.title, [Validators.required, Validators.minLength(3)]],
      author: [this.book.author, [Validators.required, Validators.minLength(3)]]
    })
  }

  onSubmit(){
    if(this.bookForm.valid){
      const value = this.bookForm.value;
      if (this.id) {
        this.bookService.updateBook({
          id: this.book.id,
          title: value.title ?? '',
          author: value.author ?? ''
        })
      } else {
        this.bookService.addBook({
          id: uuidv4(),
          title: value.title ?? '',
          author: value.author ?? ''
        })
      }
      this.router.navigate(['/book/list'])
    }
  }
}
