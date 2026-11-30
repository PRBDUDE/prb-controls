import { Component, model } from '@angular/core';
import { CardBody } from '@core/card-body';
import { CardContainer } from '@core/card-container';
import { CardHeader } from '@core/card-header';
import { CodeColoring } from '@core/code-coloring';
import { Indent } from '@core/indent';
import { JellyContainer } from '@core/jelly-container';
import { RadioGroup, RadioOption } from '@control/radio-group/radio-group';
import { ThreeDBallWithShadow } from '@control/three-d-ball-with-shadow/three-d-ball-with-shadow';
import { FormsModule } from '@angular/forms';
import { SlideSwitch } from '@control/slide-switch';

@Component({
  imports: [
    CardBody,
    CardContainer,
    CardHeader,
    CodeColoring,
    Indent,
    JellyContainer,
    RadioGroup,
    ThreeDBallWithShadow,
    FormsModule,
    SlideSwitch,
  ],
  selector: 'prb-three-d-ball-with-shadow-demo',
  styleUrl: './three-d-ball-with-shadow-demo.scss',
  templateUrl: './three-d-ball-with-shadow-demo.html',
})
export class ThreeDBallWithShadowDemo {
  protected ballColor = '#3b82f6';
  protected selectedSize = model<number>(70);
  protected selectedHeight = model<number>(0);
  protected bounceState = true;
  protected selectedBounceHeight = model<number>(175);
  protected selectedDuration = model<number>(0.75);

  sizeOptions: RadioOption[] = [
    { label: '40', value: 40 },
    { label: '50', value: 50 },
    { label: '60', value: 60 },
    { label: '70', value: 70 },
    { label: '80', value: 80 },
    { label: '90', value: 90 },
    { label: '100', value: 100 },
    { label: '110', value: 110 },
    { label: '120', value: 120 },
  ];

  colorOptions: RadioOption[] = [
    { color: '#3b82f6', value: '#3b82f6' },
    { color: '#ef4444', value: '#ef4444' },
    { color: '#10b981', value: '#10b981' },
    { color: '#8b5cf6', value: '#8b5cf6' },
    { color: '#da5cf6', value: '#da5cf6' },
  ];

  heightOptions: RadioOption[] = [
    { label: '0', value: 0 },
    { label: '5', value: 5 },
    { label: '10', value: 10 },
    { label: '20', value: 20 },
    { label: '30', value: 30 },
  ];

  bounceHeightOptions: RadioOption[] = [
    { label: '25', value: 25 },
    { label: '50', value: 50 },
    { label: '75', value: 75 },
    { label: '100', value: 100 },
    { label: '125', value: 125 },
    { label: '150', value: 150 },
    { label: '175', value: 175 },
    { label: '200', value: 200 },
    { label: '225', value: 225 },
    { label: '250', value: 250 },
  ];

  bounceDurationOptions: RadioOption[] = [
    { label: '0.25', value: 0.25 },
    { label: '0.5', value: 0.5 },
    { label: '0.75', value: 0.75 },
    { label: '1', value: 1 },
    { label: '1.25', value: 1.25 },
    { label: '1.5', value: 1.5 },
    { label: '1.75', value: 1.75 },
    { label: '2', value: 2 },
  ];
}
