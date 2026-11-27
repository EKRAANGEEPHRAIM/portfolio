import { afterNextRender, ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { CONTACT, whatsappLink } from '../data/contact';
import { KitaBand } from '../shared/kita-band';

@Component({
  selector: 'app-hero',
  imports: [KitaBand],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'hero' },
  template: `
    <div class="wrap hero__inner">
      <div>
        <p class="hero__where label">
          <span>{{ contact.city }}, {{ contact.country }}</span>
          @if (localTime(); as time) {
            <span>Il est {{ time }} ici</span>
          }
          <span class="available">Disponible pour des missions</span>
        </p>
        <h1 class="display">
          Je construis les applications <span class="gold">qui font tourner</span> un commerce.
        </h1>
        <p class="lead">
          Prise de rendez-vous, facturation, service client, suivi de projets.
          Voici cinq produits complets, en ligne, avec leurs comptes de démonstration&nbsp;:
          ne me croyez pas sur parole, testez-les.
        </p>
        <div class="hero__actions">
          <a class="btn btn--on-ink" [href]="whatsapp" target="_blank" rel="noopener">Parler de votre projet sur WhatsApp</a>
          <a class="link-arrow" href="#projets">Voir les cinq projets</a>
        </div>
      </div>

      <figure class="portrait">
        <div class="portrait__weave"><app-kita-band [height]="48" /></div>
        <img src="assets/ange-ekra.jpg" width="600" height="792" fetchpriority="high"
          alt="Portrait en noir et blanc d'Ange Ephraïm Ekra, en veste et chemise">
        <figcaption class="label">{{ contact.name }} · Angular &amp; NestJS</figcaption>
      </figure>
    </div>
    <app-kita-band [height]="20" />
  `,
})
export class Hero {
  protected readonly contact = CONTACT;
  protected readonly whatsapp = whatsappLink("Bonjour Ange, j'aimerais vous parler d'un projet.");

  /** Heure d'Abidjan, calculée dans le navigateur seulement (absente de la page pré-rendue) */
  protected readonly localTime = signal<string | null>(null);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const format = new Intl.DateTimeFormat('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: CONTACT.timeZone,
      });
      const tick = () => this.localTime.set(format.format(new Date()).replace(':', ' h '));
      tick();
      const timer = setInterval(tick, 30_000);
      destroyRef.onDestroy(() => clearInterval(timer));
    });
  }
}
