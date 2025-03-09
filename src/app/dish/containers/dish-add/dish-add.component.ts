import { Component } from '@angular/core';
import { DishFormComponent } from '../../ui/dish-form/dish-form.component';

@Component({
  selector: 'app-dish-add',
  imports: [DishFormComponent],
  templateUrl: './dish-add.component.html',
  styleUrl: './dish-add.component.scss',
})
export class DishAddComponent {}
