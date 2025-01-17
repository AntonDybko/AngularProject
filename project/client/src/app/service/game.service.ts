import { HttpClient } from "@angular/common/http";
import { Injectable, OnInit } from "@angular/core";
import { ToastrService } from "ngx-toastr";
import { GameResponse } from "./dto/response/game.response.dto";
import { catchError, map, Observable, of } from "rxjs";
import { StandardizedResponse } from "./dto/response/standard.response";
import { CreateGameRequest } from "./dto/request/game/create.game.request.dto";
import { Game } from "../module/game.module";
import { UpdateGameRequest } from "./dto/request/game/update.game.request.dto";
import { FilterRequestDto } from "./dto/request/game/filter.request.dto";
import { SortRequestDto } from "./dto/request/game/sort.request.dto";

@Injectable({
  providedIn: 'root',
})
export class GameService implements OnInit { //import :/
  private apiUrl = 'http://localhost:8080/api/games';
  private games!: GameResponse[];

  public constructor(
        private httpClient: HttpClient,
        private toastr: ToastrService
  ) {}

  public ngOnInit(): void {
    this.fetchGames();
  }

  public filter(request: FilterRequestDto): GameResponse[] {
    const filteredGames = this.games.filter( (game) => {
      return game.title.includes(request.title!) &&
        game.author == request.author &&
        game.price > request.minPrice! &&
        game.publishingDate > new Date(request.minPublishingDate!) && 
        game.publishingDate < new Date(request.maxPublishingDate!)
    });
    return filteredGames;
  }

  public sort(request: SortRequestDto): GameResponse[] {
    const filteredGames = this.games.sort( (game1, game2) => {
      return game1.author > game2.author ? 1 : -1;
      //https://stackoverflow.com/questions/6913512/how-to-sort-an-array-of-objects-by-multiple-fields
    });
    return filteredGames;
  }

  public getGames(): GameResponse[] {
    return this.games
  }

  public fetchGames(): Observable<GameResponse[] | null> {
    return this.httpClient.get<StandardizedResponse<GameResponse[]>>(`${this.apiUrl}`)
      .pipe(
        map((response) => {
          this.games = response.data;

          return response.data;
        }),
        catchError((error) => {
          if(error.error) {
            this.toastr.error(error.error.errorMessage, "Status " + error.error.status);
          }
            
          return of(null);
        })
      );
      //check it
  }

  public getGame(id: string): Observable<Game | null> {
    return this.httpClient.get<StandardizedResponse<Game>>(`${this.apiUrl}/${id}`)
      .pipe(
        map((response) => {
          return response.data;
        }),
        catchError((error) => {
          if(error.error) {
            this.toastr.error(error.error.errorMessage, "Status " + error.error.status);
          }
            
          return of(null);
        })
      );
  }

  public createGame(request: CreateGameRequest): Observable<number | null> {
    return this.httpClient.post<StandardizedResponse<number>>(`${this.apiUrl}`, request)
      .pipe(
        map((response) => {
          this.toastr.success(response.message, `Status ${response.status}`, { timeOut: 2000} );
          
          return response.data;
        }),
        catchError((error) => {
          if(error.error) {
            this.toastr.error(error.error.errorMessage, "Status " + error.error.status);
          }
            
          return of(null);
        })
      );
  }

  public updateGame(request: UpdateGameRequest, id: string): Observable<number | null> {
    console.log(request);

    return this.httpClient.put<StandardizedResponse<number>>(`${this.apiUrl}/${id}`, request)
      .pipe(
        map((response) => {
          this.toastr.success(response.message, `Status ${response.status}`, { timeOut: 2000} );
          
          return response.data;
        }),
        catchError((error) => {
          if(error.error) {
            this.toastr.error(error.error.errorMessage, "Status " + error.error.status);
          }
            
          return of(null);
        })
      );
  }

  public deleteGameEvent(eventId: string): Observable<boolean | null> {
    return this.httpClient.delete<void>(`${this.apiUrl}/events/${eventId}`)
      .pipe(
        map(() => {
          this.toastr.success('Event deleted successfully.', 'Status 204', { timeOut: 2000 });

          return null;
        }),
        catchError((error) => {
          if(error.error) {
            this.toastr.error(error.error.errorMessage, "Status " + error.error.status);
          }
            
          return of(false);
        })
      );
  }

  public deleteGame(gameId: string): Observable<boolean | null> {
    return this.httpClient.delete<void>(`${this.apiUrl}/${gameId}`)
      .pipe(
        map(() => {
          this.toastr.success('Game deleted successfully.', 'Status 204', { timeOut: 2000 });

          return null;
        }),
        catchError((error) => {
          if(error.error) {
            this.toastr.error(error.error.errorMessage, "Status " + error.error.status);
          }
            
          return of(false);
        })
      );
  }

  public getEmptyGame(): Game {
    return {
      id: '',
      title: '',
      author: '',
      price: 0,
      publishingDate: '1999-01-01',
      events: []
    };
  }
}