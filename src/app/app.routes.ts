import { Routes } from '@angular/router';
import { DishListComponent } from './dish/containers/dish-list/dish-list.component';
import { DishDiscountComponent } from './dish/containers/dish-discount/dish-discount.component';
import { DishAddComponent } from './dish/containers/dish-add/dish-add.component';
import { DishEditComponent } from './dish/containers/dish-edit/dish-edit.component';
import { PlaygroundComponent } from './playground/playground.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dishes' },
  {
    path: 'dishes',
    children: [
      { path: '', component: DishListComponent, title: 'List of dishes' },
      {
        path: 'edit/:dishId',
        component: DishEditComponent,
        title: 'Update dish',
      },
      { path: 'add', component: DishAddComponent, title: 'New dish' },
      {
        path: 'discount',
        component: DishDiscountComponent,
        title: 'Discounts check',
      },
    ],
  },
  {
    path: 'playground',
    component: PlaygroundComponent,
    title: 'Playground',
  },
];
