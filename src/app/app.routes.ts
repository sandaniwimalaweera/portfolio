import { Routes } from '@angular/router';
import { HomeComponent } from './components/home.component';
import { ArticlesComponent } from './components/articles.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'SandaniW - Full-Stack Developer' },
  { path: 'articles', component: ArticlesComponent, title: 'Articles - SandaniW' },
  { path: '**', redirectTo: '' },
];
