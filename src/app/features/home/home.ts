import { UpperCasePipe } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  inject,
} from '@angular/core';

import { About } from '@features/about/about';

import { Reveal } from '@directives/reveal';

import { AnalyticsService } from '@services/analytics.service';

@Component({
  selector: 'app-home',
  imports: [About, Reveal, UpperCasePipe],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly _analyticsService = inject(AnalyticsService);
  private readonly _destroyRef = inject(DestroyRef);
  private readonly _elementRef = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly sections = [
    {
      id: 'technologies',
      title: 'Angular · TypeScript · SCSS',
      description: 'Здесь будет информация о технологиях и инструментах.',
    },
    {
      id: 'work',
      title: 'Опыт работы',
      description: 'Здесь будет описание опыта и основных задач.',
    },
    { id: 'contact', title: 'Контакты', description: 'Здесь появятся ссылки для связи.' },
  ];

  public constructor() {
    afterNextRender(() => {
      const view = this._elementRef.nativeElement.ownerDocument.defaultView;
      if (!view || !('IntersectionObserver' in view)) return;

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;

            this._analyticsService.trackEvent(`section_${entry.target.id}_view`);
            observer.unobserve(entry.target);
          }
        },
        { rootMargin: '0px 0px -50% 0px' },
      );

      this._elementRef.nativeElement
        .querySelectorAll('[data-navigation-section]')
        .forEach((section) => observer.observe(section));

      this._destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
