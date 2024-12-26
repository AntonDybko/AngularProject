import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Book } from '../../module/book.module';
import { BookService } from '../../service/book.service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss'
})
export class BookListComponent implements OnInit{
  books?: Book[];

  constructor(private bookService: BookService){}

  ngOnInit(): void {
    this.books = this.bookService.getBooks();
  }

  deleteBook(id: string): void {
    this.bookService.deleteBook(id);
    this.books = this.bookService.getBooks();
  }
}
