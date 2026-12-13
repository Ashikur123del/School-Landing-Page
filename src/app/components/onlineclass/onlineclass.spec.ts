import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Onlineclass } from './onlineclass';

describe('Onlineclass', () => {
  let component: Onlineclass;
  let fixture: ComponentFixture<Onlineclass>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Onlineclass]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Onlineclass);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
