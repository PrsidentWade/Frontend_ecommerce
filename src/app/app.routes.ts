import { Routes } from '@angular/router';
import { HomeComponent } from './Component/home/home.component';
import { LoginComponent } from './Component/login/login.component';
import { RegisterComponent } from './Component/register/register.component';
import { CategorieComponent } from './Component/categorie/categorie.component';
import { ProductComponent } from './Component/product/product.component';
import { ProductFormComponent } from './Component/product-form/product-form.component';

export const routes: Routes = [
    { path: 'home', component: HomeComponent },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'category', component: CategorieComponent },
    { path: 'product', component: ProductComponent },
    { path: 'productform', component: ProductFormComponent },
    { path: 'modifierprod/:id', component: ProductFormComponent }
];
