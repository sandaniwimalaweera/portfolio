import { Component } from '@angular/core';
import { PORTFOLIO } from '../portfolio-data';

@Component({
  selector: 'app-services',
  standalone: true,
  template: `
    <section id="services" class="section">
      <div class="container">
        <div class="head">
          <span class="eyebrow">What I can do</span>
          <h2 class="section-title">Services</h2>
          <p class="lead">How I can help bring your ideas to life — from idea to a shipped product.</p>
        </div>

        <div class="grid">
          @for (s of data.services; track s.title) {
            <div class="card">
              <h3 class="card__title">{{ s.title }}</h3>
              <p class="card__desc">{{ s.description }}</p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .head { max-width: 620px; margin-bottom: 48px; }

    .grid {
      display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;
    }

    .card {
      background: #fff; border: 1px solid var(--border);
      border-radius: 16px; padding: 28px 24px;
      transition: transform .22s ease, border-color .22s ease, box-shadow .22s ease;
    }
    .card:hover {
      transform: translateY(-5px);
      border-color: var(--sky); box-shadow: var(--shadow);
    }

    .card__title {
      font-size: 1.1rem; font-weight: 600; color: var(--ink);
      margin-bottom: 10px;
    }
    .card__desc {
      color: var(--ink-soft); font-size: .92rem; line-height: 1.6;
    }

    @media (max-width: 980px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 540px) { .grid { grid-template-columns: 1fr; } }
  `],
})
export class ServicesComponent {
  data = PORTFOLIO;
}
