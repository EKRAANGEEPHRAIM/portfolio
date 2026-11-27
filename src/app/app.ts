import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACT } from './data/contact';
import { PROJECTS } from './data/projects';
import { SiteHeader } from './layout/site-header';
import { About } from './sections/about';
import { ContactSection } from './sections/contact-section';
import { Hero } from './sections/hero';
import { Method } from './sections/method';
import { ProjectCase } from './sections/project-case';
import { ProjectIndex } from './sections/project-index';
import { KitaBand } from './shared/kita-band';
import { Monogram } from './shared/monogram';

/**
 * Portfolio en une page, pré-rendu en HTML statique au build (SSG) :
 * le visiteur reçoit le texte tout de suite, Angular prend le relais ensuite.
 */
@Component({
  selector: 'app-root',
  imports: [SiteHeader, Hero, ProjectIndex, ProjectCase, About, Method, ContactSection, KitaBand, Monogram],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="skip" href="#projets">Aller aux projets</a>
    <app-site-header />

    <main>
      <app-hero />
      <app-project-index [projects]="projects" />

      <div id="projets" class="projects">
        @for (project of projects; track project.id; let i = $index) {
          <app-project-case [project]="project" [position]="i + 1" />
        }
        <p class="note wrap">
          Les serveurs des démos sont hébergés gratuitement&nbsp;: la première ouverture peut prendre une trentaine de
          secondes, le temps qu'ils se réveillent.
        </p>
      </div>

      <app-kita-band [height]="20" />
      <app-about />
      <app-method />
      <app-contact-section />
    </main>

    <footer class="foot">
      <app-kita-band [height]="12" />
      <div class="wrap foot__inner">
        <span class="brand">
          <app-monogram [size]="28" />
          <span class="brand__name">{{ contact.name }}</span>
        </span>
        <p>{{ contact.role }} · {{ contact.city }}, {{ contact.country }}</p>
        <p>Fait avec Angular, pré-rendu pour s'ouvrir vite, même en 3G.</p>
      </div>
    </footer>
  `,
})
export class App {
  protected readonly projects = PROJECTS;
  protected readonly contact = CONTACT;
}
