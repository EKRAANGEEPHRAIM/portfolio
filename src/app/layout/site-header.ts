import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACT, whatsappLink } from '../data/contact';
import { Monogram } from '../shared/monogram';

/** En-tête collant sur fond noir : monogramme, sections, et WhatsApp toujours à portée de pouce */
@Component({
  selector: 'app-site-header',
  imports: [Monogram],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'top' },
  template: `
    <div class="wrap top__inner">
      <a class="brand" href="#" [attr.aria-label]="contact.name + ', haut de page'">
        <app-monogram [size]="34" />
        <span class="brand__name">{{ contact.name }}</span>
      </a>
      <nav class="top__nav" aria-label="Sections">
        <a href="#projets">Projets</a>
        <a href="#parcours">Parcours</a>
        <a href="#methode">Méthode</a>
        <a href="#contact">Contact</a>
      </nav>
      <a class="btn btn--small btn--on-ink" [href]="whatsapp" target="_blank" rel="noopener">WhatsApp</a>
    </div>
  `,
})
export class SiteHeader {
  protected readonly contact = CONTACT;
  protected readonly whatsapp = whatsappLink("Bonjour Ange, j'ai vu votre portfolio.");
}
