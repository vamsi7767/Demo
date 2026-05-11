import { Component, OnInit } from '@angular/core';
import { Dashboardservice } from '../../service/dashboardservice';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,   // ✅ standalone component
  imports: [RouterModule, CommonModule], // ✅ routerLink + ngIf/ngFor
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],        // ✅ plural
})
export class Dashboard implements OnInit {

  status = {
    users: 0,
    products: 0,
    orders: 0
  };

  constructor(private dashboardService: Dashboardservice) {}

  ngOnInit(): void {
    this.loadStats();
  }

  private loadStats(): void {
    this.dashboardService.getDashboardStats().subscribe({
      next: (data) => {
        console.log(data.users);
        this.status.users = data.users.length;
        this.status.products = data.products.length;
        this.status.orders = data.orders.length;
      },
      error: (err) => {
        console.error('Error fetching dashboard stats', err);
      }
    });
  }
}
