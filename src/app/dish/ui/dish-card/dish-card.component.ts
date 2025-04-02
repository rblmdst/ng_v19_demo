import { Component, EventEmitter, Input, Output } from '@angular/core';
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
  @Input({ required: true }) dish!: Dish;
  @Output() delete = new EventEmitter<number>();

  liked = false;

  onDelete(dish: Dish) {
    const userConfirmedDelete = confirm(
      `Do you really want to delete the dish${dish.name} ?`
    );

    if (userConfirmedDelete) {
      this.delete.emit(dish.id);
    }
  }

  setLike(liked: boolean) {
    this.liked = liked;
  }
}
