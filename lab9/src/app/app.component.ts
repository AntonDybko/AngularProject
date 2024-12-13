import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { interval, Observable, map, take, toArray, of, zipAll, ObservableInput, zip } from 'rxjs';
import { Adult } from './module/adult.module';
import { Child } from './module/child.module';
import { User } from './module/user.module';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit{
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

  // zad2
  protected randomNum = (): number =>{
    return Math.floor(Math.random() * 3) + 1;
  }

  protected getUser = interval(this.randomNum())
    .pipe(
      map((): Adult[] => {
        return [
          {
            id: 1,
            name: "asd",
            surname: "asd",
            profession: "asd"
          },
          {
            id: 2,
            name: "asd2",
            surname: "asd2",
            profession: "asd2"
          }
        ]
      })
    )

  protected getChild = interval(this.randomNum())
    .pipe(
      map((): Child[] => {
        return [
          {
            id: 3,
            name: "asd",
            surname: "asd"
          },
          {
            id: 4,
            name: "asd2",
            surname: "asd2"
          }
        ]
      })
    );

  protected functionPipe(): void {
    zip(this.getChild, this.getUser).pipe(
      map(x => x.map(u => u as User[])),
      toArray()
      // map(x => x as ObservableInput<User[]>),
      // zipAll()
    ).subscribe(res => console.log(res));
  }

  ngOnInit(): void {
    this.functionPipe();
  }

}
