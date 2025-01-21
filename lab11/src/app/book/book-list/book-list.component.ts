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
export class BookListComponent implements OnInit {
  books?: Book[];
  currentPage: number = 1;
  booksPerPage: number = 3;
  totalPages: number = 1;

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.bookService.getBooks().subscribe(res => {
      this.books = res!;
      this.totalPages = Math.ceil(this.books.length / this.booksPerPage);
    });
  }

  deleteBook(id: string): void {
    this.bookService.deleteBook(id).subscribe(() => {
      this.bookService.getBooks().subscribe(res => {
        this.books = res!;
        this.totalPages = Math.ceil(this.books.length / this.booksPerPage);
      });
    });
  }

  getPaginatedBooks(): Book[] {
    const startIndex = (this.currentPage - 1) * this.booksPerPage;
    const endIndex = startIndex + this.booksPerPage;
    return this.books?.slice(startIndex, endIndex) || [];
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
}