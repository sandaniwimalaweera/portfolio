import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PORTFOLIO } from '../portfolio-data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="nav" [class.nav--scrolled]="scrolled">
      <div class="container nav__inner">
        <a class="brand" routerLink="/" fragment="home">{{ data.name }}<span>.</span></a>

        <nav class="links" [class.links--open]="menuOpen">
          <a routerLink="/" fragment="about"    (click)="close()">About</a>
          <a routerLink="/" fragment="services" (click)="close()">Services</a>
          <a routerLink="/" fragment="skills"   (click)="close()">Skills</a>
          <a routerLink="/" fragment="projects" (click)="close()">Projects</a>
          @if (data.articles.length) {
            <a routerLink="/articles" routerLinkActive="is-active" (click)="close()">Articles</a>
          }
          @if (data.experience.length || data.education.length) {
            <a routerLink="/" fragment="experience" (click)="close()">Experience</a>
          }
          <a routerLink="/" fragment="contact" (click)="close()" class="links__cta">Contact</a>
        </nav>

        <button class="burger" (click)="menuOpen = !menuOpen" aria-label="Menu">
          <span [class.x1]="menuOpen"></span>
          <span [class.x2]="menuOpen"></span>
          <span [class.x3]="menuOpen"></span>
        </button>
      </div>
    </header>
  `,
  styles: [`
    .nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 50;
      transition: background .3s ease, box-shadow .3s ease, padding .3s ease;
      padding: 18px 0;
    }
    .nav--scrolled {
      background: rgba(255,255,255,.85);
      backdrop-filter: blur(14px);
      box-shadow: 0 6px 24px rgba(47,107,255,.07);
      padding: 12px 0;
    }
    .nav__inner { display: flex; align-items: center; justify-content: space-between; }

    .brand {
      font-family: var(--font-display);
      font-size: 1.5rem; font-weight: 700; color: var(--ink);
    }
    .brand span { color: var(--blue); }

    .links { display: flex; align-items: center; gap: 30px; }
    .links a {
      font-size: .82rem; font-weight: 500; color: var(--ink-soft);
      transition: color .2s ease; position: relative;
    }
    .links a:hover { color: var(--blue); }
    .links a.is-active { color: var(--blue); font-weight: 600; }
    .links__cta {
      background: #fff; color: var(--blue) !important;
      border: 1px solid var(--blue);
      padding: 9px 20px; border-radius: 100px;
      box-shadow: 0 8px 18px rgba(47,107,255,.28);
    }
    .links__cta:hover { color: var(--blue) !important; transform: translateY(-1px); }

    .burger {
      display: none; flex-direction: column; gap: 5px;
      background: none; border: 0; cursor: pointer; padding: 6px;
    }
    .burger span {
      width: 24px; height: 2px; background: var(--ink); border-radius: 2px;
      transition: transform .3s ease, opacity .3s ease;
    }
    .burger .x1 { transform: translateY(7px) rotate(45deg); }
    .burger .x2 { opacity: 0; }
    .burger .x3 { transform: translateY(-7px) rotate(-45deg); }

    @media (max-width: 820px) {
      .burger { display: flex; }
      .links {
        position: absolute; top: 100%; right: 16px; left: 16px;
        flex-direction: column; gap: 18px; align-items: flex-start;
        background: #fff; border: 1px solid var(--border);
        border-radius: 18px; padding: 24px;
        box-shadow: 0 20px 50px rgba(47,107,255,.14);
        opacity: 0; transform: translateY(-10px); pointer-events: none;
        transition: opacity .25s ease, transform .25s ease;
      }
      .links--open { opacity: 1; transform: translateY(10px); pointer-events: auto; }
      .links__cta { align-self: stretch; text-align: center; }
    }
  `],
})
export class NavbarComponent {
  data = PORTFOLIO;
  scrolled = false;
  menuOpen = false;

  @HostListener('window:scroll')
  onScroll() { this.scrolled = window.scrollY > 30; }

  close() { this.menuOpen = false; }
}
