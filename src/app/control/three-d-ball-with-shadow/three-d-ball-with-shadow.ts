import { Component, input, model } from '@angular/core';

@Component({
  selector: 'three-d-ball-with-shadow',
  standalone: true,
  template: `
    <div
      class="scene"
      [style.--ball-color]="this.baseColor()"
      [style.--ball-size]="this.size() + 'px'"
      [style.--shadow-height]="this.shadowHeight() + 'px'"
      [style.--bounce-height]="this.bounceHeight() + 'px'"
      [style.--bounce-duration]="this.bounceDuration() + 's'"
    >
      <div class="ball" [class.bouncing]="this.bounce()"></div>
      <div class="shadow" [class.bouncing]="this.bounce()"></div>
    </div>
  `,
  styles: [
    `
      :host {
        --ball-color: #3b82f6;
        --ball-size: 120px;
        --shadow-height: 24px;
        --bounce-height: 48px;
        --bounce-duration: 0.75s;
        display: inline-block;
      }

      .scene {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        padding: 24px;
      }

      .ball {
        width: var(--ball-size, 120px);
        height: var(--ball-size, 120px);
        border-radius: 50%;
        position: relative;
        z-index: 2;
        transition:
          width 0.2s ease,
          height 0.2s ease;

        background: radial-gradient(
          circle at 32% 30%,
          color-mix(in srgb, var(--ball-color, #3b82f6), white 65%) 0%,
          var(--ball-color, #3b82f6) 48%,
          color-mix(in srgb, var(--ball-color, #3b82f6), black 65%) 100%
        );

        box-shadow: inset -6px -6px 16px rgba(0, 0, 0, 0.35);
      }

      .ball.bouncing {
        animation: ball-bounce var(--bounce-duration, 0.75s) cubic-bezier(0.33, 0, 0.66, 1) infinite;
      }

      .shadow {
        width: calc(var(--ball-size, 120px) * 0.85);
        height: calc(var(--ball-size, 120px) * 0.22);
        border-radius: 50%;
        background: radial-gradient(
          ellipse at center,
          rgba(0, 0, 0, 0.45) 0%,
          rgba(0, 0, 0, 0) 72%
        );

        margin-top: var(--shadow-height, 24px);
        filter: blur(calc(2px + (var(--shadow-height, 24px) * 0.15)));
        transform: scale(clamp(0.5, calc(1 - (var(--shadow-height, 24px) / 400)), 1.1));
        transition: all 0.2s ease;
        z-index: 1;
      }

      .shadow.bouncing {
        animation: shadow-bounce var(--bounce-duration, 0.75s) cubic-bezier(0.33, 0, 0.66, 1)
          infinite;
      }

      @keyframes ball-bounce {
        0%,
        100% {
          transform: translateY(0) scaleX(1.06) scaleY(0.92);
        }
        15% {
          transform: translateY(0) scaleX(1) scaleY(1);
        }
        50% {
          transform: translateY(calc(-1 * var(--bounce-height, 48px))) scaleX(0.96) scaleY(1.04);
        }
        88% {
          transform: translateY(0) scaleX(1) scaleY(1);
        }
      }

      @keyframes shadow-bounce {
        0%,
        100% {
          transform: scale(1.08);
          opacity: 0.95;
        }
        50% {
          transform: scale(0.68);
          opacity: 0.45;
        }
      }
    `,
  ],
})
export class ThreeDBallWithShadow {
  baseColor = model<string>('#3b82f6');
  size = model<number>(120);
  shadowHeight = model<number>(24);
  bounce = model<boolean>(true);
  bounceHeight = model<number>(48);
  bounceDuration = model<number>(0.75);
}
