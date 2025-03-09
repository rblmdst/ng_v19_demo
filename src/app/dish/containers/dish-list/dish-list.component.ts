import { Component } from '@angular/core';
import { DishFilterComponent } from '../dish-filter/dish-filter.component';
import { DishTableComponent } from '../../ui/dish-table/dish-table.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dish-list',
  imports: [DishFilterComponent, DishTableComponent, RouterLink],
  templateUrl: './dish-list.component.html',
  styleUrl: './dish-list.component.scss',
})
export class DishListComponent {}
