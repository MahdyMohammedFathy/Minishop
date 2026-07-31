import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = 'http://localhost:5000/api/orders';

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getHeaders(): HttpHeaders {
    const user = this.authService.currentUser();
    if (user && user.token) {
      return new HttpHeaders().set('Authorization', `Bearer ${user.token}`);
    }
    return new HttpHeaders();
  }

  placeOrder(orderData: any): Observable<any> {
    return this.http.post(this.apiUrl, orderData, { headers: this.getHeaders() });
  }

  getAdminOrders(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admin`, { headers: this.getHeaders() });
  }

  updateOrderStatus(id: string, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}/status`, { status }, { headers: this.getHeaders() });
  }
}
