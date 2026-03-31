import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../Service/category.service';
import { category } from '../../modele/category';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-categorie',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './categorie.component.html',
  styleUrls: ['./categorie.component.css']
})
export class CategorieComponent implements OnInit {

  loading = false;
  isEditing = false;
  errorMessage = '';

  categories: category[] = [];
  formCategory!: FormGroup;
  selectedId: number = 0; // ✅ Initialisé, évite les bugs avec !

  constructor(
    private categoryService: CategoryService,
    private fb: FormBuilder
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getAll();
  }

  // 🔹 INIT FORM
  initForm(): void {
    this.formCategory = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  // 🔹 GET ALL
  getAll(): void {
    this.loading = true;
    this.errorMessage = '';

    this.categoryService.getAll().subscribe({
      next: (res) => {
        this.categories = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Erreur lors du chargement des catégories.';
        this.loading = false;
      }
    });
  }

  // 🔹 SUBMIT
  onSubmit(): void {
    if (this.formCategory.invalid) {
      this.formCategory.markAllAsTouched(); // ✅ Affiche les erreurs de validation
      return;
    }

    this.isEditing ? this.update() : this.create();
  }

  // 🔹 CREATE
  create(): void {
    this.loading = true;
    this.errorMessage = '';

    this.categoryService.create(this.formCategory.value).subscribe({
      next: () => {
        this.getAll();
        this.resetForm();
      },
      error: (err) => { // ✅ Gestion d'erreur ajoutée
        console.error(err);
        this.errorMessage = 'Erreur lors de la création.';
        this.loading = false;
      }
    });
  }

  // 🔹 EDIT
  edit(cat: category): void {
    this.formCategory.patchValue(cat);
    this.selectedId = cat.id;
    this.isEditing = true;
    this.errorMessage = '';
  }

  // 🔹 UPDATE
  update(): void {
    this.loading = true;
    this.errorMessage = '';

    this.categoryService.update(this.selectedId, this.formCategory.value).subscribe({
      next: () => {
        this.getAll();
        this.resetForm();
      },
      error: (err) => {
        console.error();
        this.errorMessage = 'Erreur lors de la modification.';
        this.loading = false;
      }
    });
  }

  // 🔹 DELETE
  delete(id: number): void {
    if (!confirm('Supprimer cette catégorie ?')) return;

    this.loading = true;
    this.errorMessage = '';

    this.categoryService.deletecategorie(id).subscribe({
      next: () => {
        this.getAll();
      },
      error: (err) => { // ✅ Gestion d'erreur ajoutée
        console.error(err);
        this.errorMessage = 'Erreur lors de la suppression.';
        this.loading = false;
      }
    });
  }

  // 🔹 RESET
  resetForm(): void {
    this.formCategory.reset();
    this.isEditing = false;
    this.selectedId = 0;
    this.errorMessage = '';
  }
}