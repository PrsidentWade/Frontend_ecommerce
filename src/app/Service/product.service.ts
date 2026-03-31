import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../modele/product';
import { environnements } from '../environnements/environnements';
import { ProductRequest } from '../modele/productrequest';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(`${environnements.apiUrl}/products/all`)
  }

  create(product: ProductRequest): Observable<Product[]> {
    return this.http.post<Product[]>(`${environnements.apiUrl}/products/create`, product)
  }

  getById(id: number): Observable<Product[]> {
    return this.http.get<Product[]>(`${environnements.apiUrl}/products/${id}`)
  }
  update(id: number, product: ProductRequest): Observable<Product[]> {
    return this.http.put<Product[]>(`${environnements.apiUrl}/products/${id}`, product)
  }
  delete(id: number): Observable<any> {
    return this.http.delete(`${environnements.apiUrl}/products/${id}`)
  }
}
