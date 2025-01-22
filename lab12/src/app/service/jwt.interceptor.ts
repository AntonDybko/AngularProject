import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError, map, Observable, throwError } from "rxjs";
import { AuthService } from "./auth.service";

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
      const authReq = this.addTokenHeader(request, token);
      
      return next.handle(authReq).pipe(
        map((res) => {

          return res;
        }),
        catchError((error) => {
          if ((error.status === 401)) {
            this.authService.logout();
          } 

          return throwError(() => error);
        })
      );
    } 
    
    return next.handle(request);
    
  }

  private addTokenHeader(request: HttpRequest<unknown>, token: string): HttpRequest<unknown> {
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  private shouldSkipAuthHeader(request: HttpRequest<unknown>): boolean {
    if (request.url.includes('/tokens')) {
      return true;
    }
    
    return false;
  }
}