import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * Monogramme « AE » : un A or, un E écru dont la barre du milieu est brique,
 * et en pied une lisière tissée aux quatre couleurs du kita.
 */
@Component({
  selector: 'app-monogram',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'monogram' },
  template: `
    <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 48 48" role="img" aria-label="Monogramme AE">
      <rect width="48" height="48" rx="6" fill="#121110" />
      <path fill="#E0A526" fill-rule="evenodd"
        d="M6 36 L14 9 H18.6 L26.6 36 H21.9 L20.2 30 H12.4 L10.7 36 Z M13.5 26 H19.1 L16.3 16 Z" />
      <rect x="28.5" y="9" width="4.2" height="27" fill="#F4EDE0" />
      <rect x="28.5" y="9" width="13.5" height="4.2" fill="#F4EDE0" />
      <rect x="28.5" y="20.4" width="10.5" height="4.2" fill="#C4502F" />
      <rect x="28.5" y="31.8" width="13.5" height="4.2" fill="#F4EDE0" />
      <!-- lisière tissée -->
      <rect x="6" y="40" width="9" height="3" fill="#E0A526" />
      <rect x="15" y="40" width="9" height="3" fill="#2E7D4A" />
      <rect x="24" y="40" width="9" height="3" fill="#C4502F" />
      <rect x="33" y="40" width="9" height="3" fill="#F4EDE0" />
    </svg>
  `,
})
export class Monogram {
  readonly size = input(36);
}
