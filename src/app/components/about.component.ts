import { Component } from '@angular/core';
import { PORTFOLIO } from '../portfolio-data';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <section id="about" class="section">
      <div class="container about">
        <div class="about__text">
          <span class="eyebrow">Who I am</span>
          <h2 class="section-title">{{ data.about.heading }}</h2>
          @for (p of data.about.paragraphs; track p) {
            <p class="lead about__p">{{ p }}</p>
          }
        </div>

        <div class="about__stats">
          @for (s of data.about.stats; track s.label) {
            <div class="stat">
              <div class="stat__value">{{ s.value }}</div>
              <div class="stat__label">{{ s.label }}</div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .about {
      display: grid; grid-template-columns: 1.4fr 1fr; gap: 60px; align-items: center;
    }
    .about__p { margin-bottom: 16px; }

    .about__stats { display: grid; gap: 18px; }
    .stat {
      background: var(--bg-blue);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 28px 30px;
      transition: transform .25s ease, box-shadow .25s ease;
    }
    .stat:hover { transform: translateY(-4px); box-shadow: var(--shadow); }
    .stat__value {
      font-family: var(--font-display);
      font-size: 2.6rem; font-weight: 700; color: var(--blue-deep); line-height: 1;
    }
    .stat__label { color: var(--ink-soft); font-weight: 500; margin-top: 6px; }

    @media (max-width: 860px) {
      .about { grid-template-columns: 1fr; gap: 36px; }
      .about__stats { grid-template-columns: repeat(3, 1fr); }
      .stat { padding: 20px; }
      .stat__value { font-size: 2rem; }
    }
    @media (max-width: 520px) {
      .about__stats { grid-template-columns: 1fr; }
    }
  `],
})
export class AboutComponent {
  data = PORTFOLIO;
}
