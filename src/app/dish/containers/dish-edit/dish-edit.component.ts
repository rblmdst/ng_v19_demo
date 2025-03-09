import { Component, inject } from '@angular/core';
import { DishFormComponent } from '../../ui/dish-form/dish-form.component';
import { CATEGORIES } from '../../../const';
import { DishApiService } from '../../services/dish-api.service';
import { Dish } from '../../models/dish.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dish-edit',
  imports: [DishFormComponent],
  templateUrl: './dish-edit.component.html',
  styleUrl: './dish-edit.component.scss',
})
export class DishEditComponent {
  categories = CATEGORIES;
  errorMsg = 'Failed to load the data';
  isLoading = true;

  // TODO: Get from route
  dishId = null;
  // TODO: fetch from API using id present in route path
  dish = null;

  dishApiService = inject(DishApiService);
  router = inject(Router);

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
