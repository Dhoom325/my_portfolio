import { Component, signal } from '@angular/core';
import { PROFILE } from '../data/portfolio.data';

@Component({
  selector: 'app-contact-form',
  template: `
    <form class="form glow" (submit)="send($event)">
      <p class="trap" aria-hidden="true"><label>Leave empty <input name="bot-field" tabindex="-1" autocomplete="off" /></label></p>
      <div class="two">
        <label>Name<input name="name" required autocomplete="name" placeholder="Your name" /></label>
        <label>Email<input name="email" type="email" required autocomplete="email" placeholder="you@company.com" /></label>
      </div>
      <label>Message<textarea name="message" rows="4" required placeholder="Tell me about your idea"></textarea></label>
      <button class="btn" type="submit" [disabled]="state() === 'sending'">{{ state() === 'sending' ? 'Sending…' : 'Start a conversation' }}</button>
      <p class="status" role="status">
        @if (state() === 'sent') { Thanks, your message is on its way. }
        @if (state() === 'failed') { The form could not send from here. <a [href]="mailto()">Email it instead</a>. }
      </p>
    </form>`,
})
export class ContactForm {
  readonly state = signal<'idle' | 'sending' | 'sent' | 'failed'>('idle');
  readonly mailto = signal(`mailto:${PROFILE.email}`);

  async send(event: Event): Promise<void> {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const data = new FormData(form);
    this.mailto.set(`mailto:${PROFILE.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + data.get('name'))}&body=${encodeURIComponent(String(data.get('message')))}`);
    this.state.set('sending');
    try {
      data.append('access_key', '97ac09df-6672-4180-a92d-6fa2463bb0de');
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.message || String(res.status));
      form.reset();
      this.state.set('sent');
    } catch {
      this.state.set('failed');
    }
  }
}