import { Component, input } from '@angular/core';
import { Dish } from '../../models/dish.model';

@Component({
  selector: 'app-dish-card',
  imports: [],
  templateUrl: './dish-card.component.html',
  styleUrl: './dish-card.component.scss',
})
export class DishCardComponent {
  dish = input.required<Dish>();
}
