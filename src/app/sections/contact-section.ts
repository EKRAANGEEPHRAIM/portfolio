import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACT, whatsappLink } from '../data/contact';

/** Contact sur fond or : le dernier écran de la page doit donner envie d'écrire */
@Component({
  selector: 'app-contact-section',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'contact', id: 'contact' },
  template: `
    <div class="wrap contact__inner">
      <h2 class="display">Un projet, ou juste une idée&nbsp;?</h2>
      <p class="lead">Écrivez-moi&nbsp;: je réponds rapidement, et la première discussion ne vous engage à rien.</p>
      <ul class="contact__list">
        <li>
          <span class="label">WhatsApp</span>
          <a [href]="whatsapp" target="_blank" rel="noopener">{{ contact.whatsappDisplay }}</a>
        </li>
        <li>
          <span class="label">E-mail</span>
          <a [href]="'mailto:' + contact.email">{{ contact.email }}</a>
        </li>
        <li>
          <span class="label">GitHub</span>
          <a [href]="contact.github" target="_blank" rel="noopener">{{ githubLabel }}</a>
        </li>
      </ul>
    </div>
  `,
})
export class ContactSection {
  protected readonly contact = CONTACT;
  protected readonly whatsapp = whatsappLink("Bonjour Ange, j'aimerais vous parler d'un projet.");
  protected readonly githubLabel = CONTACT.github.replace('https://', '');
}
