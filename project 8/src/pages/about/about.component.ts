import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="about-page">
      <div class="container">
        <div class="page-header">
          <h1>About FreshMart</h1>
          <p>Your trusted partner for fresh, quality groceries</p>
        </div>

        <section class="about-content">
          <div class="about-section">
            <div class="about-text">
              <h2>Our Story</h2>
              <p>
                Founded in 2020, FreshMart began with a simple mission: to make fresh, 
                quality groceries accessible to everyone. We started as a small local 
                business and have grown into a trusted grocery delivery service serving 
                thousands of families.
              </p>
              <p>
                Our commitment to quality, freshness, and customer satisfaction has made 
                us the preferred choice for grocery shopping in our community. We work 
                directly with local farms and trusted suppliers to ensure you get the 
                best products at competitive prices.
              </p>
            </div>
            <div class="about-image">
              <img src="https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Fresh produce" />
            </div>
          </div>
        </section>

        <section class="values">
          <h2 class="section-title">Our Values</h2>
          <div class="values-grid">
            <div class="value-card">
              <div class="value-icon">🌱</div>
              <h3>Freshness First</h3>
              <p>We source our products daily from local farms and trusted suppliers to ensure maximum freshness and quality.</p>
            </div>
            <div class="value-card">
              <div class="value-icon">🤝</div>
              <h3>Customer Focus</h3>
              <p>Your satisfaction is our priority. We listen to feedback and continuously improve our service.</p>
            </div>
            <div class="value-card">
              <div class="value-icon">🌍</div>
              <h3>Sustainability</h3>
              <p>We're committed to sustainable practices, from eco-friendly packaging to supporting local farmers.</p>
            </div>
            <div class="value-card">
              <div class="value-icon">⚡</div>
              <h3>Convenience</h3>
              <p>Fast, reliable delivery service that fits your schedule. Shop anytime, anywhere.</p>
            </div>
          </div>
        </section>

        <section class="team">
          <h2 class="section-title">Meet Our Team</h2>
          <div class="team-grid">
            <div class="team-member">
              <img src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300" alt="Sarah Johnson" />
              <h3>Sarah Johnson</h3>
              <p class="role">Founder & CEO</p>
              <p>Passionate about bringing fresh, quality groceries to every household.</p>
            </div>
            <div class="team-member">
              <img src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300" alt="Mike Chen" />
              <h3>Mike Chen</h3>
              <p class="role">Head of Operations</p>
              <p>Ensures smooth delivery operations and maintains our quality standards.</p>
            </div>
            <div class="team-member">
              <img src="https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300" alt="Emily Rodriguez" />
              <h3>Emily Rodriguez</h3>
              <p class="role">Customer Success Manager</p>
              <p>Dedicated to providing exceptional customer service and support.</p>
            </div>
          </div>
        </section>

        <section class="cta">
          <div class="cta-content">
            <h2>Ready to Experience FreshMart?</h2>
            <p>Join thousands of satisfied customers who trust us for their grocery needs</p>
            <a routerLink="/products" class="btn btn-primary">Start Shopping</a>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    .about-page {
      min-height: calc(100vh - 200px);
      padding: 2rem 0;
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

    .about-content {
      margin-bottom: 4rem;
    }

    .about-section {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 3rem;
      align-items: center;
      background: white;
      padding: 3rem;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
    }

    .about-text h2 {
      font-size: 2rem;
      font-weight: 600;
      color: #333;
      margin-bottom: 1.5rem;
    }

    .about-text p {
      color: #666;
      line-height: 1.8;
      margin-bottom: 1.5rem;
      font-size: 1.1rem;
    }

    .about-image img {
      width: 100%;
      height: 400px;
      object-fit: cover;
      border-radius: 12px;
    }

    .values {
      margin-bottom: 4rem;
    }

    .section-title {
      text-align: center;
      font-size: 2.5rem;
      font-weight: 700;
      color: #333;
      margin-bottom: 3rem;
    }

    .values-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 2rem;
    }

    .value-card {
      background: white;
      padding: 2rem;
      border-radius: 16px;
      text-align: center;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
      transition: transform 0.3s ease;
    }

    .value-card:hover {
      transform: translateY(-5px);
    }

    .value-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .value-card h3 {
      font-size: 1.3rem;
      font-weight: 600;
      color: #333;
      margin-bottom: 1rem;
    }

    .value-card p {
      color: #666;
      line-height: 1.6;
    }

    .team {
      margin-bottom: 4rem;
    }

    .team-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 2rem;
    }

    .team-member {
      background: white;
      padding: 2rem;
      border-radius: 16px;
      text-align: center;
      box-shadow: 0 4px 20px rgba(0,0,0,0.1);
      transition: transform 0.3s ease;
    }

    .team-member:hover {
      transform: translateY(-5px);
    }

    .team-member img {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      object-fit: cover;
      margin-bottom: 1rem;
    }

    .team-member h3 {
      font-size: 1.3rem;
      font-weight: 600;
      color: #333;
      margin-bottom: 0.5rem;
    }

    .role {
      color: #667eea;
      font-weight: 600;
      margin-bottom: 1rem !important;
    }

    .team-member p {
      color: #666;
      line-height: 1.6;
    }

    .cta {
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white;
      padding: 4rem 2rem;
      border-radius: 16px;
      text-align: center;
    }

    .cta-content h2 {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .cta-content p {
      font-size: 1.2rem;
      margin-bottom: 2rem;
      opacity: 0.9;
    }

    .btn {
      padding: 0.75rem 2rem;
      border-radius: 25px;
      text-decoration: none;
      font-weight: 600;
      transition: all 0.3s ease;
      display: inline-block;
    }

    .btn-primary {
      background: white;
      color: #667eea;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(255,255,255,0.3);
    }

    @media (max-width: 768px) {
      .page-header h1 {
        font-size: 2.5rem;
      }

      .about-section {
        grid-template-columns: 1fr;
        padding: 2rem;
      }

      .about-image {
        order: -1;
      }

      .cta-content h2 {
        font-size: 2rem;
      }
    }
  `]
})
export class AboutComponent {}