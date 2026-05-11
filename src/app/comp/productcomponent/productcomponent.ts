import { Component } from '@angular/core';
import { Product } from '../../servoce/product';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-productcomponent',
  imports: [CommonModule,FormsModule],
  templateUrl: './productcomponent.html',
  styleUrl: './productcomponent.css',
})
export class Productcomponent {

   products: any[] = [];
  loading = true;

  constructor(private productService: Product) {}

  ngOnInit(): void {
    this.productService.getproducts().subscribe({
      next: (data) => {
        console.log("Products data",data)
        this.products = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
}
}