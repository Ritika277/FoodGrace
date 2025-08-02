import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product, CartItem } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class GroceryService {
  private cartItems = new BehaviorSubject<CartItem[]>([]);
  public cartItems$ = this.cartItems.asObservable();

  private products: Product[] = [
    {
      id: 1,
      name: 'Fresh Bananas',
      price: 2.99,
      image: 'https://images.pexels.com/photos/2872755/pexels-photo-2872755.jpeg?auto=compress&cs=tinysrgb&w=300',
      category: 'Fruits',
      description: 'Fresh organic bananas, perfect for smoothies and snacks',
      inStock: true,
      rating: 4.5,
      unit: 'per bunch'
    },
    {
      id: 2,
      name: 'Organic Apples',
      price: 4.99,
      image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=300',
      category: 'Fruits',
      description: 'Crisp and sweet organic apples',
      inStock: true,
      rating: 4.8,
      unit: 'per lb'
    },
    {
      id: 3,
      name: 'Fresh Milk',
      price: 3.49,
      image: 'https://images.pexels.com/photos/236010/pexels-photo-236010.jpeg?auto=compress&cs=tinysrgb&w=300',
      category: 'Dairy',
      description: 'Fresh whole milk from local farms',
      inStock: true,
      rating: 4.6,
      unit: 'per gallon'
    },
    {
      id: 4,
      name: 'Whole Grain Bread',
      price: 2.79,
      image: 'https://images.pexels.com/photos/209206/pexels-photo-209206.jpeg?auto=compress&cs=tinysrgb&w=300',
      category: 'Bakery',
      description: 'Freshly baked whole grain bread',
      inStock: true,
      rating: 4.3,
      unit: 'per loaf'
    },
    {
      id: 5,
      name: 'Fresh Carrots',
      price: 1.99,
      image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=300',
      category: 'Vegetables',
      description: 'Organic carrots, great for cooking and snacking',
      inStock: true,
      rating: 4.4,
      unit: 'per lb'
    },
    {
      id: 6,
      name: 'Greek Yogurt',
      price: 5.99,
      image: 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=300',
      category: 'Dairy',
      description: 'Creamy Greek yogurt with probiotics',
      inStock: true,
      rating: 4.7,
      unit: 'per container'
    },
    {
      id: 7,
      name: 'Fresh Tomatoes',
      price: 3.99,
      image: 'https://images.pexels.com/photos/533280/pexels-photo-533280.jpeg?auto=compress&cs=tinysrgb&w=300',
      category: 'Vegetables',
      description: 'Ripe and juicy tomatoes',
      inStock: true,
      rating: 4.2,
      unit: 'per lb'
    },
    {
      id: 8,
      name: 'Chicken Breast',
      price: 8.99,
      image: 'https://images.pexels.com/photos/616354/pexels-photo-616354.jpeg?auto=compress&cs=tinysrgb&w=300',
      category: 'Meat',
      description: 'Fresh boneless chicken breast',
      inStock: true,
      rating: 4.6,
      unit: 'per lb'
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductsByCategory(category: string): Product[] {
    return this.products.filter(product => product.category === category);
  }

  getCategories(): string[] {
    return [...new Set(this.products.map(product => product.category))];
  }

  addToCart(product: Product): void {
    const currentItems = this.cartItems.value;
    const existingItem = currentItems.find(item => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      currentItems.push({ product, quantity: 1 });
    }

    this.cartItems.next([...currentItems]);
  }

  removeFromCart(productId: number): void {
    const currentItems = this.cartItems.value;
    const updatedItems = currentItems.filter(item => item.product.id !== productId);
    this.cartItems.next(updatedItems);
  }

  updateQuantity(productId: number, quantity: number): void {
    const currentItems = this.cartItems.value;
    const item = currentItems.find(item => item.product.id === productId);
    
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        this.cartItems.next([...currentItems]);
      }
    }
  }

  getCartTotal(): number {
    return this.cartItems.value.reduce((total, item) => 
      total + (item.product.price * item.quantity), 0
    );
  }

  getCartItemCount(): number {
    return this.cartItems.value.reduce((count, item) => count + item.quantity, 0);
  }

  clearCart(): void {
    this.cartItems.next([]);
  }
}