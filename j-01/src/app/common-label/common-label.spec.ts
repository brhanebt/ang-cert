import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonLabel } from './common-label';

describe('CommonLabel', () => {
  let component: CommonLabel;
  let fixture: ComponentFixture<CommonLabel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonLabel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommonLabel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
