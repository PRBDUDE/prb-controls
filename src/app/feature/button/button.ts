import { Component, signal } from '@angular/core';
import { Section } from '@core/section';
import { ButtonPrimaryDemo } from './button-primary-demo/button-primary-demo';
import { ButtonSecondaryDemo } from './button-secondary-demo/button-secondary-demo';
import { ButtonTertiaryDemo } from './button-tertiary-demo/button-tertiary-demo';
import { AboutButtonDemo } from './about-button-demo/about-button-demo';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [
    Section,
    ButtonPrimaryDemo,
    ButtonSecondaryDemo,
    ButtonTertiaryDemo,
    AboutButtonDemo,
    RouterLink,
    RouterLinkActive,
  ],
  selector: 'prb-button',
  styleUrl: './button.scss',
  templateUrl: './button.html',
})
export class Button {
  activeSection = signal<string>('aboutButton');

  selectSection(section: string) {
    this.activeSection.set(section);
    const el = document.getElementById(section);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
