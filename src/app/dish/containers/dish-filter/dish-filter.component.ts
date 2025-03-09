import { Component } from '@angular/core';
import { Category } from '../../../category/models/category.model';

@Component({
  selector: 'app-dish-filter',
  imports: [],
  templateUrl: './dish-filter.component.html',
  styleUrl: './dish-filter.component.scss',
})
export class DishFilterComponent {
  // TODO: Fetch this list from API (CategoryApiService)
  categories: Category[] = [
    { id: 11, name: 'Coréen' },
    { id: 23, name: 'Français' },
  ];

  // TODO: Send the filter details to parent when value changed
  // The details must satisfy the following interface :
  // { available: boolean | null, category: number }
  // eg. { available: null, category: 23 }
  // => all dishes from category  'Français' regardless of the
  // availability
}
