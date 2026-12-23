import { Component, signal } from '@angular/core';
import { Section } from '@core/section';
import { Primary } from './primary/primary';
import { Secondary } from './secondary/secondary';
import { Tertiary } from './tertiary/tertiary';
import { ColorPalette } from './color-palette/color-palette';
import { SurfacePalette } from './surface-palette/surface-palette';

@Component({
  imports: [Section, Primary, Secondary, Tertiary, ColorPalette, SurfacePalette],
  selector: 'prb-color',
  styleUrl: './color.scss',
  templateUrl: './color.html',
})
export class Color {
  activeSection = signal<string>('primaryColor');

  selectSection(section: string) {
    this.activeSection.set(section);
    const el = document.getElementById(section);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
