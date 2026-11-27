import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../shared/reveal.directive';

/** « Comment on travaille ensemble » : quatre étapes, numérotées par le CSS */
@Component({
  selector: 'app-method',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'method', id: 'methode' },
  template: `
    <div class="wrap">
      <h2 class="display">Comment on travaille ensemble</h2>
      <ol class="steps">
        @for (step of steps; track step.title) {
          <li appReveal>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </li>
        }
      </ol>
    </div>
  `,
})
export class Method {
  protected readonly steps = [
    {
      title: 'On en parle',
      text: 'Sur WhatsApp ou en appel : votre activité, ce qui vous fait perdre du temps, ce que vos clients vous demandent.',
    },
    {
      title: 'Je vous montre avant de coder',
      text: "Une maquette des écrans principaux, pour valider ensemble le parcours avant d'écrire la première ligne.",
    },
    {
      title: 'Vous testez au fur et à mesure',
      text: "L'application est en ligne dès les premières étapes : vous l'essayez sur votre téléphone et vous me dites ce qui ne va pas.",
    },
    {
      title: 'Mise en ligne et suite',
      text: 'Votre nom de domaine, vos comptes, une prise en main avec votre équipe. Je reste joignable après la livraison.',
    },
  ];
}
