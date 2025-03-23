import { Component, inject, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Dish } from '../../models/dish.model';
import { Category } from '../../../category/models/category.model';

export type EditDishData = {
  id: number | null;
  name: string;
  category: number;
  price: number;
  available: boolean;
};

@Component({
  selector: 'app-dish-form',
  imports: [ReactiveFormsModule],
  templateUrl: './dish-form.component.html',
  styleUrl: './dish-form.component.scss',
})
export class DishFormComponent implements OnChanges {
  // TODO: send new dish data to parent using "addDish"
  addDish!: Dish;

  // TODO: send dish to update data to parent using "editDish"
  editDish!: EditDishData;

  // TODO: pass the dish to the component
  // form its parent
  dish!: Dish;

  isEdit = false;
  // TODO: Fetch this list from API (CategoryApiService)
  categories: Category[] = [
    { id: 11, name: 'Coréen' },
    { id: 23, name: 'Français' },
  ];

  private fb = inject(FormBuilder);
  form = this.fb.nonNullable.group({
    id: this.fb.control<number | null>(null),
    name: ['', [Validators.required, Validators.maxLength(30)]],
    category: [-1, Validators.required],
    price: [0, Validators.required],
    available: [false, Validators.required],
  });

  ngOnChanges(changes: SimpleChanges): void {
    if ('dish' in changes) {
      // :)
    }
  }
  onSubmit() {
    const { id, name, category, price, available } = this.form.value;
    const dish = { id, name, category, price, available } as EditDishData;
    if (this.isEdit) {
      // TODO: send update dish data to parent
      // in order to create update existing dish
    } else {
      // TODO: send new dish data to parent
      // in order to create new dish
    }
  }
}
