import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { DISH_API_BASE_URL } from '../../services/dish-api.service';
import { DISCOUNT_API_BASE_URL } from '../../../discount/services/discount-api.service';
import { Discount } from '../../../discount/models/discount.model';
import { Dish } from '../../models/dish.model';

@Component({
  selector: 'app-dish-discount',
  imports: [FormsModule, CurrencyPipe],
  templateUrl: './dish-discount.component.html',
  styleUrl: './dish-discount.component.scss',
})
export class DishDiscountComponent {
  currentCurrency = 'EUR';
  dishesRx = httpResource<Dish[]>(() => DISH_API_BASE_URL, { defaultValue: [] });
  dishes = computed(() => this.dishesRx.value());

  selectedDishId = signal<number | null>(null);

  dish = computed(() => {
    const selectedDishId = this.selectedDishId();
    if (selectedDishId) {
      return this.dishes().find((dish) => +dish.id === +selectedDishId) || null;
    }
    return null;
  });

  selectedDishUnitPrice = computed(() => {
    const dish = this.dish();
    if (dish) {
      return dish.price;
    }
    return 0;
  });

  quantity = signal(0);

  discountRx = httpResource<Discount | null>(
    () => {
      const selectedDishId = this.selectedDishId();
      return selectedDishId ? `${DISCOUNT_API_BASE_URL}/${selectedDishId}` : '';
    },
    {
      defaultValue: null,
    },
  );
  discountInfos = computed(() => this.discountRx.value());

  selectedDishDiscount = computed(() => {
    const discountInfos = this.discountInfos();

    if (discountInfos) {
      const quantity = this.quantity();
      const { minQuantity, percentage } = discountInfos;
      if (quantity >= minQuantity) {
        const unitPrice = this.selectedDishUnitPrice();
        const total = unitPrice * quantity;
        return (total * percentage) / 100;
      }
    }
    return 0;
  });

  total = computed(
    () => this.quantity() * this.selectedDishUnitPrice() - this.selectedDishDiscount(),
  );
  decrementQuantity() {
    this.quantity.update((previousQty) => {
      const newQty = previousQty - 1;
      return newQty < 0 ? 0 : newQty;
    });
  }
  incrementQuantity() {
    this.quantity.update((previousQty) => previousQty + 1);
  }
}
