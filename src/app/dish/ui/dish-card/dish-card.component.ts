import { Component, output, input } from '@angular/core';
import { Dish } from '../../models/dish.model';
import { RouterLink } from '@angular/router';
import { FavoriteComponent } from '../favorite/favorite.component';

@Component({
  selector: 'app-dish-card',
  imports: [RouterLink, FavoriteComponent],
  templateUrl: './dish-card.component.html',
  styleUrl: './dish-card.component.scss',
})
export class DishCardComponent {
  readonly dish = input.required<Dish>();
  readonly delete = output<number>();

  liked = false;

  onDelete(dish: Dish) {
    const userConfirmedDelete = confirm(
      `Do you really want to delete the dish${dish.name} ?`
    );

    if (userConfirmedDelete) {
      this.delete.emit(dish.id);
    }
  }
}
