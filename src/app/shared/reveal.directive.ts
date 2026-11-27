import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';

/**
 * Fait apparaître un bloc en douceur quand il arrive à l'écran.
 *
 * Le HTML pré-rendu reste toujours visible (pas de page blanche sans JavaScript ni pour Google) :
 * dans le navigateur seulement, on masque les blocs encore sous l'écran, puis on les révèle.
 * Rien ne bouge pour qui préfère moins d'animations.
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective {
  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce || !('IntersectionObserver' in window)) return;
      // Déjà visible au chargement : on n'y touche pas, sinon il clignoterait
      if (element.getBoundingClientRect().top < window.innerHeight) return;

      element.classList.add('reveal-pending');
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          element.classList.replace('reveal-pending', 'reveal-in');
          observer.disconnect();
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
