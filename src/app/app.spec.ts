import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { CONTACT } from './data/contact';
import { PROJECTS } from './data/projects';

describe('Portfolio', () => {
  async function render(): Promise<HTMLElement> {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('affiche une étude de cas par projet, dans l’ordre, avec son ancre', async () => {
    const page = await render();
    const cases = [...page.querySelectorAll('app-project-case')];

    expect(cases.map((el) => el.id)).toEqual(PROJECTS.map((p) => p.id));
    expect(cases.map((el) => el.querySelector('h2')?.textContent)).toEqual(PROJECTS.map((p) => p.name));
    expect(cases[0]?.querySelector('.project__n')?.textContent).toBe('01');
  });

  it('le sommaire pointe vers chaque étude de cas', async () => {
    const page = await render();
    const anchors = [...page.querySelectorAll('app-project-index a')].map((a) => a.getAttribute('href'));

    expect(anchors).toEqual(PROJECTS.map((p) => `#${p.id}`));
  });

  it('chaque projet donne sa démo, son code et ses identifiants', async () => {
    const page = await render();

    for (const project of PROJECTS) {
      const section = page.querySelector(`#${project.id}`)!;
      const hrefs = [...section.querySelectorAll('a')].map((a) => a.getAttribute('href'));
      expect(hrefs).toContain(project.url);
      expect(hrefs).toContain(project.repo);
      expect(section.textContent).toContain(project.demo.login);
    }
  });

  it('les liens WhatsApp ouvrent la conversation avec un message déjà écrit', async () => {
    const page = await render();
    const links = [...page.querySelectorAll<HTMLAnchorElement>('a[href^="https://wa.me/"]')];

    expect(links.length).toBeGreaterThanOrEqual(3);
    for (const link of links) {
      const url = new URL(link.href);
      expect(url.pathname).toBe(`/${CONTACT.whatsappNumber}`);
      expect(url.searchParams.get('text')).toMatch(/^Bonjour Ange/);
    }
  });
});

describe('Identité et sections', () => {
  async function render(): Promise<HTMLElement> {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('chaque projet porte une couleur du kita, reprise sur son numéro et son étude de cas', async () => {
    const page = await render();

    for (const project of PROJECTS) {
      const section = page.querySelector(`#${project.id}`)!;
      expect(section.classList).toContain(`project--${project.accent}`);
      expect(section.querySelector('.project__n')?.classList).toContain(`swatch--${project.accent}`);
    }
  });

  it('la section « Qui je suis » est présente et ancrée', async () => {
    const page = await render();

    expect(page.querySelector('#parcours')?.textContent).toContain('autodidacte');
  });

  it('chaque bande tissée a son propre motif (identifiants SVG distincts)', async () => {
    const page = await render();
    const ids = [...page.querySelectorAll('app-kita-band pattern')].map((p) => p.id);

    expect(ids.length).toBeGreaterThanOrEqual(3);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Données des projets', () => {
  it('identifiants uniques, adresses en https', () => {
    expect(new Set(PROJECTS.map((p) => p.id)).size).toBe(PROJECTS.length);
    for (const project of PROJECTS) {
      expect(project.url).toMatch(/^https:\/\//);
      expect(project.repo).toMatch(/^https:\/\/github\.com\//);
      expect(project.screenshot.alt.length).toBeGreaterThan(20);
    }
  });
});
