import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import type { Project } from '../data/projects';

/** Sommaire numéroté des projets ; chaque numéro porte la couleur du kita de son projet */
@Component({
  selector: 'app-project-index',
  imports: [DecimalPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'index wrap', role: 'navigation', 'aria-label': 'Sommaire des projets' },
  template: `
    <p class="index__title label">Cinq projets en ligne</p>
    <ol>
      @for (project of projects(); track project.id; let i = $index) {
        <li>
          <a [href]="'#' + project.id">
            <span class="index__n" [class]="'swatch--' + project.accent">{{ i + 1 | number: '2.0-0' }}</span>
            <span class="index__name">{{ project.name }}</span>
            <span class="index__what">{{ project.summary }}</span>
          </a>
        </li>
      }
    </ol>
  `,
})
export class ProjectIndex {
  readonly projects = input.required<Project[]>();
}
