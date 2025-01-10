import { Component, Input, OnInit } from '@angular/core';
import { Book } from '../../module/book.module';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookService } from '../../service/book.service';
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
  //chyba subject trzeba zrobic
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
      this.bookService.getBook(this.id).subscribe(res => {
        console.log("edit book:", res)
        this.book = res!;
      })
      if(this.book.id === ""){
        this.router.navigate(['/not-found'])
      }
    } else {
      this.book = this.bookService.getEmptyBook();
    }
    this.bookService.getBooks().subscribe(res => {
      this.books = res!;
    })
    this.bookForm = this.formBuilder.group({
      title: [this.book.title, [Validators.required, Validators.minLength(3)]],
      author: [this.book.author, [Validators.required, Validators.minLength(3)]]
    })
  }

  onSubmit(){
    if(this.bookForm.valid){
      const value = this.bookForm.value;
      if (this.id) {
        this.bookService.updateBook(this.book.id, {
          title: value.title ?? '',
          author: value.author ?? ''
        })
      } else {
        this.bookService.addBook({
          title: value.title ?? '',
          author: value.author ?? ''
        })
      }
      this.router.navigate(['/list'])
    }
  }
}
