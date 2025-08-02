import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="container">
        <div class="nav-content">
          <div class="logo">
            <a routerLink="/" class="logo-link">
              <span class="logo-icon">🛒</span>
              <span class="logo-text">FreshMart</span>
            </a>
          </div>
          
          <div class="nav-links">
            <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="nav-link">
              <span class="nav-icon">🏠</span>
              Home
            </a>
            <a routerLink="/products" routerLinkActive="active" class="nav-link">
              <span class="nav-icon">🛍️</span>
              Products
            </a>
            <a routerLink="/about" routerLinkActive="active" class="nav-link">
              <span class="nav-icon">ℹ️</span>
              About
            </a>
            <a routerLink="/contact" routerLinkActive="active" class="nav-link">
              <span class="nav-icon">📞</span>
              Contact
            </a>
          </div>

          <div class="mobile-menu-btn" (click)="toggleMobileMenu()">
            <span class="hamburger" [class.active]="isMobileMenuOpen">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </div>
        </div>

        <div class="mobile-nav" [class.show]="isMobileMenuOpen">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="mobile-nav-link" (click)="closeMobileMenu()">
            <span class="nav-icon">🏠</span>
            Home
          </a>
          <a routerLink="/products" routerLinkActive="active" class="mobile-nav-link" (click)="closeMobileMenu()">
            <span class="nav-icon">🛍️</span>
            Products
          </a>
          <a routerLink="/about" routerLinkActive="active" class="mobile-nav-link" (click)="closeMobileMenu()">
            <span class="nav-icon">ℹ️</span>
            About
          </a>
          <a routerLink="/contact" routerLinkActive="active" class="mobile-nav-link" (click)="closeMobileMenu()">
            <span class="nav-icon">📞</span>
            Contact
          </a>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }

    .nav-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 0;
    }

    .logo-link {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
      color: white;
      font-size: 1.5rem;
      font-weight: 700;
      transition: transform 0.3s ease;
    }

    .logo-link:hover {
      transform: scale(1.05);
    }

    .logo-icon {
      font-size: 2rem;
    }

    .nav-links {
      display: flex;
      gap: 2rem;
      align-items: center;
    }

    .nav-link {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
      color: rgba(255,255,255,0.9);
      font-weight: 500;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      transition: all 0.3s ease;
      position: relative;
    }

    .nav-link:hover {
      color: white;
      background: rgba(255,255,255,0.1);
      transform: translateY(-1px);
    }

    .nav-link.active {
      color: white;
      background: rgba(255,255,255,0.2);
      font-weight: 600;
    }

    .nav-icon {
      font-size: 1.1rem;
    }

    .mobile-menu-btn {
      display: none;
      cursor: pointer;
      padding: 0.5rem;
    }

    .hamburger {
      display: flex;
      flex-direction: column;
      width: 24px;
      height: 18px;
      position: relative;
    }

    .hamburger span {
      display: block;
      height: 2px;
      width: 100%;
      background: white;
      border-radius: 1px;
      transition: all 0.3s ease;
      position: absolute;
    }

    .hamburger span:nth-child(1) {
      top: 0;
    }

    .hamburger span:nth-child(2) {
      top: 50%;
      transform: translateY(-50%);
    }

    .hamburger span:nth-child(3) {
      bottom: 0;
    }

    .hamburger.active span:nth-child(1) {
      transform: rotate(45deg);
      top: 50%;
    }

    .hamburger.active span:nth-child(2) {
      opacity: 0;
    }

    .hamburger.active span:nth-child(3) {
      transform: rotate(-45deg);
      bottom: 50%;
    }

    .mobile-nav {
      display: none;
      flex-direction: column;
      background: rgba(255,255,255,0.1);
      border-radius: 8px;
      margin-top: 1rem;
      overflow: hidden;
      max-height: 0;
      transition: max-height 0.3s ease;
    }

    .mobile-nav.show {
      max-height: 300px;
    }

    .mobile-nav-link {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
      color: rgba(255,255,255,0.9);
      padding: 1rem;
      transition: all 0.3s ease;
      border-bottom: 1px solid rgba(255,255,255,0.1);
    }

    .mobile-nav-link:last-child {
      border-bottom: none;
    }

    .mobile-nav-link:hover,
    .mobile-nav-link.active {
      background: rgba(255,255,255,0.1);
      color: white;
    }

    @media (max-width: 768px) {
      .nav-links {
        display: none;
      }

      .mobile-menu-btn {
        display: block;
      }

      .mobile-nav {
        display: flex;
      }
    }
  `]
})
export class NavbarComponent {
  isMobileMenuOpen = false;

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }
}