import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExploreGigs } from './explore-gigs';

describe('ExploreGigs', () => {
  let component: ExploreGigs;
  let fixture: ComponentFixture<ExploreGigs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExploreGigs],
    }).compileComponents();

    fixture = TestBed.createComponent(ExploreGigs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
