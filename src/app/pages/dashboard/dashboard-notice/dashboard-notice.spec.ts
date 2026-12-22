import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardNotice } from './dashboard-notice';

describe('DashboardNotice', () => {
  let component: DashboardNotice;
  let fixture: ComponentFixture<DashboardNotice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardNotice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardNotice);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
