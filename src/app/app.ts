import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { ContactForm } from './components/contact-form';
import { Flight } from './components/flight';
import { Home } from './components/home';
import { Icon } from './components/icon';
import { CERTIFICATIONS, COURSES, COURSEWORK, Certification, PROFILE, PROJECTS, STACK } from './data/portfolio.data';
@Component({
  selector: 'app-root',
  imports: [ContactForm, Flight, Home, Icon],
  templateUrl: './app.html',
})
export class App {
  readonly profile = PROFILE;
  readonly stack = STACK;
  readonly projects = PROJECTS;
  readonly certifications = CERTIFICATIONS;
  readonly coursework = COURSEWORK;
    readonly courses = COURSES;
  /** Chapters inside the fly-through, in order. */
  readonly chapters = ['About', 'Tech stack', 'Experience', ...PROJECTS.map((p) => p.name), 'Education', 'Certifications'];
  private readonly ids = ['about', 'stack', 'experience', ...PROJECTS.map((p) => p.id), 'education', 'certifications'];
  readonly nav = [
    { label: 'Home', id: 'home' }, { label: 'About', id: 'about' }, { label: 'Stack', id: 'stack' },
    { label: 'Experience', id: 'experience' }, { label: 'Projects', id: 'work' }, { label: 'Contact', id: 'contact' },
  ];
  readonly chapter = signal(0);
  readonly area = signal<'home' | 'journey' | 'contact'>('home');
  readonly progress = signal(0);
  readonly menu = signal(false);
  /** The certificate being viewed full size. */
  readonly viewing = signal<Certification | null>(null);
  private readonly flight = viewChild.required(Flight);
  private readonly talkBox = viewChild.required<ElementRef<HTMLDialogElement>>('talkBox');
  private readonly certBox = viewChild.required<ElementRef<HTMLDialogElement>>('certBox');

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const onScroll = () => {
        const max = document.documentElement.scrollHeight - innerHeight;
        this.progress.set(max > 0 ? scrollY / max : 0);
        const top = (id: string) => document.getElementById(id)!.getBoundingClientRect().top;
        this.area.set(top('contact') < innerHeight / 2 ? 'contact' : top('journey') < innerHeight / 2 ? 'journey' : 'home');
      };
      addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      destroy.onDestroy(() => removeEventListener('scroll', onScroll));
    });
  }

  go(id: string): void {
    this.menu.set(false);
    if (id === 'home') { scrollTo({ top: 0, behavior: 'smooth' }); return; }
    // The form opens on top of the page, wherever the visitor is.
    if (id === 'contact') { this.talkBox().nativeElement.showModal(); return; }
    if (id === 'next') { document.getElementById('ticker')?.scrollIntoView({ behavior: 'smooth' }); return; }
    const index = this.ids.indexOf(id === 'work' ? PROJECTS[0].id : id);
    if (index >= 0) this.flight().go(index);
  }

  view(c: Certification): void {
    this.viewing.set(c);
    this.certBox().nativeElement.showModal();
  }

  /** A click on the dimmed backdrop closes the dialog. */
  backdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) (event.currentTarget as HTMLDialogElement).close();
  }

  current(id: string): boolean {
    if (this.area() !== 'journey') return id === this.area();
    const here = this.ids[this.chapter()];
    return id === here || (id === 'work' && PROJECTS.some((p) => p.id === here));
  }

  number(i: number): string { return String(i).padStart(2, '0'); }
}
