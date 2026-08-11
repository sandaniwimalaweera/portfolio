import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PORTFOLIO } from './portfolio-data';
import { NavbarComponent } from './components/navbar.component';
import { FooterComponent } from './components/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
  ],
  template: `
    <app-navbar />
    <main>
      <router-outlet />
    </main>
    <app-footer />
  `,
  styles: [],
})
export class AppComponent {
  data = PORTFOLIO;
}
