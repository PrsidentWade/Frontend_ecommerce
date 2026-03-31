import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { loginRequest } from '../modele/login';
import { Observable, tap } from 'rxjs';
import { loginResponse } from '../modele/loginresponse';
import { registerRequest } from '../modele/register';
import { environnements } from '../environnements/environnements';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  private readonly TOKEN_KEY = 'jwt_token';


  constructor(private http: HttpClient) { }


  register(payload: registerRequest): Observable<{ message: string }> {
    return this.http
      .post<{ message: string }>(`${environnements.apiUrl}/auth/register`, payload)
  }

  login(credentials: loginRequest): Observable<loginResponse> {
    return this.http
      .post<loginResponse>(`${environnements.apiUrl}/auth/login`, credentials)
      .pipe(tap((res) => this.setToken(res.token)));
  }


  logout(token: string): void {
    this.removeToken(token)
  }


  // ✅ Redirige vers Google via Spring
  loginWithGoogle(): void {
    window.location.href = `${environnements.backendUrl}/oauth2/authorization/google`;
  }

  //Appelé depuis le callback après redirection Google
  handleOAuth2Callback(): void {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    if (token) {
      this.setToken(token);
      // Nettoyer l'URL du token visible
      window.history.replaceState({}, document.title, '/dashboard');
    }
  }

  me(): Observable<unknown> {
    return this.http.get(`${environnements.apiUrl}/auth/me`);
  }



  // --------------JWT-----------------------
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  removeToken(token: string): void {
    localStorage.removeItem(this.TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken() && !this.isExpired();
  }

  getPayload(): Record<string, unknown> | null {
    const token = this.getToken();
    if (!token) return null;
    try {
      const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(atob(base64));
    } catch {
      return null;
    }
  }

  isExpired(): boolean {
    const payload = this.getPayload();
    if (!payload || typeof payload['exp'] !== 'number') return true;
    return Date.now() >= (payload['exp'] as number) * 1000;
  }

  getRoles(): string[] {
    const payload = this.getPayload();
    return (payload?.['roles'] as string[]) ?? [];
  }


}
