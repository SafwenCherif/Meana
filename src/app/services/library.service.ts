import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LibraryService {
  private base = `${environment.apiUrl}/${environment.prefix}`;

  constructor(private http: HttpClient) {}

 
  getAllAuthors(): Observable<any> {
    return this.http.get<any>(`${this.base}/authors`);
  }
  getAuthorById(id: string): Observable<any> {
    return this.http.get<any>(`${this.base}/authors/${id}`);
  }
  createAuthor(data: any): Observable<any> {
    return this.http.post<any>(`${this.base}/authors`, data);
  }
  updateAuthor(id: string, data: any): Observable<any> {
    return this.http.put<any>(`${this.base}/authors/${id}`, data);
  }
  deleteAuthor(id: string): Observable<any> {
    return this.http.delete<any>(`${this.base}/authors/${id}`);
  }

 
  getAllBooks(title?: string, authorId?: string): Observable<any> {
    let params: any = {};
    if (title)    params['title']    = title;
    if (authorId) params['authorId'] = authorId;
    return this.http.get<any>(`${this.base}/books`, { params });
  }
  getBookById(id: string): Observable<any> {
    return this.http.get<any>(`${this.base}/books/${id}`);
  }
  createBook(data: any): Observable<any> {
    return this.http.post<any>(`${this.base}/books`, data);
  }
  updateBook(id: string, data: any): Observable<any> {
    return this.http.put<any>(`${this.base}/books/${id}`, data);
  }
  deleteBook(id: string): Observable<any> {
    return this.http.delete<any>(`${this.base}/books/${id}`);
  }
}
