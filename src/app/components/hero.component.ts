import { Component, HostListener } from '@angular/core';
import { PORTFOLIO } from '../portfolio-data';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section id="home" class="hero" [style.--mx.%]="mx" [style.--my.%]="my">
      <!-- animated mesh + cursor spotlight -->
      <div class="mesh"></div>
      <div class="spotlight"></div>

      <div class="container">
        <div class="bento">

          <!-- ░░ INTRO TILE ░░ -->
          <div class="tile tile--intro">
            @if (data.heroStatus) {
              <span class="status"><i class="dot"></i>{{ data.heroStatus }}</span>
            }
            <p class="hi">Hi, I’m {{ data.fullName }}</p>
            <h1 class="name">{{ data.name }}</h1>
            <p class="role">
              <span class="role__bar"></span>{{ data.role }}
            </p>
            <p class="tag">
              {{ data.tagline }} <span class="hl">{{ data.taglineHighlight }}</span>
            </p>

            <div class="actions">
              <a href="#contact"  class="btn btn-contact">Get in touch</a>
              @if (data.resumeUrl) {
                <a [href]="data.resumeUrl" target="_blank" class="btn btn-ghost">Resume ↓</a>
              }
            </div>

            <div class="socials">
              @if (data.socials.github)    { <a [href]="data.socials.github"    target="_blank" rel="noopener">GitHub</a> }
              @if (data.socials.linkedin)  { <a [href]="data.socials.linkedin"  target="_blank" rel="noopener">LinkedIn</a> }
              @if (data.socials.twitter)   { <a [href]="data.socials.twitter"   target="_blank" rel="noopener">Twitter</a> }
              @if (data.socials.instagram) { <a [href]="data.socials.instagram" target="_blank" rel="noopener">Instagram</a> }
            </div>
          </div>

          <!-- ░░ PHOTO TILE ░░ -->
          <div class="tile tile--photo">
            @if (data.heroImage && imageOk) {
              <img class="photo" [src]="data.heroImage" [alt]="data.fullName" (error)="imageOk = false">
            } @else {
              <div class="photo photo--ph">{{ initials }}</div>
            }
            <div class="photo__glow"></div>
          </div>

          <!-- ░░ STATS TILE ░░ -->
          <div class="tile tile--stats">
            @for (s of data.about.stats; track s.label) {
              <div class="stat">
                <span class="stat__v">{{ s.value }}</span>
                <span class="stat__l">{{ s.label }}</span>
              </div>
            }
          </div>

          <!-- ░░ CTA TILE ░░ -->
          <a href="#contact" class="tile tile--cta">
            <span class="cta__small">Got an idea?</span>
            <span class="cta__big">Let’s build it together</span>
            <span class="cta__arrow">→</span>
          </a>

        </div>
      </div>

      <a href="#about" class="scroll" aria-label="Scroll down">
        <span class="scroll__txt">Scroll</span>
        <span class="scroll__line"></span>
      </a>
    </section>
  `,
  styles: [`
    .hero {
      position: relative; overflow: hidden;
      min-height: 100vh; display: flex; align-items: center;
      padding: 120px 0 90px;
      background:
        radial-gradient(1200px 600px at 80% -10%, #e3edff 0, transparent 60%),
        radial-gradient(1000px 700px at -10% 110%, #eef4ff 0, transparent 55%),
        #ffffff;
    }

    /* moving soft blobs */
    .mesh {
      position: absolute; inset: -20%;
      background:
        radial-gradient(420px 420px at 20% 30%, rgba(122,167,255,.30), transparent 60%),
        radial-gradient(380px 380px at 75% 65%, rgba(188,214,255,.40), transparent 60%);
      filter: blur(20px);
      animation: drift 16s ease-in-out infinite alternate;
      z-index: 0;
    }
    @keyframes drift {
      0%   { transform: translate(0,0) scale(1); }
      100% { transform: translate(40px,-30px) scale(1.08); }
    }

    /* cursor spotlight */
    .spotlight {
      position: absolute; inset: 0; z-index: 0; pointer-events: none;
      background: radial-gradient(420px 420px at var(--mx,50%) var(--my,40%),
                  rgba(47,107,255,.10), transparent 65%);
      transition: background .12s ease;
    }

    .container { position: relative; z-index: 2; }

    /* ── BENTO GRID ───────────────────────────── */
    .bento {
      display: grid;
      grid-template-columns: repeat(12, 1fr);
      grid-auto-rows: minmax(0, auto);
      gap: 18px;
    }
    .tile {
      background: rgba(255,255,255,.72);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: 26px;
      box-shadow: 0 18px 50px rgba(47,107,255,.08);
      transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;
    }

    .tile--intro {
      grid-column: span 8; grid-row: 1;
      padding: 44px 46px;
      display: flex; flex-direction: column; align-items: flex-start;
    }
    .tile--photo {
      grid-column: span 4; grid-row: 1 / span 2;
      position: relative; overflow: hidden; padding: 0;
      min-height: 420px;
    }
    .tile--stats { grid-column: span 5; grid-row: 2;
      display: grid; grid-template-columns: repeat(3,1fr);
      padding: 26px 30px; align-items: center;
    }
    .tile--cta {
      grid-column: span 3; grid-row: 2;
      padding: 26px 28px;
      display: flex; flex-direction: column; justify-content: center;
      color: #fff; border: 0;
      background: linear-gradient(135deg, #2f6bff 0%, #1d4ed8 100%);
      box-shadow: 0 18px 40px rgba(47,107,255,.32);
      position: relative; overflow: hidden;
    }
    .tile:hover { transform: translateY(-5px); box-shadow: 0 26px 60px rgba(47,107,255,.16); }
    .tile--cta:hover { transform: translateY(-5px); }

    /* ── INTRO CONTENT ── */
    .status {
      display: inline-flex; align-items: center; gap: 9px;
      background: #fff; border: 1px solid var(--border);
      padding: 7px 16px; border-radius: 100px;
      font-size: .82rem; font-weight: 600; color: var(--ink-soft);
      box-shadow: var(--shadow); margin-bottom: 22px;
    }
    .dot {
      width: 9px; height: 9px; border-radius: 50%; background: #18c07a;
      box-shadow: 0 0 0 0 rgba(24,192,122,.6); animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0%   { box-shadow: 0 0 0 0 rgba(24,192,122,.55); }
      70%  { box-shadow: 0 0 0 10px rgba(24,192,122,0); }
      100% { box-shadow: 0 0 0 0 rgba(24,192,122,0); }
    }

    .hi { color: var(--ink-soft); font-weight: 500; margin-bottom: 12px; }
    .name {
      font-family: var(--font-display); font-weight: 800;
      font-size: clamp(3rem, 7vw, 6rem); line-height: .92; letter-spacing: -2px;
      background: linear-gradient(120deg,#1d4ed8 0%,#2f6bff 45%,#7aa7ff 100%);
      -webkit-background-clip: text; background-clip: text; color: transparent;
      margin-bottom: 14px;
    }
    .role {
      display: flex; align-items: center; gap: 12px;
      font-size: clamp(1.05rem,2vw,1.35rem); font-weight: 600; color: var(--ink);
      margin-bottom: 16px;
    }
    .role__bar { width: 34px; height: 3px; border-radius: 3px; background: var(--blue); }
    .tag { color: var(--ink-soft); max-width: 520px; margin-bottom: 30px; font-size: 1.05rem; }
    .hl { color: var(--blue-deep); font-weight: 600;
      background: linear-gradient(transparent 65%, #cfe0ff 0); }

    .actions { display: flex; gap: 13px; flex-wrap: wrap; margin-bottom: 26px; }

    .btn-contact {
      position: relative;
      color: #fff;
      background: linear-gradient(135deg, #2f6bff 0%, #6f3bff 100%);
      background-size: 200% 100%;
      box-shadow: 0 12px 28px rgba(80,70,255,.34);
      transition: background-position .4s ease, transform .2s ease, box-shadow .2s ease;
    }
    .btn-contact:hover {
      background-position: 100% 0;
      transform: translateY(-2px);
      box-shadow: 0 18px 36px rgba(80,70,255,.45);
    }
    .socials { display: flex; gap: 20px; flex-wrap: wrap; }
    .socials a {
      font-size: .9rem; font-weight: 500; color: var(--ink-muted);
      border-bottom: 1px solid transparent; transition: all .2s ease;
    }
    .socials a:hover { color: var(--blue); border-color: var(--blue); }

    /* ── PHOTO ── */
    .photo {
      position: absolute; inset: 0; width: 100%; height: 100%;
      object-fit: cover; z-index: 1;
    }
    .photo--ph {
      display: flex; align-items: center; justify-content: center;
      font-family: var(--font-display); font-size: 5rem; font-weight: 800; color: #fff;
      background: linear-gradient(135deg,#2f6bff,#7aa7ff);
    }
    .photo__glow {
      position: absolute; inset: auto -30% -40% -30%; height: 70%; z-index: 2;
      background: linear-gradient(180deg, transparent, rgba(15,30,61,.55));
      pointer-events: none;
    }

    /* ── STATS ── */
    .stat { text-align: center; }
    .stat + .stat { border-left: 1px solid var(--border); }
    .stat__v {
      display: block; font-family: var(--font-display);
      font-size: 2.1rem; font-weight: 700; color: var(--blue-deep); line-height: 1;
    }
    .stat__l { font-size: .82rem; color: var(--ink-soft); font-weight: 500; }

    /* ── CTA ── */
    .cta__small { font-size: .85rem; opacity: .85; }
    .cta__big { font-family: var(--font-display); font-size: 1.4rem; font-weight: 700; line-height: 1.15; margin: 4px 0 10px; }
    .cta__arrow { font-size: 1.6rem; transition: transform .3s ease; }
    .tile--cta:hover .cta__arrow { transform: translateX(8px); }

    /* ── SCROLL CUE ── */
    .scroll {
      position: absolute; left: 50%; bottom: 24px; transform: translateX(-50%);
      z-index: 3; display: flex; flex-direction: column; align-items: center; gap: 8px;
      color: var(--ink-muted); font-size: .72rem; letter-spacing: .2em; text-transform: uppercase;
    }
    .scroll__line { width: 1px; height: 34px; background: linear-gradient(var(--blue), transparent);
      animation: slide 1.8s ease-in-out infinite; }
    @keyframes slide { 0%,100%{ opacity:.3; transform: scaleY(.6);} 50%{ opacity:1; transform: scaleY(1);} }

    /* ── RESPONSIVE ── */
    @media (max-width: 980px) {
      .tile--intro { grid-column: 1 / -1; grid-row: auto; padding: 34px 30px; }
      .tile--photo { grid-column: 1 / -1; grid-row: auto; min-height: 360px; }
      .tile--stats { grid-column: 1 / -1; grid-row: auto; }
      .tile--cta   { grid-column: 1 / -1; grid-row: auto; }
    }
    @media (max-width: 540px) {
      .hero { padding: 110px 0 80px; }
      .name { font-size: clamp(2.6rem,14vw,4rem); }
      .scroll { display: none; }
    }
  `],
})
export class HeroComponent {
  data = PORTFOLIO;
  imageOk = true;
  mx = 50;
  my = 40;

  get initials(): string {
    return (this.data.fullName || this.data.name)
      .split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  }

  @HostListener('mousemove', ['$event'])
  onMove(e: MouseEvent) {
    this.mx = (e.clientX / window.innerWidth) * 100;
    this.my = (e.clientY / window.innerHeight) * 100;
  }
}
