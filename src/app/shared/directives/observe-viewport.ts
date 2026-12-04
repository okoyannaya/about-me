import { afterNextRender, DestroyRef, ElementRef, inject } from '@angular/core';

export function observeViewport(callbacks: {
  shouldObserve?: () => boolean;
  enter: (isInitiallyVisible: boolean, element: HTMLElement) => void;
  leave: () => void;
  destroy?: () => void;
}) {
  const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const destroyRef = inject(DestroyRef);

  afterNextRender(() => {
    if (callbacks.shouldObserve && !callbacks.shouldObserve()) return;
    const view = element.ownerDocument.defaultView;
    if (!view || view.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    destroyRef.onDestroy(callbacks.destroy ?? callbacks.leave);
    if (!view.IntersectionObserver) {
      callbacks.enter(true, element);
      return;
    }

    let isFirstEntry = true;
    const observer = new view.IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) callbacks.enter(isFirstEntry, element);
        else callbacks.leave();
        isFirstEntry = false;
      }
    });

    observer.observe(element);
    destroyRef.onDestroy(() => {
      observer.disconnect();
      observer.takeRecords();
    });
  });
}
