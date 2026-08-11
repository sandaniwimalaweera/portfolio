import { Component } from '@angular/core';
import { PORTFOLIO } from '../portfolio-data';
import { HeroComponent } from './hero.component';
import { AboutComponent } from './about.component';
import { ServicesComponent } from './services.component';
import { SkillsComponent } from './skills.component';
import { ProjectsComponent } from './projects.component';
import { ExperienceComponent } from './experience.component';
import { ContactComponent } from './contact.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    AboutComponent,
    ServicesComponent,
    SkillsComponent,
    ProjectsComponent,
    ExperienceComponent,
    ContactComponent,
  ],
  template: `
    <app-hero />
    <app-about />
    <app-services />
    <app-skills />
    <app-projects />
    @if (data.experience.length) {
      <app-experience />
    }
    <app-contact />
  `,
  styles: [],
})
export class HomeComponent {
  data = PORTFOLIO;
}
