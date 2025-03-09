import { Component } from '@angular/core';
import { Dish } from '../../models/dish.model';

@Component({
  selector: 'app-dish-table',
  imports: [],
  templateUrl: './dish-table.component.html',
  styleUrl: './dish-table.component.scss',
})
export class DishTableComponent {
  // TODO: pass this list
  // to the component form its parent
  dishes: Dish[] = [
    {
      id: 37,
      name: 'Tteokbokki',
      category: { id: 11, name: 'Coréen' },
      price: 8,
      available: true,
    },
    {
      id: 38,
      name: 'Cassoulet',
      category: { id: 23, name: 'Français' },
      price: 19,
      available: false,
    },
  ];

  onEdit(dishId: number) {
    console.log(dishId);
    // TODO: send "edit" event
    // to the parent with the "dishId"
  }
  onDelete(dish: Dish) {
    const userConfirmedDelete = confirm(
      `Do you really want to delete the dish${dish.name} ?`
    );

    // TODO: send "delete" event
    // to the parent with the "dishId"
  }
  onDetails(dishId: number) {
    console.log(dishId);
    // TODO: send "details" event
    // to the parent with the "dishId"
  }
}
