import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { GroceryService } from '../../services/grocery.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="product-card">
      <div class="product-image">
        <img [src]="product.image" [alt]="product.name" />
        <div class="rating">
          <span class="stars">⭐</span>
          <span>{{ product.rating }}</span>
        </div>
      </div>
      
      <div class="product-info">
        <h3 class="product-name">{{ product.name }}</h3>
        <p class="product-description">{{ product.description }}</p>
        
        <div class="product-details">
          <span class="category">{{ product.category }}</span>
          <span class="unit">{{ product.unit }}</span>
        </div>
        
        <div class="product-footer">
          <div class="price">
            <span class="currency">\$</span>
            <span class="amount">{{ product.price | number:'1.2-2' }}</span>
          </div>
          
          <button 
            class="add-btn"
            [disabled]="!product.inStock"
            (click)="addToCart()">
            <span *ngIf="product.inStock">Add to Cart</span>
            <span *ngIf="!product.inStock">Out of Stock</span>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-card {
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
      overflow: hidden;
      transition: all 0.3s ease;
      height: 100%;
      display: flex;
      flex-direction: column;
    }

    .product-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.15);
    }

    .product-image {
      position: relative;
      height: 200px;
      overflow: hidden;
    }

    .product-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .product-card:hover .product-image img {
      transform: scale(1.05);
    }

    .rating {
      position: absolute;
      top: 10px;
      right: 10px;
      background: rgba(255,255,255,0.9);
      padding: 0.25rem 0.5rem;
      border-radius: 15px;
      font-size: 0.8rem;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    .stars {
      font-size: 0.7rem;
    }

    .product-info {
      padding: 1rem;
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .product-name {
      font-size: 1.1rem;
      font-weight: 600;
      margin: 0 0 0.5rem 0;
      color: #333;
    }

    .product-description {
      color: #666;
      font-size: 0.9rem;
      margin: 0 0 1rem 0;
      line-height: 1.4;
      flex: 1;
    }

    .product-details {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1rem;
      font-size: 0.8rem;
    }

    .category {
      background: #e3f2fd;
      color: #1976d2;
      padding: 0.25rem 0.5rem;
      border-radius: 12px;
      font-weight: 500;
    }

    .unit {
      color: #666;
      font-style: italic;
    }

    .product-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
    }

    .price {
      font-size: 1.2rem;
      font-weight: 700;
      color: #2e7d32;
    }

    .currency {
      font-size: 0.9rem;
    }

    .add-btn {
      background: linear-gradient(135deg, #4caf50, #45a049);
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
      font-size: 0.9rem;
    }

    .add-btn:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(76,175,80,0.3);
    }

    .add-btn:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .add-btn:active {
      transform: translateY(0);
    }
  `]
})
export class ProductCardComponent {
  @Input() product!: Product;

  constructor(private groceryService: GroceryService) {}

  addToCart(): void {
    this.groceryService.addToCart(this.product);
    
    // Show a brief success animation
    const event = new CustomEvent('productAdded', { 
      detail: { product: this.product } 
    });
    window.dispatchEvent(event);
  }
}