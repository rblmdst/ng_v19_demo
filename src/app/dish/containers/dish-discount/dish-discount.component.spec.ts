import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DishDiscountComponent } from './dish-discount.component';

describe('DishDiscountComponent', () => {
  let component: DishDiscountComponent;
  let fixture: ComponentFixture<DishDiscountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DishDiscountComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DishDiscountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
