import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Corner } from './corner';

describe('Corner', () => {
  let component: Corner;
  let fixture: ComponentFixture<Corner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Corner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Corner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
