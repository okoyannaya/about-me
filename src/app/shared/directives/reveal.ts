import { Directive, input } from '@angular/core';

import gsap from 'gsap';

import { observeViewport } from './observe-viewport';

const offsets = {
  top: { y: '-=100' },
  left: { x: '-=100' },
  right: { x: '+=100' },
};

@Directive({ selector: '[appReveal]' })
export class Reveal {
  readonly direction = input<keyof typeof offsets | ''>('top', { alias: 'appReveal' });
  readonly appRevealDelay = input(0);

  constructor() {
    let animation: gsap.core.Tween | undefined;
    let hasRevealed = false;

    observeViewport({
      enter: (isInitiallyVisible, element) => {
        if (hasRevealed) return;

        hasRevealed = true;
        animation = gsap.from(element, {
          ...offsets[this.direction() || 'top'],
          opacity: 0,
          duration: 0.8,
          delay: isInitiallyVisible ? this.appRevealDelay() : 0,
          ease: 'power2.out',
          onComplete: () => {
            animation?.revert();
            animation = undefined;

            const view = element.ownerDocument.defaultView ?? window;
            const { top, right, bottom, left } = element.getBoundingClientRect();
            hasRevealed =
              bottom > 0 && top < view.innerHeight && right > 0 && left < view.innerWidth;
          },
        });
      },
      leave: () => {
        if (!animation) hasRevealed = false;
      },
      destroy: () => animation?.revert(),
    });
  }
}
