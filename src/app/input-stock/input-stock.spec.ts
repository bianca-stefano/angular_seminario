import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputStock } from './input-stock';

describe('InputStock', () => {
  let component: InputStock;
  let fixture: ComponentFixture<InputStock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InputStock],
    }).compileComponents();

    fixture = TestBed.createComponent(InputStock);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
