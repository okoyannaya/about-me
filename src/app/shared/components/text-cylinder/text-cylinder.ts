import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
} from '@angular/core';

import gsap from 'gsap';

@Component({
  selector: 'app-text-cylinder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './text-cylinder.html',
  styleUrl: './text-cylinder.scss',
})
export class TextCylinder {
  private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly _destroyRef = inject(DestroyRef);

  protected readonly characters = Array.from(
    'FRONTEND DEVELOPER • APPLICATION ARCHITECT • SOFTWARE ENGINEER • ',
  );

  public constructor() {
    afterNextRender(() => this._initCylinderTilt());
  }

  private _initCylinderTilt() {
    const cylinder = this._host.nativeElement;
    const view = cylinder.ownerDocument.defaultView;

    if (!view) return;

    const media = gsap.matchMedia();

    media.add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      const restTiltX =
        Number.parseFloat(view.getComputedStyle(cylinder).getPropertyValue('--cylinder-rest-x')) ||
        0;
      const tilt = { x: restTiltX, z: 0 };
      const clamp = gsap.utils.clamp(-1, 1);
      const followTilt = (axis: keyof typeof tilt) =>
        gsap.quickTo(tilt, axis, {
          duration: 0.45,
          ease: 'power3.out',
          onUpdate: () => cylinder.style.setProperty(`--tilt-${axis}`, `${tilt[axis]}deg`),
        });
      const tiltX = followTilt('x');
      const tiltZ = followTilt('z');

      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;

        const x = clamp((event.clientX / view.innerWidth) * 2 - 1);
        const y = clamp((event.clientY / view.innerHeight) * 2 - 1);

        tiltX(y * 14);
        tiltZ(x * 7);
      };

      const resetTilt = () => {
        tiltX(restTiltX);
        tiltZ(0);
      };

      const onPointerOut = (event: PointerEvent) => {
        if (event.pointerType === 'mouse' && event.relatedTarget === null) resetTilt();
      };

      const controller = new view.AbortController();
      const { signal } = controller;
      view.addEventListener('pointermove', onMove, { signal });
      view.addEventListener('pointerout', onPointerOut, { signal });
      view.addEventListener('blur', resetTilt, { signal });

      return () => {
        controller.abort();
        cylinder.style.removeProperty('--tilt-x');
        cylinder.style.removeProperty('--tilt-z');
      };
    });

    this._destroyRef.onDestroy(() => media.revert());
  }
}
