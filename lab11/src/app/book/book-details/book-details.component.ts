import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BookService } from '../../service/book.service';
import { BookInfoResponseDto } from '../../service/dto/book.info.response.dto';

@Component({
  selector: 'app-book-details',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './book-details.component.html',
  styleUrl: './book-details.component.scss'
})
export class BookDetailsComponent implements OnInit {
  id?: string;
  book?: BookInfoResponseDto;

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
      this.bookService.getBook(this.id).subscribe((res) => {
        this.book = res!;
      })
      if(this.book?.id === ""){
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
