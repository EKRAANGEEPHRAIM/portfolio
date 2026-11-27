import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

let nextId = 0;

/**
 * Bande tissée inspirée du kita : des blocs de motifs différents mis bout à bout,
 * comme les bandes étroites cousues ensemble d'un pagne. Sert d'en-tête, de séparateur et de lisière.
 * Le motif mesure 16 px de haut ; `height` l'agrandit sans le déformer.
 */
@Component({
  selector: 'app-kita-band',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'kita-band', 'aria-hidden': 'true', '[style.height.px]': 'height()' },
  template: `
    <svg width="100%" [attr.height]="height()" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern [attr.id]="id" width="128" height="16" patternUnits="userSpaceOnUse"
          [attr.patternTransform]="'scale(' + scale() + ')'">
          <!-- or rayé de noir -->
          <rect x="0" width="32" height="16" fill="#E0A526" />
          <rect x="5" width="2" height="16" fill="#121110" />
          <rect x="13" width="2" height="16" fill="#121110" />
          <rect x="21" width="2" height="16" fill="#121110" />
          <!-- vert à damier écru -->
          <rect x="32" width="32" height="16" fill="#1E5631" />
          <rect x="36" y="4" width="4" height="4" fill="#F4EDE0" />
          <rect x="44" y="8" width="4" height="4" fill="#F4EDE0" />
          <rect x="52" y="4" width="4" height="4" fill="#F4EDE0" />
          <rect x="60" y="8" width="4" height="4" fill="#F4EDE0" />
          <!-- noir à carreaux brique -->
          <rect x="64" width="32" height="16" fill="#121110" />
          <rect x="64" width="8" height="8" fill="#C4502F" />
          <rect x="72" y="8" width="8" height="8" fill="#C4502F" />
          <rect x="80" width="8" height="8" fill="#C4502F" />
          <rect x="88" y="8" width="8" height="8" fill="#C4502F" />
          <!-- brique à zigzag or -->
          <rect x="96" width="32" height="16" fill="#C4502F" />
          <polyline points="96,12 104,4 112,12 120,4 128,12" fill="none" stroke="#E0A526" stroke-width="2.5" />
        </pattern>
      </defs>
      <rect width="100%" [attr.height]="height()" [attr.fill]="'url(#' + id + ')'" />
    </svg>
  `,
})
export class KitaBand {
  /** Hauteur en pixels (16 par défaut) */
  readonly height = input(16);

  protected readonly id = `kita-${nextId++}`;
  protected readonly scale = computed(() => this.height() / 16);
}
