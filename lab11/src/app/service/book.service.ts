import { Injectable } from "@angular/core";
import { map, Observable } from "rxjs";
import { Book } from "../module/book.module";
import { HttpClient } from "@angular/common/http";
import { BookInfoResponseDto } from "./dto/book.info.response.dto";
import { UpdateBookRequestDto } from "./dto/update.book.request.dto";
import { AddBookRequestDto } from "./dto/add.book.request.dto";


@Injectable({
    providedIn: 'root'
})
export class BookService {
    private apiUrl = "http://localhost:3000"
    private emptyBook: Book = {
        id: "",
        title: "",
        author: ""
    }

    constructor(
        private httpClient: HttpClient,
    ) {}

    getBooks(): Observable<BookInfoResponseDto[] | null> {
        return this.httpClient.get<BookInfoResponseDto[]>(`${this.apiUrl}/books`)
        .pipe(
            map(response => {
                return response;
            }),
        )
    }

    getBook(id: string): Observable<BookInfoResponseDto | null> {
        return this.httpClient.get<BookInfoResponseDto>(`${this.apiUrl}/books/${id}`)
        .pipe(
            map(response => {
                return response;
            }),
        )
    }

    getEmptyBook(): Book {
        return this.emptyBook;
    }

    deleteBook(id: string): Observable<boolean | null> {
        return this.httpClient.delete<BookInfoResponseDto>(`${this.apiUrl}/books/${id}`)
        .pipe(
            map((res) => {
                return true;
            }),
        )
    }

    updateBook(id: string, request: UpdateBookRequestDto): Observable<BookInfoResponseDto | null> {
        return this.httpClient.put<BookInfoResponseDto>(`${this.apiUrl}/books/${id}`, request)
        .pipe(
            map(response => {
                return response;
            }),
        )
    }

    addBook(request: AddBookRequestDto): Observable<BookInfoResponseDto | null> {
        return this.httpClient.post<BookInfoResponseDto>(`${this.apiUrl}/books`, request)
        .pipe(
            map(response => {
                return response;
            }),
        )
    }
}