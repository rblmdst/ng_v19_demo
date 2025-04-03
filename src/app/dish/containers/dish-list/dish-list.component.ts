import { Component } from '@angular/core';
import { Dish } from '../../models/dish.model';
import { DishCardComponent } from '../../ui/dish-card/dish-card.component';

@Component({
  selector: 'app-dish-list',
  imports: [DishCardComponent],
  templateUrl: './dish-list.component.html',
  styleUrl: './dish-list.component.scss',
})
export class DishListComponent {
  title = 'List of dishes';

  dishes: Dish[] = [
    {
      id: 37,
      name: 'Tteokbokki',
      category: 'Coréen',
      price: 8,
      available: true,
    },
    {
      id: 38,
      name: 'Cassoulet',
      category: 'Français',
      price: 19,
      available: false,
    },
    {
      id: 6,
      name: 'Burger',
      category: 'Américain',
      price: 11,
      available: true,
    },
    {
      id: 7,
      name: 'Falafel',
      category: 'Moyen-Orient',
      price: 9,
      available: true,
    },
  ];

  onDeleteDish(dishId: number) {
    // console.log(dishId);
  }
}
