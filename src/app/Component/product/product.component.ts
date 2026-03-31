import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../Service/product.service';
import { Product } from '../../modele/product';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, RouterModule } from "@angular/router";

@Component({
  selector: 'app-product',
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink, RouterModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit {

  loading = false
  products: Product[] = []
  searchTerm: string = '';

  constructor(private productservice: ProductService) { }

  ngOnInit(): void {
    this.getAll()
  }

  getAll(): void {
    this.loading = true;
    this.productservice.getAll().subscribe({
      next: (res) => {
        this.products = res
        this.loading = false
        console.log("Products requiperer avec sucess !!!", res)
      },
      error: (err) => {
        console.log("Erreur lors de laRecuperations", err)
      }
    })
  }

  getTotalValue(): number {
    return this.products.reduce((total, p) => total + (p.price * p.stock), 0);
  }
}
