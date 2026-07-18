import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MylContact } from './myl-contact';

describe('MylContact', () => {
  let component: MylContact;
  let fixture: ComponentFixture<MylContact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MylContact],
    }).compileComponents();

    fixture = TestBed.createComponent(MylContact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
