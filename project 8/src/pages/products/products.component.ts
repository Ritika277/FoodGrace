import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Product } from '../../models/product.model';
import { GroceryService } from '../../services/grocery.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  template: `
    <div class="products-page">
      <div class="container">
        <div class="page-header">
          <h1>Our Products</h1>
          <p>Fresh, quality groceries delivered to your doorstep</p>
        </div>

        <div class="filters">
          <div class="filter-section">
            <h3>Categories</h3>
            <div class="category-filters">
              <button 
                class="filter-btn"
                [class.active]="selectedCategory === 'all'"
                (click)="selectCategory('all')">
                All Products ({{ products.length }})
              </button>
              <button 
                *ngFor="let category of categories"
                class="filter-btn"
                [class.active]="selectedCategory === category"
                (click)="selectCategory(category)">
                {{ category }} ({{ getProductCountByCategory(category) }})
              </button>
            </div>
          </div>
        </div>

        <div class="products-section">
          <div class="section-header">
            <h2>{{ getSectionTitle() }}</h2>
            <div class="results-info">
              <span class="product-count">{{ filteredProducts.length }} products found</span>
            </div>
          </div>
          
          <div class="products-grid">
            <app-product-card 
              *ngFor="let product of filteredProducts" 
              [product]="product">
            </app-product-card>
          </div>

          <div *ngIf="filteredProducts.length === 0" class="no-products">
            <div class="no-products-icon">🔍</div>
            <h3>No products found</h3>
            <p>Try selecting a different category or check back later for new products.</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .products-page {
      min-height: calc(100vh - 200px);
      padding: 2rem 0;
      background: #f8f9fa;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    .page-header {
      text-align: center;
      margin-bottom: 3rem;
      padding: 2rem;
      background: linear-gradient(135deg, rgba(102,126,234,0.1), rgba(118,75,162,0.1));
      border-radius: 16px;
    }

    .page-header h1 {
      font-size: 3rem;
      font-weight: 700;
      color: #333;
      margin-bottom: 1rem;
    }

    .page-header p {
      font-size: 1.2rem;
      color: #666;
    }

    .filters {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      margin-bottom: 2rem;
    }

    .filter-section h3 {
      font-size: 1.2rem;
      font-weight: 600;
      color: #333;
      margin-bottom: 1rem;
    }

    .category-filters {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .filter-btn {
      background: #f8f9fa;
      border: 1px solid #e9ecef;
      color: #666;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      cursor: pointer;
      transition: all 0.3s ease;
      font-weight: 500;
    }

    .filter-btn:hover {
      background: #e9ecef;
      border-color: #adb5bd;
    }

    .filter-btn.active {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border-color: transparent;
    }

    .products-section {
      margin-bottom: 3rem;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .section-header h2 {
      font-size: 1.8rem;
      margin: 0;
      color: #333;
      font-weight: 600;
    }

    .results-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .product-count {
      color: #666;
      font-size: 1rem;
      background: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .no-products {
      text-align: center;
      padding: 4rem 2rem;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .no-products-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
      opacity: 0.5;
    }

    .no-products h3 {
      font-size: 1.5rem;
      color: #333;
      margin-bottom: 0.5rem;
    }

    .no-products p {
      color: #666;
      font-size: 1rem;
    }

    @media (max-width: 768px) {
      .page-header h1 {
        font-size: 2.5rem;
      }

      .section-header {
        flex-direction: column;
        text-align: center;
      }

      .category-filters {
        justify-content: center;
      }

      .products-grid {
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 1rem;
      }
    }

    @media (max-width: 480px) {
      .products-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];
  selectedCategory = 'all';

  constructor(private groceryService: GroceryService) {}

  ngOnInit(): void {
    this.products = this.groceryService.getProducts();
    this.filteredProducts = this.products;
    this.categories = this.groceryService.getCategories();
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.filterProducts();
  }

  filterProducts(): void {
    if (this.selectedCategory === 'all') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.groceryService.getProductsByCategory(this.selectedCategory);
    }
  }

  getSectionTitle(): string {
    return this.selectedCategory === 'all' 
      ? 'All Products' 
      : `${this.selectedCategory} Products`;
  }

  getProductCountByCategory(category: string): number {
    return this.groceryService.getProductsByCategory(category).length;
  }
}