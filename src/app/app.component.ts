import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'frontend';
  cartOpen = false;

  cartItems = [
    { id: 1, name: 'Écouteurs sans fil Pro', emoji: '🎧', qty: 1, price: 89.99 },
    { id: 2, name: 'Montre connectée Elite', emoji: '⌚', qty: 2, price: 149.50 },
  ];

  get total() {
    return this.cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  toggleCart() { this.cartOpen = !this.cartOpen; }
  closeCart() { this.cartOpen = false; }

  removeItem(id: number) {
    this.cartItems = this.cartItems.filter(i => i.id !== id);
  }
}
