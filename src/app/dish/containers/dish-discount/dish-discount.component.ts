import { Component } from '@angular/core';
import { DishDto } from '../../models/dtos/dish.model';

@Component({
  selector: 'app-dish-discount',
  imports: [],
  templateUrl: './dish-discount.component.html',
  styleUrl: './dish-discount.component.scss',
})
export class DishDiscountComponent {
  // TODO: Fetch this list from API (DishApiService)
  dishes: DishDto[] = [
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
  ];

  // TODO: Update the unit price when the selected dish changed
  selectedDishUnitPrice = 10;

  // TODO: Update the quantity based on user action
  quantity = 10;

  // TODO: Update the discount when
  // there is a discount concerning the selected dish
  // and the current quantity match the discount interval
  // (DiscountApiService)
  selectedDishDiscount = 5;

  // TODO: Update the total price based on the unit price
  // the quantity and the discount applied if any
  total = 200;

  // TODO: When the selected dish changed :
  // - reset values that need to be reset (total, quantity) :)
  // - fetch the new selected dish discount infos form API (DiscountApiService)

  decrementQuantity() {}
  incrementQuantity() {}
}
