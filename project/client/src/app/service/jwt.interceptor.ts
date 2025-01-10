import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError, map, Observable, switchMap, throwError } from "rxjs";
import { AuthService } from "./auth.service";

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService){}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> 
  {
    if (this.shouldSkipAuthHeader(request)) {
      return next.handle(request);
    }

    let token = this.authService.getAccessToken();
    if (token) {
      this.authService.refreshAccessToken()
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
    } else {
      return next.handle(request);
    }
  }

  private handleError(request: HttpRequest<any>, next: HttpHandler) {
    return this.authService.refreshAccessToken().pipe(
      switchMap((response: any) => {
        return next.handle(this.addTokenHeader(request, response.accessToken));
      }),
      // catchError((err) => {
      //   console.log(err)
      //   if(err.status === 401) {
      //     console.log("help me boss")
      //     this.authService.signOut();
      //   }
      //   return throwError(() => err);
      // })
    );
  }

  private addTokenHeader(request: HttpRequest<any>, token: string) {
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  private shouldSkipAuthHeader(request: HttpRequest<any>): boolean {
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