import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Book } from '../../module/book.module';
import { BookService } from '../../service/book.service';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './book-details.component.html',
  styleUrl: './book-details.component.scss'
})
export class BookDetailsComponent implements OnInit {
  id?: string;
  book!: Book;

  constructor(
    private route: ActivatedRoute, 
    private router: Router,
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
      console.log(this.id, typeof this.id)
    }
  }

  deleteBook(id: string): void {
    this.bookService.deleteBook(id);
    this.router.navigate(['/book/list'])
  }
}
