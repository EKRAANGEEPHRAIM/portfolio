import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

// Une seule page, des ancres (#projets…) : pas de routeur, donc moins de JavaScript à charger
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Reprend le HTML pré-rendu au lieu de le reconstruire ; les clics faits pendant le chargement sont rejoués
    provideClientHydration(withEventReplay()),
  ],
};
