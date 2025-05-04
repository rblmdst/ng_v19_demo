import { Component, computed, inject, input } from '@angular/core';
import { DishFormComponent } from '../../ui/dish-form/dish-form.component';
import { CATEGORIES } from '../../../const';
import { DISH_API_BASE_URL, DishApiService } from '../../services/dish-api.service';
import { Dish } from '../../models/dish.model';
import { Router } from '@angular/router';
import { HttpErrorResponse, httpResource } from '@angular/common/http';

@Component({
  selector: 'app-dish-edit',
  imports: [DishFormComponent],
  templateUrl: './dish-edit.component.html',
  styleUrl: './dish-edit.component.scss',
})
export class DishEditComponent {
  categories = CATEGORIES;

  dishId = input.required<string>();

  dishApiService = inject(DishApiService);
  router = inject(Router);

  dishRx = httpResource<Dish | null>(() => `${DISH_API_BASE_URL}/${this.dishId()}`, {
    defaultValue: null,
  });

  isLoading = computed(() => this.dishRx.isLoading());

  errorMsg = computed(() => {
    const err = this.dishRx.error();
    if (err) {
      if (err instanceof HttpErrorResponse) {
        return err.message;
      }
      return 'Failed to load the data';
    }
    return null;
  });
  dish = computed(() => this.dishRx.value());

  onEditDish(dish: Dish) {
    this.dishApiService.updateDish(dish.id, dish).subscribe({
      next: () => {
        alert('Dish added successfully !!');
        this.router.navigate(['/dishes']);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
}
