import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResultInfo } from './result-info';

describe('ResultInfo', () => {
  let component: ResultInfo;
  let fixture: ComponentFixture<ResultInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResultInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResultInfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
