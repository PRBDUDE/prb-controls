import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ThreeDBallWithShadow } from './three-d-ball-with-shadow';

describe('ThreeDBallWithShadow', () => {
  let fixture: ComponentFixture<ThreeDBallWithShadow>;
  let component: ThreeDBallWithShadow;
  let hostEl: HTMLElement;
  let sceneEl: HTMLElement;
  let ballEl: HTMLElement;
  let shadowEl: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThreeDBallWithShadow],
    }).compileComponents();

    fixture = TestBed.createComponent(ThreeDBallWithShadow);
    component = fixture.componentInstance;
    hostEl = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();

    sceneEl = hostEl.querySelector('.scene') as HTMLElement;
    ballEl = hostEl.querySelector('.ball') as HTMLElement;
    shadowEl = hostEl.querySelector('.shadow') as HTMLElement;
  });

  it('should create the component with default signal input and model values', () => {
    expect(component).toBeTruthy();
    expect(component.baseColor()).toBe('#3b82f6');
    expect(component.size()).toBe(120);
    expect(component.shadowHeight()).toBe(24);
    expect(component.bounce()).toBe(true);
    expect(component.bounceHeight()).toBe(48);
    expect(component.bounceDuration()).toBe(0.75);
  });

  it('should render .scene, .ball, and .shadow elements', () => {
    expect(sceneEl).not.toBeNull();
    expect(ballEl).not.toBeNull();
    expect(shadowEl).not.toBeNull();
  });

  it('should apply default CSS custom properties on .scene', () => {
    expect(sceneEl.style.getPropertyValue('--ball-color')).toBe('#3b82f6');
    expect(sceneEl.style.getPropertyValue('--ball-size')).toBe('120px');
    expect(sceneEl.style.getPropertyValue('--shadow-height')).toBe('24px');
    expect(sceneEl.style.getPropertyValue('--bounce-height')).toBe('48px');
    expect(sceneEl.style.getPropertyValue('--bounce-duration')).toBe('0.75s');
  });

  it('should update CSS custom properties when signal inputs and models change', () => {
    fixture.componentRef.setInput('baseColor', '#ef4444');
    fixture.componentRef.setInput('size', 180);
    component.shadowHeight.set(40);
    component.bounceHeight.set(80);
    component.bounceDuration.set(1.25);
    fixture.detectChanges();

    expect(sceneEl.style.getPropertyValue('--ball-color')).toBe('#ef4444');
    expect(sceneEl.style.getPropertyValue('--ball-size')).toBe('180px');
    expect(sceneEl.style.getPropertyValue('--shadow-height')).toBe('40px');
    expect(sceneEl.style.getPropertyValue('--bounce-height')).toBe('80px');
    expect(sceneEl.style.getPropertyValue('--bounce-duration')).toBe('1.25s');
  });

  it('should add .bouncing class to ball and shadow when bounce() is true', () => {
    fixture.componentRef.setInput('bounce', true);
    fixture.detectChanges();

    expect(ballEl.classList.contains('bouncing')).toBe(true);
    expect(shadowEl.classList.contains('bouncing')).toBe(true);
  });

  it('should remove .bouncing class from ball and shadow when bounce() is false', () => {
    fixture.componentRef.setInput('bounce', false);
    fixture.detectChanges();

    expect(ballEl.classList.contains('bouncing')).toBe(false);
    expect(shadowEl.classList.contains('bouncing')).toBe(false);
  });

  it('should allow reading and mutating model signals directly', () => {
    component.shadowHeight.update((h) => h + 10);
    component.bounceHeight.set(64);
    component.bounceDuration.set(0.5);
    fixture.detectChanges();

    expect(component.shadowHeight()).toBe(34);
    expect(component.bounceHeight()).toBe(64);
    expect(component.bounceDuration()).toBe(0.5);
    expect(sceneEl.style.getPropertyValue('--shadow-height')).toBe('34px');
    expect(sceneEl.style.getPropertyValue('--bounce-height')).toBe('64px');
    expect(sceneEl.style.getPropertyValue('--bounce-duration')).toBe('0.5s');
  });
});
