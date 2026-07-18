import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MylProducto } from './myl-producto';

describe('MylProducto', () => {
  let component: MylProducto;
  let fixture: ComponentFixture<MylProducto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MylProducto],
    }).compileComponents();

    fixture = TestBed.createComponent(MylProducto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
