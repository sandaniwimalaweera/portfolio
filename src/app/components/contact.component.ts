import { Component } from '@angular/core';
import { PORTFOLIO } from '../portfolio-data';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
    <section id="contact" class="section">
      <div class="container">
        <div class="cta">
          <div class="blob"></div>
          <span class="eyebrow eyebrow--light">Contact</span>
          <h2 class="cta__title">{{ data.contact.heading }}</h2>
          <p class="cta__text">{{ data.contact.text }}</p>

          <a [href]="'mailto:' + data.email" class="btn cta__btn">{{ data.email }} ✉</a>

          <div class="cta__socials">
            @if (data.socials.github)    { <a [href]="data.socials.github"    target="_blank" rel="noopener">GitHub</a> }
            @if (data.socials.linkedin)  { <a [href]="data.socials.linkedin"  target="_blank" rel="noopener">LinkedIn</a> }
            @if (data.socials.twitter)   { <a [href]="data.socials.twitter"   target="_blank" rel="noopener">Twitter</a> }
            @if (data.socials.instagram) { <a [href]="data.socials.instagram" target="_blank" rel="noopener">Instagram</a> }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .cta {
      position: relative; overflow: hidden; text-align: center;
      background: linear-gradient(135deg, #2f6bff 0%, #1d4ed8 100%);
      border-radius: 32px; padding: 80px 30px;
      box-shadow: 0 30px 60px rgba(47,107,255,.28);
    }
    .blob {
      position: absolute; width: 360px; height: 360px; border-radius: 50%;
      background: rgba(255,255,255,.12); filter: blur(20px);
      top: -120px; right: -80px;
    }
    .eyebrow--light { color: #bcd6ff; position: relative; z-index: 2; }
    .cta__title {
      position: relative; z-index: 2;
      font-family: var(--font-display);
      font-size: clamp(2rem, 4.5vw, 3.2rem); font-weight: 700; color: #fff;
      margin-bottom: 16px;
    }
    .cta__text {
      position: relative; z-index: 2;
      color: #dceaff; max-width: 480px; margin: 0 auto 34px; font-size: 1.05rem;
    }
    .cta__btn {
      position: relative; z-index: 2;
      background: #fff; color: var(--blue-deep);
      font-weight: 600; box-shadow: 0 14px 30px rgba(0,0,0,.18);
    }
    .cta__btn:hover { transform: translateY(-2px); }

    .cta__socials {
      position: relative; z-index: 2;
      display: flex; gap: 24px; justify-content: center; margin-top: 30px;
    }
    .cta__socials a {
      color: #cfe0ff; font-weight: 500; font-size: .92rem;
      border-bottom: 1px solid transparent; transition: all .2s ease;
    }
    .cta__socials a:hover { color: #fff; border-color: #fff; }
  `],
})
export class ContactComponent {
  data = PORTFOLIO;
}
