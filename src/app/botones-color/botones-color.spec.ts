import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BotonesColor } from './botones-color';

describe('BotonesColor', () => {
  let component: BotonesColor;
  let fixture: ComponentFixture<BotonesColor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotonesColor],
    }).compileComponents();

    fixture = TestBed.createComponent(BotonesColor);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
