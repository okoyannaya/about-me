import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-text-cylinder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './text-cylinder.html',
  styleUrl: './text-cylinder.scss',
})
export class TextCylinder {
  protected readonly characters = Array.from(
    'FRONTEND DEVELOPER • APPLICATION ARCHITECT • SOFTWARE ENGINEER • ',
  );
}
