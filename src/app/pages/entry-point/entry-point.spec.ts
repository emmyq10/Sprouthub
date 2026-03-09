import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EntryPoint } from './entry-point';

describe('EntryPoint', () => {
  let component: EntryPoint;
  let fixture: ComponentFixture<EntryPoint>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EntryPoint],
    }).compileComponents();

    fixture = TestBed.createComponent(EntryPoint);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
