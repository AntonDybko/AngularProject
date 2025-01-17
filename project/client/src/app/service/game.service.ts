import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ToastrService } from "ngx-toastr";
import { GameResponse } from "./dto/response/game.response.dto";
import { catchError, map, Observable, of } from "rxjs";
import { StandardizedResponse } from "./dto/response/standard.response";
import { CreateGameRequestDto } from "./dto/request/game/create.game.request.dto";
import { Game } from "../module/game.module";
import { UpdateGameRequestDto } from "./dto/request/game/update.game.request.dto";
import { FilterRequestDto } from "./dto/request/game/filter.request.dto";
import { SortRequestDto } from "./dto/request/game/sort.request.dto";
import { FilterAndSortRequestDto } from "./dto/request/game/filter.sort.request.dto";
import { environment } from "../../environmens/environment";

@Injectable({
  providedIn: 'root',
})
export class GameService {
  private apiUrl = `${environment.apiUrl}/api/games`;
  private games: GameResponse[] | null = null;

  public constructor(
        private httpClient: HttpClient,
        private toastr: ToastrService
  ) {
    this.fetchGames();
  }

  public applyFilterAndSort(request: FilterAndSortRequestDto): GameResponse[] | null {
    const filteredGames = this.filter(request.filterRequest);
  
    if (filteredGames && filteredGames.length > 0) {
      return this.sort(request.sortRequest, filteredGames);
    }

    return filteredGames;
  }
  
  public filter(request: FilterRequestDto): GameResponse[] | null {
    if (!this.games) return null;
    const filteredGames = this.games.filter((game) => this.isGameMatchingFilter(game, request));

    return filteredGames.length > 0 ? filteredGames : null;
  }

  public sort(request: SortRequestDto, games: GameResponse[]): GameResponse[] | null {
    const fields = Object.keys(request) as (keyof SortRequestDto)[];
    const filteredGames = games.sort((game1, game2) => {
      for (const field of fields) {
        const sortOrder = request[field];
        if (sortOrder) {
          const field1 = game1[field];
          const field2 = game2[field];

          return this.compare(field, field1, field2);
        }
      }

      return 0;
    });

    return filteredGames;
  }

  public getAuthors(games: GameResponse[] | null): string[] | null {
    if (!games) return null;
    const authors = games.map((g) => g.author);
    
    return [...new Set(authors)];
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

  public createGame(request: CreateGameRequestDto): Observable<number | null> {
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

  public updateGame(request: UpdateGameRequestDto, id: string): Observable<number | null> {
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

  private isGameMatchingFilter(game: GameResponse, request: FilterRequestDto): boolean {
    return this.matchesTitle(game, request.title) &&
          this.isRecent(game, request.onlyRecent) &&
          this.matchesAuthor(game, request.author) &&
          this.matchesMinPrice(game, request.minPrice);
  }

  private matchesTitle(game: GameResponse, title: string | null): boolean {
    if (title) {
      return game.title.toLowerCase().includes(title.toLowerCase());
    }

    return true;
  } 

  private isRecent(game: GameResponse, onlyRecent: boolean | null): boolean {
    if (onlyRecent) {
      const oneYearAgo = new Date();
      oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

      return new Date(game.publishingDate) >= oneYearAgo;
    }

    return true;
  }

  private matchesAuthor(game: GameResponse, author: string | null): boolean {
    if (author) {
      return game.author.toLowerCase() === author.toLowerCase();
    }

    return true;
  }

  private matchesMinPrice(game: GameResponse, minPrice: number | null): boolean {
    if (minPrice !== null) {
      return game.price >= minPrice;
    }
    
    return true;
  }

  private compare(
    field: string, 
    field1: string | number | Date, 
    field2: string | number | Date, 
  ): number {
    if (field === 'publishingDate') {
      return field1 > field2 ? -1 : 1;
    }

    return field1 > field2 ? 1 : -1;

  }
}