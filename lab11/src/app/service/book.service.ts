import { Injectable } from "@angular/core";
import { BehaviorSubject, catchError, map, Observable, of } from "rxjs";
import { Book } from "../module/book.module";
import { ToastrService } from 'ngx-toastr';
import { HttpClient } from "@angular/common/http";
import { BookInfoResponseDto } from "./dto/book.info.response.dto";
import { UpdateBookRequestDto } from "./dto/update.book.request.dto";
import { AddBookRequestDto } from "./dto/add.book.request.dto";


@Injectable({
    providedIn: 'root'
})
export class BookService {
    //private readonly localStorageKey = 'books';
    private apiUrl = "http://localhost:3000"
    private emptyBook: Book = {
        id: "",
        title: "",
        author: ""
    }
    //private books: BehaviorSubject<Book[]>;

    constructor(
        private httpClient: HttpClient,
        private toastr: ToastrService
    ) {
        // const storedBooks = this.getBooksFromLocalStorage();
        // this.books = new BehaviorSubject<Book[]>(storedBooks);
    }

    // private getBooksFromLocalStorage(): Book[] {
    //     const booksJson = localStorage.getItem(this.localStorageKey);
    //     return booksJson ? JSON.parse(booksJson) : [];
    // }

    // private saveBooksToLocalStorage(books: Book[]): void {
    //     localStorage.setItem(this.localStorageKey, JSON.stringify(books));
    // }

    // private updateBooks(books: Book[]): void {
    //     this.books.next(books);
    //     this.saveBooksToLocalStorage(books);
    // }

    // getBooks(): Book[] {
    
    //     return this.books.value;
    // }
    getBooks(): Observable<BookInfoResponseDto[] | null> {
        return this.httpClient.get<BookInfoResponseDto[]>(`${this.apiUrl}/books`)
        .pipe(
            map(response => {
                console.log("list: ", response)
                return response;
            }),
            catchError((error) => {
                if(error.error) {
                    this.toastr.error(error.error, "Status " + error.status);
                }
                return of(null);
            })
        )
    }

    // getBook(id: string): Book {
    //     return this.books.value
    //         .find(book => id === book.id) ?? this.emptyBook;
    // }
    getBook(id: string): Observable<BookInfoResponseDto | null> {
        return this.httpClient.get<BookInfoResponseDto>(`${this.apiUrl}/books/${id}`)
        .pipe(
            map(response => {
                console.log("WRONG", response)
                return response;
            }),
            catchError((error) => {
                this.toastr.error(error.error, "Status " + error.status);
                return of(null);
            })
        )
    }

    getEmptyBook(): Book {
        return this.emptyBook;
    }

    // deleteBook(id: string): void {
    //     const updatedBooks = this.books.value.filter(book => book.id !== id);
    //     this.updateBooks(updatedBooks);
    // }
    deleteBook(id: string): Observable<boolean | null> {
        return this.httpClient.delete<BookInfoResponseDto>(`${this.apiUrl}/books/${id}`)
        .pipe(
            map((res) => {
                console.log(res)
                return true;
            }),
            catchError((error) => {
                this.toastr.error(error.error, "Status " + error.status);
                return of(null);
            })
        )
    }

    // updateBook(updatedBook: Book): void {
    //     const updatedBooks = this.books.value.map(book =>
    //         book.id === updatedBook.id ? updatedBook : book
    //     );
    //     this.updateBooks(updatedBooks);
    // }
    updateBook(id: string, request: UpdateBookRequestDto): Observable<BookInfoResponseDto | null> {
        return this.httpClient.put<BookInfoResponseDto>(`${this.apiUrl}/books/${id}`, request)
        .pipe(
            map(response => {
                return response;
            }),
            catchError((error) => {
                this.toastr.error(error.error, "Status " + error.status);
                return of(null);
            })
        )
    }

    // addBook(newBook: Book): void {
    //     this.books.value.push(newBook);
    //     console.log(newBook)
    //     this.updateBooks(this.books.value);
    // }
    addBook(request: AddBookRequestDto): Observable<BookInfoResponseDto | null> {
        return this.httpClient.post<BookInfoResponseDto>(`${this.apiUrl}/books`, request)
        .pipe(
            map(response => {
                return response;
            }),
            catchError((error) => {
                this.toastr.error(error.error, "Status " + error.status);
                return of(null);
            })
        )
    }
}