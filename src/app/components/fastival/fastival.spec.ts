import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fastival } from './fastival';

describe('Fastival', () => {
  let component: Fastival;
  let fixture: ComponentFixture<Fastival>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fastival]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fastival);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
