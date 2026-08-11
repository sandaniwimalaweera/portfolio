import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PORTFOLIO } from '../portfolio-data';

@Component({
  selector: 'app-articles',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section id="articles" class="section page">
      <div class="container">
        <div class="head">
          <a class="back" routerLink="/">← Back to home</a>
          <span class="eyebrow">Writing</span>
          <h2 class="section-title">Articles</h2>
          <p class="lead">
            Things I've written about while learning and building - mostly backend,
            security, and DevOps topics explained the way I wish they'd been explained to me.
          </p>
        </div>

        <div class="grid">
          @for (a of data.articles; track a.link) {
            <a class="card" [href]="a.link" target="_blank" rel="noopener">
              <div class="thumb">
                @if (a.image) {
                  <img [src]="a.image" [alt]="a.title" loading="lazy" />
                } @else {
                  <span class="thumb__fallback">{{ a.title.charAt(0) }}</span>
                }
                <span class="badge">{{ a.platform }}</span>
              </div>

              <div class="body">
                @if (a.date) { <span class="date">{{ a.date }}</span> }
                <h3 class="card__title">{{ a.title }}</h3>
                <p class="card__desc">{{ a.description }}</p>

                @if (a.tags?.length) {
                  <div class="tags">
                    @for (t of a.tags; track t) { <span class="tag">{{ t }}</span> }
                  </div>
                }

                <span class="read">Read article ↗</span>
              </div>
            </a>
          }
        </div>

        @if (data.articlesProfile) {
          <div class="more">
            <a class="more__btn" [href]="data.articlesProfile" target="_blank" rel="noopener">
              View all on Medium ↗
            </a>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    /* extra top space: this page has no hero under the fixed navbar */
    .page { padding-top: 140px; }

    .head { max-width: 640px; margin-bottom: 50px; }
    .back {
      display: inline-block; margin-bottom: 22px;
      font-size: .88rem; font-weight: 600; color: var(--blue);
    }
    .back:hover { color: var(--blue-deep); }

    .grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;
    }
    .card {
      display: flex; flex-direction: column; overflow: hidden;
      background: #fff; border: 1px solid var(--border);
      border-radius: var(--radius);
      transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
    }
    .card:hover {
      transform: translateY(-6px);
      box-shadow: var(--shadow-hover);
      border-color: var(--sky);
    }

    .thumb {
      position: relative; aspect-ratio: 16 / 9;
      background: var(--bg-blue); overflow: hidden;
    }
    .thumb img {
      width: 100%; height: 100%; object-fit: cover; display: block;
      transition: transform .35s ease;
    }
    .card:hover .thumb img { transform: scale(1.05); }
    .thumb__fallback {
      position: absolute; inset: 0;
      display: flex; align-items: center; justify-content: center;
      font-family: var(--font-display);
      font-size: 3rem; font-weight: 700; color: var(--blue);
      background: linear-gradient(135deg, var(--bg-blue), var(--bg-soft));
    }
    .badge {
      position: absolute; top: 12px; left: 12px;
      background: rgba(255,255,255,.92); color: var(--blue);
      padding: 5px 12px; border-radius: 100px;
      font-size: .72rem; font-weight: 600; letter-spacing: .02em;
      backdrop-filter: blur(6px);
    }

    .body { display: flex; flex-direction: column; flex: 1; padding: 24px; }
    .date { font-size: .8rem; color: var(--ink-muted); margin-bottom: 8px; }

    .card__title { font-size: 1.1rem; font-weight: 600; color: var(--ink); margin-bottom: 10px; line-height: 1.35; }
    .card__desc { color: var(--ink-soft); font-size: .92rem; margin-bottom: 18px; flex: 1; }

    .tags { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 18px; }
    .tag {
      background: var(--bg-soft); color: var(--ink-soft);
      border: 1px solid var(--border);
      padding: 5px 12px; border-radius: 100px; font-size: .76rem; font-weight: 500;
    }

    .read { font-size: .85rem; font-weight: 600; color: var(--blue); margin-top: auto; }
    .card:hover .read { color: var(--blue-deep); }

    .more { display: flex; justify-content: center; margin-top: 44px; }
    .more__btn {
      display: inline-block;
      background: #fff; color: var(--blue);
      border: 1px solid var(--blue);
      padding: 12px 28px; border-radius: 100px;
      font-size: .88rem; font-weight: 600;
      transition: transform .2s ease, box-shadow .2s ease;
    }
    .more__btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 22px rgba(47,107,255,.22);
    }

    @media (max-width: 900px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 600px) {
      .page { padding-top: 110px; }
      .grid { grid-template-columns: 1fr; }
    }
  `],
})
export class ArticlesComponent {
  data = PORTFOLIO;
}
