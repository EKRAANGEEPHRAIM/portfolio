import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { hostOf, type Project } from '../data/projects';
import { RevealDirective } from '../shared/reveal.directive';

/** Étude de cas d'un projet : capture, besoin, réalisation, difficulté, accès à la démo */
@Component({
  selector: 'app-project-case',
  imports: [DecimalPipe],
  hostDirectives: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'project wrap', '[id]': 'project().id', '[class]': "'project--' + project().accent" },
  template: `
    @let p = project();
    <header class="project__head">
      <p class="project__n" [class]="'swatch--' + p.accent">{{ position() | number: '2.0-0' }}</p>
      <h2 class="display">{{ p.name }}</h2>
      <p class="project__type">{{ p.type }}</p>
    </header>

    <a class="shot" [href]="p.url" target="_blank" rel="noopener" [attr.aria-label]="'Ouvrir ' + p.name">
      <span class="shot__bar">{{ host() }}</span>
      <img [src]="p.screenshot.src" [width]="p.screenshot.width" [height]="p.screenshot.height"
        loading="lazy" decoding="async" [alt]="p.screenshot.alt">
    </a>

    <div class="project__body">
      <dl class="story">
        <div><dt>Le besoin</dt><dd>{{ p.story.need }}</dd></div>
        <div><dt>Ce que j'ai construit</dt><dd>{{ p.story.built }}</dd></div>
        <div><dt>Le plus difficile</dt><dd>{{ p.story.hardest }}</dd></div>
      </dl>

      <aside class="project__side">
        <ul class="stack">
          @for (tech of p.stack; track tech) { <li>{{ tech }}</li> }
        </ul>
        <p class="demo">
          @if (linkExtra(); as link) {
            {{ link.text }} <a [href]="link.href" target="_blank" rel="noopener">{{ link.linkText }}</a><br>
          }
          {{ p.demo.label }} · <code>{{ p.demo.login }}</code> / <code>{{ p.demo.password }}</code>
          @if (codeExtra(); as extra) {
            <br>{{ extra.text }} <code>{{ extra.code }}</code>
          }
        </p>
        <p class="links">
          <a class="btn btn--small" [href]="p.url" target="_blank" rel="noopener">Ouvrir la démo</a>
          <a class="link-arrow" [href]="p.repo" target="_blank" rel="noopener">Le code</a>
        </p>
      </aside>
    </div>
  `,
})
export class ProjectCase {
  readonly project = input.required<Project>();
  /** Numéro affiché (1 → « 01 ») */
  readonly position = input.required<number>();

  protected readonly host = computed(() => hostOf(this.project().url));

  protected readonly linkExtra = computed(() => {
    const extra = this.project().extra;
    return extra?.kind === 'link' ? extra : null;
  });

  protected readonly codeExtra = computed(() => {
    const extra = this.project().extra;
    return extra?.kind === 'code' ? extra : null;
  });
}
