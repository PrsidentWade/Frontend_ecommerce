import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../Service/product.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router'; // ✅ Removed unused "Route"
import { Product } from '../../modele/product';
import { CommonModule } from '@angular/common';
import { CategoryService } from '../../Service/category.service';

@Component({
  selector: 'app-product-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent implements OnInit { // ✅ Added "implements OnInit"
  isEditing = false;
  productId?: number;
  productForm!: FormGroup;
  categories: any[] = [];

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.checkMode();
    this.loadCategories();
  }

  initForm(): void { // ✅ Renamed to camelCase "initForm"
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      categoryId: [null, Validators.required],
      description: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(1)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      active: [true]
    });
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (res) => this.categories = res,
      error: (err) => console.error('Failed to load categories', err) // ✅ Added error handling
    });
  }

  checkMode(): void {
    // ✅ Using snapshot instead of subscribe to avoid memory leaks
    const id = this.route.snapshot.params['id'];

    if (id) {
      this.isEditing = true;
      this.productId = +id;

      this.productService.getById(this.productId).subscribe({
        next: (product) => this.productForm.patchValue(product),
        error: (err) => console.error('Failed to load product', err) // ✅ Added error handling
      });
    } else {
      this.isEditing = false;
    }
  }

  onSubmit(): void {
    if (this.productForm.invalid) return;

    const productData: Product = this.productForm.value;

    if (this.isEditing && this.productId) {
      this.productService.update(this.productId, productData).subscribe({
        next: () => this.router.navigate(['/product']),
        error: (err) => console.error('Failed to update product', err) // ✅ Added error handling
      });
    } else {
      this.productService.create(productData).subscribe({
        next: () => this.router.navigate(['/product']),
        error: (err) => console.error('Failed to create product', err) // ✅ Added error handling
      });
    }
  }
}