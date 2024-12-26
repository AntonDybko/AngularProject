import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { Book } from "../module/book.module";


@Injectable({
    providedIn: 'root'
})
export class BookService {
    private readonly localStorageKey = 'books';
    private emptyBook: Book = {
        id: "",
        title: "",
        author: ""
    }
    private books: BehaviorSubject<Book[]>;

    constructor() {
        const storedBooks = this.getBooksFromLocalStorage();
        this.books = new BehaviorSubject<Book[]>(storedBooks);
    }

    private getBooksFromLocalStorage(): Book[] {
        const booksJson = localStorage.getItem(this.localStorageKey);
        return booksJson ? JSON.parse(booksJson) : [];
    }

    private saveBooksToLocalStorage(books: Book[]): void {
        localStorage.setItem(this.localStorageKey, JSON.stringify(books));
    }

    private updateBooks(books: Book[]): void {
        this.books.next(books);
        this.saveBooksToLocalStorage(books);
    }

    getBooks(): Book[] {
        return this.books.value;
    }

    getBook(id: string): Book {
        return this.books.value
            .find(book => id === book.id) ?? this.emptyBook;
    }

    getEmptyBook(): Book {
        return this.emptyBook;
    }

    deleteBook(id: string): void {
        const updatedBooks = this.books.value.filter(book => book.id !== id);
        this.updateBooks(updatedBooks);
    }

    updateBook(updatedBook: Book): void {
        const updatedBooks = this.books.value.map(book =>
            book.id === updatedBook.id ? updatedBook : book
        );
        this.updateBooks(updatedBooks);
    }

    addBook(newBook: Book): void {
        this.books.value.push(newBook);
        console.log(newBook)
        this.updateBooks(this.books.value);
    }
}