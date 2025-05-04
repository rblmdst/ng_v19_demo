import { Component, signal } from '@angular/core';
import { DishDto } from '../../models/dtos/dish.model';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-dish-discount',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './dish-discount.component.html',
  styleUrl: './dish-discount.component.scss',
})
export class DishDiscountComponent {
  currentCurrency = 'EUR';
  // TODO: Fetch this list from API
  dishes = signal<DishDto[]>([
    {
      id: 29,
      name: 'Kimchi Fried Rice',
      category: 'Coréen',
      price: 12,
      available: true,
    },
    {
      id: 40,
      name: 'Ratatouille',
      category: 'Turc',
      price: 12,
      available: true,
    },
  ]);

  selectedDishId = signal<number | null>(null);

  // TODO: Update the unit price when the selected dish changed
  selectedDishUnitPrice = signal(10);

  // TODO: Update the quantity based on user action
  quantity = signal(10);

  // TODO: Update the discount when
  // there is a discount concerning the selected dish
  // and the current quantity match the discount interval
  // (DiscountApiService)
  selectedDishDiscount = signal(5);

  // TODO: Update the total price based on the unit price
  // the quantity and the discount applied if any
  total = signal(200);

  // TODO: When the selected dish changed :
  // - reset values that need to be reset (total, quantity) :)
  // - fetch the new selected dish discount infos form API (DiscountApiService)

  decrementQuantity() {}
  incrementQuantity() {}
}
