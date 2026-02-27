import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReferralProgram } from './referral-program';

describe('ReferralProgram', () => {
  let component: ReferralProgram;
  let fixture: ComponentFixture<ReferralProgram>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReferralProgram],
    }).compileComponents();

    fixture = TestBed.createComponent(ReferralProgram);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
