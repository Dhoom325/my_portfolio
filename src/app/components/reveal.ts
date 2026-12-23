import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/** Fades an element in as it scrolls into view. Content stays visible without it. */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const el: HTMLElement = inject(ElementRef).nativeElement;
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('hide');
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { el.classList.remove('hide'); io.disconnect(); }
      }, { threshold: 0.12 });
      io.observe(el);
      destroy.onDestroy(() => io.disconnect());
    });
  }
}
