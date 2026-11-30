import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ThreeDBallWithShadowDemo } from './three-d-ball-with-shadow-demo';

describe('ThreeDBallWithShadowDemo', () => {
  let fixture: ComponentFixture<ThreeDBallWithShadowDemo>;
  let component: ThreeDBallWithShadowDemo;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThreeDBallWithShadowDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(ThreeDBallWithShadowDemo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component and render', () => {
    expect(component).toBeTruthy();
    expect(fixture.nativeElement).toBeTruthy();
  });

  it('should initialize default state and model signals', () => {
    expect(component['ballColor']()).toBe('#3b82f6');
    expect(component['selectedSize']()).toBe(70);
    expect(component['selectedHeight']()).toBe(0);
    expect(component['bounceState']).toBe(true);
    expect(component['selectedBounceHeight']()).toBe(175);
    expect(component['selectedDuration']()).toBe(0.75);
  });

  it('should define all expected radio option collections', () => {
    expect(component.sizeOptions).toHaveLength(9);
    expect(component.sizeOptions[0]).toEqual({ label: '40', value: 40 });
    expect(component.sizeOptions.at(-1)).toEqual({ label: '120', value: 120 });

    expect(component.colorOptions).toHaveLength(5);
    expect(component.colorOptions.map((o) => o.value)).toContain('#10b981');

    expect(component.heightOptions).toEqual([
      { label: '0', value: 0 },
      { label: '5', value: 5 },
      { label: '10', value: 10 },
      { label: '20', value: 20 },
      { label: '30', value: 30 },
    ]);

    expect(component.bounceHeightOptions).toHaveLength(10);
    expect(component.bounceHeightOptions[0]).toEqual({ label: '25', value: 25 });
    expect(component.bounceHeightOptions.at(-1)).toEqual({ label: '250', value: 250 });

    expect(component.bounceDurationOptions).toHaveLength(4);
    expect(component.bounceDurationOptions[0]).toEqual({ label: '0.25', value: 0.25 });
    expect(component.bounceDurationOptions.at(-1)).toEqual({ label: '1', value: 1 });
  });

  it('should update model signals via setInput and signal.set()', () => {
    fixture.componentRef.setInput('selectedSize', 110);
    fixture.componentRef.setInput('selectedHeight', 20);
    component['selectedBounceHeight'].set(225);
    component['selectedDuration'].set(1.5);
    fixture.detectChanges();

    expect(component['selectedSize']()).toBe(110);
    expect(component['selectedHeight']()).toBe(20);
    expect(component['selectedBounceHeight']()).toBe(225);
    expect(component['selectedDuration']()).toBe(1.5);
  });

  it('should allow updating non-signal fields like ballColor and bounceState', () => {
    fixture.componentRef.setInput('ballColor', '#ef4444');
    component['bounceState'] = false;
    fixture.detectChanges();

    expect(component['ballColor']()).toBe('#ef4444');
    expect(component['bounceState']).toBe(false);
  });
});
