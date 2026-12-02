import { TestBed } from '@angular/core/testing';
import type { ComponentFixture } from '@angular/core/testing';

import { TextCylinder } from './text-cylinder';

describe('TextCylinder', () => {
  let fixture: ComponentFixture<TextCylinder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextCylinder],
    }).compileComponents();

    fixture = TestBed.createComponent(TextCylinder);
    fixture.detectChanges();
  });

  it('размещает каждый символ на отдельной 3D-позиции', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('.text-cylinder__character').length).toBeGreaterThan(30);
  });
});
