import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError, map, Observable, switchMap, throwError } from "rxjs";
import { AuthService } from "./auth.service";
import { JwtAuthenticationResponse } from "./dto/response/jwt.response.dto";

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  public constructor(private authService: AuthService){}

  public intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> 
  {
    if (this.shouldSkipAuthHeader(request)) {
      return next.handle(request);
    }

    const token = this.authService.getAccessToken();
    if (token) {
      this.authService.refreshAccessToken();
      const authReq = this.addTokenHeader(request, token);
      
      return next.handle(authReq).pipe(
        map((res) => {

          return res;
        }),
        catchError((error) => {
          if ((error.status === 401)) {
            return this.handleError(request, next);
          } 

          return throwError(() => error);
        })
      );
    } 
    
    return next.handle(request);
    
  }

  private handleError(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return this.authService.refreshAccessToken().pipe(
      switchMap((response: JwtAuthenticationResponse | null) => {
        if(response == null) {
          this.authService.clearStorage();
        }

        return next.handle(this.addTokenHeader(request, response!.accessToken));
      })
    );
  }

  private addTokenHeader(request: HttpRequest<unknown>, token: string): HttpRequest<unknown> {
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  private shouldSkipAuthHeader(request: HttpRequest<unknown>): boolean {
    if (request.url.includes('/refresh')) {
      return true;
    }
    if (request.url.includes('/signin')) {
      return true;
    }
    if (request.url.includes('/signup')) {
      return true;
    }
    
    return false;
  }
}