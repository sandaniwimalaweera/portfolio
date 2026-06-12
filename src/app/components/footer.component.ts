import { Component } from '@angular/core';
import { PORTFOLIO } from '../portfolio-data';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="container footer__inner">
        <a class="brand" href="#home">{{ data.name }}<span>.</span></a>
        <p class="footer__copy">© {{ year }} {{ data.fullName }}.</p>
        <a href="#home" class="footer__top">Back to top ↑</a>
      </div>
    </footer>
  `,
  styles: [`
    .footer { border-top: 1px solid var(--border); padding: 34px 0; background: #fff; }
    .footer__inner {
      display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
    }
    .brand { font-family: var(--font-display); font-size: 1.3rem; font-weight: 700; color: var(--ink); }
    .brand span { color: var(--blue); }
    .footer__copy { color: var(--ink-muted); font-size: .9rem; }
    .footer__top { color: var(--blue); font-weight: 500; font-size: .9rem; }
    .footer__top:hover { color: var(--blue-deep); }
    @media (max-width: 540px) { .footer__inner { justify-content: center; text-align: center; } }
  `],
})
export class FooterComponent {
  data = PORTFOLIO;
  year = new Date().getFullYear();
}
