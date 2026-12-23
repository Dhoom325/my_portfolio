import { Component, output } from '@angular/core';
import { CERTIFICATIONS, COURSES, PROFILE, PROJECTS } from '../data/portfolio.data';
import { Reveal } from './reveal';

@Component({ selector: 'app-home', imports: [Reveal], templateUrl: './home.html' })
export class Home {
  /** Asks the page to scroll to a section or project. */
  readonly go = output<string>();
  readonly profile = PROFILE;
  readonly featured = ['nalapad', 'ptst', 'univia'].map((id) => PROJECTS.find((p) => p.id === id)!);
  readonly facts = [
    { value: PROJECTS.length, label: 'projects built' },
    { value: PROJECTS.filter((p) => p.kind === 'client_work').length, label: 'client websites' },
    { value: CERTIFICATIONS.length + COURSES.length, label: 'certifications' },
    { value: 2027, label: 'graduating in July' },
  ];
  readonly ticker = ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Java', 'Python', '.NET', 'Git', 'Linux', 'Oracle Cloud'];
  readonly services = [
    { title: 'Frontend', text: 'Responsive interfaces that work on every screen size.', tags: ['HTML', 'CSS', 'JavaScript', 'React.js'] },
    { title: 'Backend', text: 'REST APIs and the databases behind them.', tags: ['Node.js', 'Express.js', 'MongoDB', 'MySQL'] },
    { title: 'Client websites', text: 'Company and client sites at Native Creativ.', tags: ['Company sites', 'Client sites', 'WordPress'] },
  ];
}
