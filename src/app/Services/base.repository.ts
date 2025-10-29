import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root' // Ensures it's available globally
})
export class BaseRepository {
  private baseUrl = 'https://localhost:44392/api';
 

  constructor(private http: HttpClient) {}

request<T>(endpoint: string, method: 'GET' | 'POST' | 'PUT' | 'DELETE', body?: any): Observable<T> {
    const url = `${this.baseUrl}/${endpoint}`;

    let request$: Observable<T>;
    switch (method) {
      case 'GET':
        request$ = this.http.get<T>(url);
        break;
      case 'POST':
        request$ = this.http.post<T>(url, body);
        break;
      case 'PUT':
        request$ = this.http.put<T>(url, body);
        break;
      case 'DELETE':
        request$ = this.http.delete<T>(url);
        break;
      default:
        throw new Error('Invalid HTTP method');
    }
return request$.pipe(catchError(this.handleError));
  }
  
  private handleError(error: any): Observable<never> {
    console.error('API Error:', error);
    return throwError(() => new Error('Something went wrong with the API.'));
  }
}
