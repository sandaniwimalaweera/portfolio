import { Component } from '@angular/core';
import { PORTFOLIO } from '../portfolio-data';

@Component({
  selector: 'app-experience',
  standalone: true,
  template: `
    <section id="experience" class="section section--soft">
      <div class="container">
        @if (data.experience.length) {
          <div class="head">
            <span class="eyebrow">Where I’ve been</span>
            <h2 class="section-title">Experience</h2>
          </div>

          <div class="timeline">
            @for (item of data.experience; track item.role + item.company) {
              <div class="item">
                <div class="item__dot"></div>
                <div class="item__body">
                  <div class="item__head">
                    <h3 class="item__role">{{ item.role }}</h3>
                    <span class="item__period">{{ item.period }}</span>
                  </div>
                  <div class="item__company">{{ item.company }}</div>
                  <p class="item__summary">{{ item.summary }}</p>
                </div>
              </div>
            }
          </div>
        }

        @if (data.education.length) {
          <div class="head head--edu">
            <span class="eyebrow">What I’m studying</span>
            <h2 class="section-title">Education</h2>
          </div>

          <div class="timeline">
            @for (item of data.education; track item.role + item.company) {
              <div class="item">
                <div class="item__dot"></div>
                <div class="item__body">
                  <div class="item__head">
                    <h3 class="item__role">{{ item.role }}</h3>
                    <span class="item__period">{{ item.period }}</span>
                  </div>
                  <div class="item__company">{{ item.company }}</div>
                  <p class="item__summary">{{ item.summary }}</p>
                </div>
              </div>
            }
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .head { margin-bottom: 50px; }
    .head--edu { margin-top: 70px; }

    .timeline { position: relative; max-width: 760px; }
    .timeline::before {
      content: ''; position: absolute; left: 7px; top: 6px; bottom: 6px;
      width: 2px; background: var(--sky);
    }
    .item { position: relative; padding-left: 40px; padding-bottom: 38px; }
    .item:last-child { padding-bottom: 0; }
    .item__dot {
      position: absolute; left: 0; top: 6px;
      width: 16px; height: 16px; border-radius: 50%;
      background: #fff; border: 4px solid var(--blue);
    }
    .item__head {
      display: flex; justify-content: space-between; align-items: baseline;
      gap: 12px; flex-wrap: wrap;
    }
    .item__role { font-size: 1.2rem; font-weight: 600; color: var(--ink); }
    .item__period {
      font-size: .85rem; font-weight: 500; color: var(--blue-deep);
      background: var(--bg-blue); padding: 4px 12px; border-radius: 100px;
    }
    .item__company { color: var(--blue); font-weight: 500; margin: 2px 0 10px; }
    .item__summary { color: var(--ink-soft); font-size: .96rem; }
  `],
})
export class ExperienceComponent {
  data = PORTFOLIO;
}
