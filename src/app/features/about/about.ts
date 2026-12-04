import { UpperCasePipe } from '@angular/common';
import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  type ElementRef,
  inject,
  viewChild,
} from '@angular/core';

import gsap from 'gsap';

import { TextCylinder } from '@components/text-cylinder/text-cylinder';

import { CountUp } from '@directives/count-up';
import { Reveal } from '@directives/reveal';

import { TranslationService } from '@services/translation.service';

@Component({
  selector: 'app-about',
  imports: [TextCylinder, CountUp, Reveal, UpperCasePipe],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  private readonly _translationService = inject(TranslationService);
  private readonly _creationViewport =
    viewChild.required<ElementRef<HTMLElement>>('creationViewport');

  protected readonly aboutContent = computed(() => this._translationService.translations().about);

  public constructor() {
    afterRenderEffect((onCleanup) => {
      if (this.aboutContent().creation.items.length < 2) return;

      const viewport = this._creationViewport().nativeElement;
      const timeline = this._createCreationTimeline(viewport);
      onCleanup(() => timeline.revert());
    });
  }

  private _createCreationTimeline(viewport: HTMLElement) {
    const rows = Array.from(viewport.children, (row) => Array.from(row.children));

    const interval = 4;
    const duration = 0.3;
    const staggerAmount = 0.24;
    const enterDelay = 0.05;

    const timeline = gsap.timeline({
      repeat: -1,
      defaults: {
        duration,
        ease: 'power2.inOut',
        transformPerspective: 500,
        stagger: { amount: staggerAmount },
      },
    });

    for (let index = 0; index < rows.length; index++) {
      const start = (index + 1) * interval - duration - staggerAmount - enterDelay;
      timeline.to(rows[index], { yPercent: -100, rotationX: 75, opacity: 0 }, start);
      timeline.fromTo(
        rows[(index + 1) % rows.length],
        { yPercent: 100, rotationX: -75, opacity: 0 },
        { yPercent: 0, rotationX: 0, opacity: 1, immediateRender: false },
        start + enterDelay,
      );
    }

    return timeline;
  }
}
