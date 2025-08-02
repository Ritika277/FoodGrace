import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="contact-page">
      <div class="container">
        <div class="page-header">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Get in touch with our team.</p>
        </div>

        <div class="contact-content">
          <div class="contact-info">
            <h2>Get in Touch</h2>
            <p>Have questions about our products or services? We're here to help!</p>
            
            <div class="contact-methods">
              <div class="contact-method">
                <div class="method-icon">📍</div>
                <div class="method-details">
                  <h3>Visit Us</h3>
                  <p>123 Fresh Street<br>Grocery City, GC 12345</p>
                </div>
              </div>
              
              <div class="contact-method">
                <div class="method-icon">📞</div>
                <div class="method-details">
                  <h3>Call Us</h3>
                  <p>(555) 123-4567<br>Mon-Sun: 6AM - 11PM</p>
                </div>
              </div>
              
              <div class="contact-method">
                <div class="method-icon">✉️</div>
                <div class="method-details">
                  <h3>Email Us</h3>
                  <p>info.freshmart.com<br>support.freshmart.com</p>
                </div>
              </div>
              
              <div class="contact-method">
                <div class="method-icon">💬</div>
                <div class="method-details">
                  <h3>Live Chat</h3>
                  <p>Available 24/7<br>Quick response guaranteed</p>
                </div>
              </div>
            </div>

            <div class="social-section">
              <h3>Follow Us</h3>
              <div class="social-links">
                <a href="#" class="social-link">📘 Facebook</a>
                <a href="#" class="social-link">🐦 Twitter</a>
                <a href="#" class="social-link">📷 Instagram</a>
                <a href="#" class="social-link">💼 LinkedIn</a>
              </div>
            </div>
          </div>

          <div class="contact-form-section">
            <form class="contact-form" (ngSubmit)="onSubmit()" #contactForm="ngForm">
              <h2>Send us a Message</h2>
              
              <div class="form-row">
                <div class="form-group">
                  <label for="firstName">First Name *</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    name="firstName"
                    [(ngModel)]="formData.firstName"
                    required
                    class="form-control">
                </div>
                
                <div class="form-group">
                  <label for="lastName">Last Name *</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    name="lastName"
                    [(ngModel)]="formData.lastName"
                    required
                    class="form-control">
                </div>
              </div>
              
              <div class="form-group">
                <label for="email">Email Address *</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  [(ngModel)]="formData.email"
                  required
                  class="form-control">
              </div>
              
              <div class="form-group">
                <label for="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  name="phone"
                  [(ngModel)]="formData.phone"
                  class="form-control">
              </div>
              
              <div class="form-group">
                <label for="subject">Subject *</label>
                <select 
                  id="subject" 
                  name="subject"
                  [(ngModel)]="formData.subject"
                  required
                  class="form-control">
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="order">Order Support</option>
                  <option value="delivery">Delivery Issue</option>
                  <option value="product">Product Question</option>
                  <option value="feedback">Feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="message">Message *</label>
                <textarea 
                  id="message" 
                  name="message"
                  [(ngModel)]="formData.message"
                  required
                  rows="5"
                  class="form-control"
                  placeholder="Tell us how we can help you..."></textarea>
              </div>
              
              <button 
                type="submit" 
                class="submit-btn"
                [disabled]="!contactForm.form.valid">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div class="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div class="faq-grid">
            <div class="faq-item">
              <h3>What are your delivery hours?</h3>
              <p>We deliver Monday through Sunday from 6 AM to 11 PM. Same-day delivery is available for orders placed before 8 PM.</p>
            </div>
            <div class="faq-item">
              <h3>Do you offer organic products?</h3>
              <p>Yes! We have a wide selection of organic fruits, vegetables, and other products sourced from certified organic farms.</p>
            </div>
            <div class="faq-item">
              <h3>What's your return policy?</h3>
              <p>We offer a 100% satisfaction guarantee. If you're not happy with your order, contact us within 24 hours for a full refund or replacement.</p>
            </div>
            <div class="faq-item">
              <h3>Is there a minimum order amount?</h3>
              <p>Yes, we have a $25 minimum order for delivery. Orders under $50 have a $3.99 delivery fee.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .contact-page {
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
      margin-bottom: 4rem;
      padding: 3rem 2rem;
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

    .contact-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      margin-bottom: 4rem;
    }

    .contact-info {
      background: white;
      padding: 2rem;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }

    .contact-info h2 {
      font-size: 2rem;
      font-weight: 600;
      color: #333;
      margin-bottom: 1rem;
    }

    .contact-info > p {
      color: #666;
      margin-bottom: 2rem;
      line-height: 1.6;
    }

    .contact-methods {
      margin-bottom: 2rem;
    }

    .contact-method {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      margin-bottom: 1.5rem;
      padding: 1rem;
      background: #f8f9fa;
      border-radius: 12px;
    }

    .method-icon {
      font-size: 1.5rem;
      width: 40px;
      text-align: center;
    }

    .method-details h3 {
      font-size: 1.1rem;
      font-weight: 600;
      color: #333;
      margin-bottom: 0.5rem;
    }

    .method-details p {
      color: #666;
      margin: 0;
      line-height: 1.4;
    }

    .social-section h3 {
      font-size: 1.2rem;
      font-weight: 600;
      color: #333;
      margin-bottom: 1rem;
    }

    .social-links {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .social-link {
      display: inline-block;
      padding: 0.5rem 1rem;
      background: #667eea;
      color: white;
      text-decoration: none;
      border-radius: 20px;
      font-size: 0.9rem;
      transition: all 0.3s ease;
    }

    .social-link:hover {
      background: #764ba2;
      transform: translateY(-1px);
    }

    .contact-form-section {
      background: white;
      padding: 2rem;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }

    .contact-form h2 {
      font-size: 2rem;
      font-weight: 600;
      color: #333;
      margin-bottom: 2rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-group label {
      display: block;
      font-weight: 600;
      color: #333;
      margin-bottom: 0.5rem;
    }

    .form-control {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e9ecef;
      border-radius: 8px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
    }

    .form-control:invalid {
      border-color: #dc3545;
    }

    textarea.form-control {
      resize: vertical;
      min-height: 120px;
    }

    .submit-btn {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      border: none;
      padding: 1rem 2rem;
      border-radius: 25px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      width: 100%;
    }

    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(102,126,234,0.3);
    }

    .submit-btn:disabled {
      background: #ccc;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    .faq-section {
      background: white;
      padding: 3rem 2rem;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }

    .faq-section h2 {
      text-align: center;
      font-size: 2rem;
      font-weight: 600;
      color: #333;
      margin-bottom: 2rem;
    }

    .faq-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .faq-item {
      padding: 1.5rem;
      background: #f8f9fa;
      border-radius: 12px;
    }

    .faq-item h3 {
      font-size: 1.1rem;
      font-weight: 600;
      color: #333;
      margin-bottom: 0.5rem;
    }

    .faq-item p {
      color: #666;
      line-height: 1.6;
      margin: 0;
    }

    @media (max-width: 768px) {
      .page-header h1 {
        font-size: 2.5rem;
      }

      .contact-content {
        grid-template-columns: 1fr;
      }

      .form-row {
        grid-template-columns: 1fr;
      }

      .social-links {
        justify-content: center;
      }
    }
  `]
})
export class ContactComponent {
  formData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  onSubmit(): void {
    console.log('Form submitted:', this.formData);
    alert('Thank you for your message! We\'ll get back to you within 24 hours.');
    
    // Reset form
    this.formData = {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    };
  }
}