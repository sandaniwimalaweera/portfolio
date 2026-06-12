import { Component } from '@angular/core';
import { PORTFOLIO } from '../portfolio-data';

@Component({
  selector: 'app-projects',
  standalone: true,
  template: `
    <section id="projects" class="section">
      <div class="container">
        <div class="head">
          <span class="eyebrow">Selected work</span>
          <h2 class="section-title">Projects</h2>
          <p class="lead">A few things I’ve designed and built recently.</p>
        </div>

        <div class="grid">
          @for (p of data.projects; track p.title; let i = $index) {
            <article class="card">
              <div class="card__top">
                <div class="card__num">{{ (i + 1).toString().padStart(2, '0') }}</div>
                <div class="card__links">
                  @if (p.repo) {
                    <a [href]="p.repo" target="_blank" rel="noopener" aria-label="Source code">Code ↗</a>
                  }
                  @if (p.link) {
                    <a [href]="p.link" target="_blank" rel="noopener" aria-label="Live demo">Live ↗</a>
                  }
                </div>
              </div>

              <h3 class="card__title">{{ p.title }}</h3>
              <p class="card__desc">{{ p.description }}</p>

              <div class="tags">
                @for (t of p.tech; track t) { <span class="tag">{{ t }}</span> }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    .head { max-width: 620px; margin-bottom: 50px; }

    .grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;
    }
    .card {
      display: flex; flex-direction: column;
      background: #fff; border: 1px solid var(--border);
      border-radius: var(--radius); padding: 30px;
      transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
    }
    .card:hover {
      transform: translateY(-6px);
      box-shadow: var(--shadow-hover);
      border-color: var(--sky);
    }
    .card__top {
      display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px;
    }
    .card__num {
      font-family: var(--font-display);
      font-size: 1.6rem; font-weight: 700; color: var(--sky);
    }
    .card__links { display: flex; gap: 14px; }
    .card__links a {
      font-size: .85rem; font-weight: 600; color: var(--blue);
    }
    .card__links a:hover { color: var(--blue-deep); }

    .card__title { font-size: 1.3rem; font-weight: 600; color: var(--ink); margin-bottom: 10px; }
    .card__desc { color: var(--ink-soft); font-size: .96rem; margin-bottom: 22px; flex: 1; }

    .tags { display: flex; flex-wrap: wrap; gap: 8px; }
    .tag {
      background: var(--bg-soft); color: var(--ink-soft);
      border: 1px solid var(--border);
      padding: 6px 13px; border-radius: 100px; font-size: .8rem; font-weight: 500;
    }

    @media (max-width: 900px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 600px) { .grid { grid-template-columns: 1fr; } }
  `],
})
export class ProjectsComponent {
  data = PORTFOLIO;
}
