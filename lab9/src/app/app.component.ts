import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { interval, Observable, map, take, toArray, of, zipAll, ObservableInput, zip, timer, delay, forkJoin } from 'rxjs';
import { Adult } from './module/adult.module';
import { Child } from './module/child.module';
import { User } from './module/user.module';
import { UserFormComponent } from './user-form/user-form.component';
import { NavbarComponent } from './navbar/navbar.component';
import { AlertComponent } from './alert/alert.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserFormComponent, NavbarComponent, AlertComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'lab9';

  // zad1
  // ngOnInit(): void {
  //   this.functionPipe();
  // }

  // protected functionPipe(): void {
  //   interval(1000)
  //   .pipe(
  //     map(x => {
  //       let y = Math.floor(Math.random() * 100) + 1;
  //       console.log(y);
  //       return y;
  //     }),
  //     take(5),
  //     toArray(),
  //     map(x => console.log(x))
  //   )
  //   .subscribe();
  // }

  //--------------------------------------------
  // zad2
  // protected randomNum = (): number =>{
  //   return (Math.floor(Math.random() * 3) + 1)*1000;
  // }

  // protected getUser = (): Observable<Adult[]> => {
  //   return of([
  //     {
  //       id: 1,
  //       name: "asd",
  //       surname: "asd",
  //       profession: "asd"
  //     },
  //     {
  //       id: 2,
  //       name: "asd2",
  //       surname: "asd2",
  //       profession: "asd2"
  //     }
  //   ]).pipe(delay(this.randomNum()));
  // }

  // protected getChild = (): Observable<Child[]> => {
  //   return of([
  //     {
  //       id: 3,
  //       name: "asd",
  //       surname: "asd"
  //     },
  //     {
  //       id: 4,
  //       name: "asd2",
  //       surname: "asd2"
  //     }
  //   ]).pipe(delay(this.randomNum()));
  // }

  // protected functionPipe(): void {
  //   forkJoin({
  //     children: this.getChild(), 
  //     adults: this.getUser()}
  //   ).subscribe(({adults, children}) => {
  //     const users: User[] = [
  //       ...adults.map(({ id, name, surname }) => ({ id, name, surname })),
  //       ...children.map(({ id, name, surname }) => ({ id, name, surname })),
  //     ];
  //     console.log(users);
  //   });
  // }

  // ngOnInit(): void {
  //   this.functionPipe();
  // }

  //--------------------------------------------
  // zad3
}
