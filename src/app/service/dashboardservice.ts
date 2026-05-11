import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Dashboardservice {

  constructor(private http:HttpClient){}
  
  getUsers():Observable<any[]>{

    return this.http.get<any[]>('https://jsonplaceholder.typicode.com/users');
  }

  getProducts() : Observable<any[]>{

    return this.http.get<any[]>('https://fakestoreapi.com/products');
  }

  getOrders(): Observable<any[]>{
 
    return this.http.get<any[]>('https://fakestoreapi.com/carts');
  }

  getDashboardStats(): Observable<any> {
    return forkJoin({
      users: this.getUsers(),
      products: this.getProducts(),
      orders: this.getOrders()
    });
  }

}
