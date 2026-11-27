import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ABOUT, CONTACT } from '../data/contact';
import { RevealDirective } from '../shared/reveal.directive';

/** « Qui je suis » : le parcours, en quelques phrases */
@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'about', id: 'parcours' },
  template: `
    <div class="wrap about__inner">
      <h2 class="display">Appris seul, <span class="gold">construit</span> pour d'ici.</h2>
      <div appReveal>
        @for (paragraph of about; track $index) {
          <p>{{ paragraph }}</p>
        }
        <span class="label">{{ contact.name }} · {{ contact.city }}</span>
      </div>
    </div>
  `,
})
export class About {
  protected readonly about = ABOUT;
  protected readonly contact = CONTACT;
}
