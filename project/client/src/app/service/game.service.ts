import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ToastrService } from "ngx-toastr";
import { GameResponse } from "./dto/response/game.response.dto";
import { catchError, map, Observable, of } from "rxjs";
import { StandardizedResponse } from "./dto/response/standard.response";
import { CreateGameRequest } from "./dto/request/game/create.game.request.dto";
import { Game } from "../module/game.module";
import { UpdateGameRequest } from "./dto/request/game/update.game.request.dto";

@Injectable({
  providedIn: 'root',
})
export class GameService {
  private apiUrl = 'http://localhost:8080/api/games';

  public constructor(
        private httpClient: HttpClient,
        private toastr: ToastrService
  ) {}

  public getGames(): Observable<GameResponse[] | null> {
    return this.httpClient.get<StandardizedResponse<GameResponse[]>>(`${this.apiUrl}`)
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
          console.log("hlelo");
          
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
}