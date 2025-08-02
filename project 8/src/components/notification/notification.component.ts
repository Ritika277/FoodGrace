import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="notification" [class.show]="isVisible">
      <div class="notification-content">
        <span class="icon">✅</span>
        <span class="message">{{ message }}</span>
      </div>
    </div>
  `,
  styles: [`
    .notification {
      position: fixed;
      top: 100px;
      right: 20px;
      background: linear-gradient(135deg, #4caf50, #45a049);
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      transform: translateX(400px);
      transition: transform 0.3s ease;
      z-index: 1001;
    }

    .notification.show {
      transform: translateX(0);
    }

    .notification-content {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .icon {
      font-size: 1.2rem;
    }

    .message {
      font-weight: 500;
    }
  `]
})
export class NotificationComponent implements OnInit {
  isVisible = false;
  message = '';

  ngOnInit(): void {
    window.addEventListener('productAdded', (event: any) => {
      this.showNotification(`${event.detail.product.name} added to cart!`);
    });
  }

  showNotification(message: string): void {
    this.message = message;
    this.isVisible = true;
    
    setTimeout(() => {
      this.isVisible = false;
    }, 3000);
  }
}