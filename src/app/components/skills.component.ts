import { Component } from '@angular/core';
import { PORTFOLIO } from '../portfolio-data';

@Component({
  selector: 'app-skills',
  standalone: true,
  template: `
    <section id="skills" class="section section--soft">
      <div class="container">
        <div class="head">
          <span class="eyebrow">What I work with</span>
          <h2 class="section-title">Skills &amp; tools</h2>
          <p class="lead">A snapshot of the technologies I use to bring ideas to life.</p>
        </div>

        <div class="grid">
          @for (group of data.skills; track group.category) {
            <div class="card">
              <h3 class="card__title">{{ group.category }}</h3>
              <div class="tags">
                @for (item of group.items; track item) {
                  <span class="tag">{{ item }}</span>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .head { max-width: 620px; margin-bottom: 48px; }

    .grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;
    }

    .card {
      background: #fff; border: 1px solid var(--border);
      border-radius: 16px; padding: 26px;
      transition: border-color .2s ease, box-shadow .2s ease;
    }
    .card:hover { border-color: var(--sky); box-shadow: var(--shadow); }

    .card__title {
      font-size: .8rem; font-weight: 600; letter-spacing: .08em;
      text-transform: uppercase; color: var(--ink-soft);
      margin-bottom: 18px;
    }

    .tags { display: flex; flex-wrap: wrap; gap: 8px; }
    .tag {
      background: var(--bg-blue); color: var(--blue-deep);
      padding: 6px 13px; border-radius: 8px;
      font-size: .86rem; font-weight: 500;
    }

    @media (max-width: 980px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 600px) { .grid { grid-template-columns: 1fr; } }
  `],
})
export class SkillsComponent {
  data = PORTFOLIO;
}
