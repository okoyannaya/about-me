import { computed, Directive, inject, input, signal } from '@angular/core';

import gsap from 'gsap';

import { observeViewport } from './observe-viewport';
import { Reveal } from './reveal';

@Directive({
  selector: '[appCountUp]',
  exportAs: 'countUp',
})
export class CountUp {
  private readonly _reveal = inject(Reveal, { optional: true });
  private readonly _progress = signal(1);

  readonly value = input.required<string>({ alias: 'appCountUp' });

  private readonly _parts = computed(() => /^(\d+)(.*)$/.exec(this.value()));

  readonly displayValue = computed(() => {
    const parts = this._parts();
    const progress = this._progress();

    return parts && progress < 1
      ? `${Math.floor(Number(parts[1]) * progress)}${parts[2]}`
      : this.value();
  });

  constructor() {
    let animation: gsap.core.Tween | undefined;
    observeViewport({
      shouldObserve: () => this._parts() !== null,
      enter: (isInitiallyVisible) => {
        const counter = { progress: 0 };
        this._progress.set(0);
        animation = gsap.to(counter, {
          progress: 1,
          duration: 1.5,
          delay: isInitiallyVisible ? (this._reveal?.appRevealDelay() ?? 0) : 0,
          ease: 'none',
          onUpdate: () => this._progress.set(counter.progress),
        });
      },
      leave: () => animation?.kill(),
    });
  }
}
