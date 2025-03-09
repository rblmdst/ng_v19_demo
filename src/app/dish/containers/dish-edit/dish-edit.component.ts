import { Component } from '@angular/core';
import { DishFormComponent } from '../../ui/dish-form/dish-form.component';

@Component({
  selector: 'app-dish-edit',
  imports: [DishFormComponent],
  templateUrl: './dish-edit.component.html',
  styleUrl: './dish-edit.component.scss',
})
export class DishEditComponent {}
