import { DestroyRef, Directive, ElementRef, afterNextRender, inject, output } from '@angular/core';

/**
 * The "into the screen" scroll engine. Put it on the tall section that holds the sticky stage.
 * Small screens, short screens and reduced motion get a normal scrolling page.
 */
@Directive({ selector: '[appFlight]', exportAs: 'flight' })
export class Flight {
  readonly chapter = output<number>();
  private readonly el: HTMLElement = inject(ElementRef).nativeElement;
  private raf = 0;
  private cur = 0;
  private near = -1;
  private mouse = { x: -999, y: -999, nx: 0, ny: 0 };
  private ring = { x: -999, y: -999 };
  private readonly stars = Array.from({ length: 190 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() }));

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const query = matchMedia('(prefers-reduced-motion: reduce), (max-width: 900px), (max-height: 620px)');
      const apply = () => this.setFlat(query.matches);
      const move = (e: PointerEvent) => {
        this.mouse = { x: e.clientX, y: e.clientY, nx: e.clientX / innerWidth - 0.5, ny: e.clientY / innerHeight - 0.5 };
        const card = (e.target as HTMLElement).closest<HTMLElement>('.glow');
        if (card) {
          const b = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${((e.clientX - b.left) / b.width) * 100}%`);
          card.style.setProperty('--my', `${((e.clientY - b.top) / b.height) * 100}%`);
        }
      };
      query.addEventListener('change', apply);
      document.addEventListener('pointermove', move);
      apply();
      destroy.onDestroy(() => {
        cancelAnimationFrame(this.raf);
        query.removeEventListener('change', apply);
        document.removeEventListener('pointermove', move);
      });
    });
  }

  /** Jumps straight to a chapter, then eases it in, so nothing in between flashes past. */
  go(index: number): void {
    const scenes = this.scenes();
    if (this.el.classList.contains('flat')) {
      scenes[index]?.scrollIntoView({ behavior: 'instant' });
      return;
    }
    const top = this.el.getBoundingClientRect().top + scrollY;
    this.cur = Math.max(0, index - 0.55);
    scrollTo({ top: top + (index / (scenes.length - 1)) * (this.el.offsetHeight - innerHeight), behavior: 'instant' });
  }

  private scenes(): HTMLElement[] {
    return Array.from(this.el.querySelectorAll<HTMLElement>('[data-scene]'));
  }

  private setFlat(flat: boolean): void {
    cancelAnimationFrame(this.raf);
    this.el.classList.toggle('flat', flat);
    this.cur = 0;
    this.near = -1;
    if (flat) {
      for (const s of this.scenes()) {
        s.removeAttribute('style');
        (s.firstElementChild as HTMLElement).removeAttribute('style');
      }
      return;
    }
    const loop = () => { this.frame(); this.raf = requestAnimationFrame(loop); };
    loop();
  }

  private frame(): void {
    this.cursor();
    const rect = this.el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > innerHeight) return;
    const scenes = this.scenes();
    const H = innerHeight;
    const last = scenes.length - 1;
    const target = Math.max(0, Math.min(last, (-rect.top / (rect.height - H || 1)) * last));
    const before = this.cur;
    this.cur += (target - this.cur) * 0.085;
    const base = Math.floor(this.cur);
    const f = Math.max(0, Math.min(1, (this.cur - base - 0.2) / 0.6));
    const pos = base + f * f * (3 - 2 * f);
    scenes.forEach((s, i) => {
      const d = i - pos;
      const o = Math.max(0, 1 - (d > 0 ? d / 0.6 : -d / 0.4));
      s.style.opacity = String(o);
      s.style.visibility = o < 0.02 ? 'hidden' : 'visible';
      s.style.transform = `translateZ(${-d * 1400}px) rotateY(${this.mouse.nx * 4}deg) rotateX(${-this.mouse.ny * 3}deg)`;
      const inner = s.firstElementChild as HTMLElement;
      inner.style.scale = String(Math.min(1, (H - 175) / (inner.offsetHeight || 1)));
      inner.style.pointerEvents = Math.abs(d) < 0.3 ? 'auto' : 'none';
    });
    const near = Math.round(pos);
    if (near !== this.near) { this.near = near; this.chapter.emit(near); }
    this.draw(Math.abs(this.cur - before));
  }

  private cursor(): void {
    const ring = document.querySelector<HTMLElement>('.ring')!;
    if (this.mouse.x === -999) return;
    if (this.ring.x === -999) this.ring = { x: this.mouse.x, y: this.mouse.y };
    this.ring.x += (this.mouse.x - this.ring.x) * 0.18;
    this.ring.y += (this.mouse.y - this.ring.y) * 0.18;
    ring.style.opacity = '1';
    ring.style.transform = `translate(${this.ring.x}px, ${this.ring.y}px)`;
  }

  private draw(speed: number): void {
    const c = this.el.querySelector('canvas')!;
    const W = this.el.clientWidth, H = innerHeight;
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    const g = c.getContext('2d')!;
    const cx = W / 2 - this.mouse.nx * 80, cy = H / 2 - this.mouse.ny * 60;
    g.clearRect(0, 0, W, H);
    for (let k = 0; k < 9; k++) {
      const z = ((((k - this.cur * 2.4) % 9) + 9) % 9) + 0.35;
      const w = (W * 0.8) / z, h = (H * 0.8) / z;
      g.strokeStyle = `rgba(220,226,236,${Math.max(0, Math.min(0.09, (9.3 - z) / 60) * Math.min(1, (z - 0.35) * 1.5))})`;
      g.beginPath();
      g.rect(cx - w / 2, cy - h / 2, w, h);
      g.moveTo(cx - w / 2, cy - h / 2 + 18 / z);
      g.lineTo(cx + w / 2, cy - h / 2 + 18 / z);
      g.stroke();
    }
    for (const p of this.stars) {
      const z = ((((p.z - this.cur * 0.35) % 1) + 1) % 1) + 0.05;
      const x = cx + (p.x * W * 0.25) / z, y = cy + (p.y * H * 0.25) / z;
      const len = 1 + speed * 220 * (1 - z), a = Math.atan2(y - cy, x - cx);
      g.strokeStyle = `rgba(255,255,255,${Math.max(0, 0.5 - z * 0.45)})`;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
      g.stroke();
    }
  }
}
