import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartItem } from '../../models/product.model';
import { GroceryService } from '../../services/grocery.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cart-overlay" [class.show]="isVisible" (click)="closeCart()">
      <div class="cart-panel" (click)="$event.stopPropagation()">
        <div class="cart-header">
          <h2>Shopping Cart</h2>
          <button class="close-btn" (click)="closeCart()">✕</button>
        </div>
        
        <div class="cart-content">
          <div *ngIf="cartItems.length === 0" class="empty-cart">
            <div class="empty-icon">🛒</div>
            <p>Your cart is empty</p>
            <p class="empty-subtitle">Add some delicious items to get started!</p>
          </div>
          
          <div *ngIf="cartItems.length > 0" class="cart-items">
            <div *ngFor="let item of cartItems" class="cart-item">
              <img [src]="item.product.image" [alt]="item.product.name" class="item-image">
              
              <div class="item-details">
                <h4>{{ item.product.name }}</h4>
                <p class="item-price">\${{ item.product.price | number:'1.2-2' }} {{ item.product.unit }}</p>
              </div>
              
              <div class="quantity-controls">
                <button class="qty-btn" (click)="decreaseQuantity(item.product.id)">-</button>
                <span class="quantity">{{ item.quantity }}</span>
                <button class="qty-btn" (click)="increaseQuantity(item.product.id)">+</button>
              </div>
              
              <div class="item-total">
                \${{ (item.product.price * item.quantity) | number:'1.2-2' }}
              </div>
              
              <button class="remove-btn" (click)="removeItem(item.product.id)">🗑️</button>
            </div>
          </div>
        </div>
        
        <div *ngIf="cartItems.length > 0" class="cart-footer">
          <div class="cart-summary">
            <div class="summary-row">
              <span>Subtotal:</span>
              <span>\${{ cartTotal | number:'1.2-2' }}</span>
            </div>
            <div class="summary-row">
              <span>Tax (8.5%):</span>
              <span>\${{ (cartTotal * 0.085) | number:'1.2-2' }}</span>
            </div>
            <div class="summary-row total">
              <span>Total:</span>
              <span>\${{ (cartTotal * 1.085) | number:'1.2-2' }}</span>
            </div>
          </div>
          
          <div class="cart-actions">
            <button class="clear-btn" (click)="clearCart()">Clear Cart</button>
            <button class="checkout-btn" (click)="checkout()">Checkout</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cart-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0,0,0,0.5);
      z-index: 1000;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
    }

    .cart-overlay.show {
      opacity: 1;
      visibility: visible;
    }

    .cart-panel {
      position: fixed;
      right: 0;
      top: 0;
      height: 100vh;
      width: 400px;
      max-width: 90vw;
      background: white;
      box-shadow: -4px 0 20px rgba(0,0,0,0.15);
      transform: translateX(100%);
      transition: transform 0.3s ease;
      display: flex;
      flex-direction: column;
    }

    .cart-overlay.show .cart-panel {
      transform: translateX(0);
    }

    .cart-header {
      padding: 1.5rem;
      border-bottom: 1px solid #eee;
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #f8f9fa;
    }

    .cart-header h2 {
      margin: 0;
      color: #333;
      font-size: 1.3rem;
    }

    .close-btn {
      background: none;
      border: none;
      font-size: 1.5rem;
      cursor: pointer;
      color: #666;
      padding: 0.5rem;
      border-radius: 50%;
      transition: all 0.3s ease;
    }

    .close-btn:hover {
      background: #e9ecef;
      color: #333;
    }

    .cart-content {
      flex: 1;
      overflow-y: auto;
      padding: 1rem;
    }

    .empty-cart {
      text-align: center;
      padding: 3rem 1rem;
      color: #666;
    }

    .empty-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
      opacity: 0.5;
    }

    .empty-subtitle {
      font-size: 0.9rem;
      margin-top: 0.5rem;
    }

    .cart-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem 0;
      border-bottom: 1px solid #eee;
    }

    .item-image {
      width: 60px;
      height: 60px;
      object-fit: cover;
      border-radius: 8px;
    }

    .item-details {
      flex: 1;
    }

    .item-details h4 {
      margin: 0 0 0.25rem 0;
      font-size: 0.9rem;
      color: #333;
    }

    .item-price {
      margin: 0;
      font-size: 0.8rem;
      color: #666;
    }

    .quantity-controls {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .qty-btn {
      width: 30px;
      height: 30px;
      border: 1px solid #ddd;
      background: white;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .qty-btn:hover {
      background: #f8f9fa;
      border-color: #adb5bd;
    }

    .quantity {
      min-width: 30px;
      text-align: center;
      font-weight: 600;
    }

    .item-total {
      font-weight: 600;
      color: #2e7d32;
      min-width: 60px;
      text-align: right;
    }

    .remove-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 50%;
      transition: all 0.3s ease;
      opacity: 0.6;
    }

    .remove-btn:hover {
      background: #ffebee;
      opacity: 1;
    }

    .cart-footer {
      border-top: 1px solid #eee;
      padding: 1.5rem;
      background: #f8f9fa;
    }

    .cart-summary {
      margin-bottom: 1rem;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.5rem;
      font-size: 0.9rem;
    }

    .summary-row.total {
      font-weight: 700;
      font-size: 1.1rem;
      color: #2e7d32;
      border-top: 1px solid #ddd;
      padding-top: 0.5rem;
      margin-top: 0.5rem;
    }

    .cart-actions {
      display: flex;
      gap: 0.5rem;
    }

    .clear-btn, .checkout-btn {
      flex: 1;
      padding: 0.75rem;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .clear-btn {
      background: #f8f9fa;
      color: #666;
      border: 1px solid #ddd;
    }

    .clear-btn:hover {
      background: #e9ecef;
    }

    .checkout-btn {
      background: linear-gradient(135deg, #4caf50, #45a049);
      color: white;
    }

    .checkout-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(76,175,80,0.3);
    }

    @media (max-width: 480px) {
      .cart-panel {
        width: 100vw;
      }
    }
  `]
})
export class CartComponent implements OnInit {
  isVisible = false;
  cartItems: CartItem[] = [];
  cartTotal = 0;

  constructor(private groceryService: GroceryService) {}

  ngOnInit(): void {
    this.groceryService.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.cartTotal = this.groceryService.getCartTotal();
    });

    // Listen for cart toggle events
    window.addEventListener('toggleCart', () => {
      this.toggleCart();
    });
  }

  toggleCart(): void {
    this.isVisible = !this.isVisible;
  }

  closeCart(): void {
    this.isVisible = false;
  }

  increaseQuantity(productId: number): void {
    const item = this.cartItems.find(item => item.product.id === productId);
    if (item) {
      this.groceryService.updateQuantity(productId, item.quantity + 1);
    }
  }

  decreaseQuantity(productId: number): void {
    const item = this.cartItems.find(item => item.product.id === productId);
    if (item && item.quantity > 1) {
      this.groceryService.updateQuantity(productId, item.quantity - 1);
    }
  }

  removeItem(productId: number): void {
    this.groceryService.removeFromCart(productId);
  }

  clearCart(): void {
    this.groceryService.clearCart();
  }

  checkout(): void {
    alert(`Thank you for your order! Total: $${(this.cartTotal * 1.085).toFixed(2)}`);
    this.groceryService.clearCart();
    this.closeCart();
  }
}