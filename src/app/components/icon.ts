import { Component, computed, input } from '@angular/core';
import { faGithub, faLinkedinIn, faWhatsapp } from '@fortawesome/free-brands-svg-icons';

@Component({
  selector: 'app-icon',
  template: `<svg [attr.viewBox]="box()" width="22" height="22" fill="currentColor" aria-hidden="true"><path [attr.d]="d()" /></svg>`,
})
export class Icon {
  readonly name = input.required<'github' | 'linkedin' | 'whatsapp'>();
  private readonly def = computed(() => {
    const map = { github: faGithub, linkedin: faLinkedinIn, whatsapp: faWhatsapp };
    return map[this.name()].icon;
  });
  readonly box = computed(() => `0 0 ${this.def()[0]} ${this.def()[1]}`);
  readonly d = computed(() => this.def()[4] as string);
}