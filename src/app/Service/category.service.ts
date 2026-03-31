import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environnements } from '../environnements/environnements';
import { Observable } from 'rxjs';
import { category } from '../modele/category';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private http: HttpClient) { }

  getAll(): Observable<category[]> {
    return this.http.get<category[]>(`${environnements.apiUrl}/category/all`);
  }

  create(cat: category): Observable<category> {
    return this.http.post<category>(`${environnements.apiUrl}/category/create`, cat);
  }

  update(id: number, cat: category): Observable<category> {
    return this.http.put<category>(`${environnements.apiUrl}/category/${id}`, cat);
  }

  deletecategorie(id: number): Observable<void> {
    return this.http.delete<void>(`${environnements.apiUrl}/category/${id}`);
  }

  getById(id: number): Observable<category> {
    return this.http.get<category>(`${environnements.apiUrl}/category/${id}`);
  }
}
