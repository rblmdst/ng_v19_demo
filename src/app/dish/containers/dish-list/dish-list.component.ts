import { Component, inject } from '@angular/core';
import { Dish } from '../../models/dish.model';
import { DishCardComponent } from '../../ui/dish-card/dish-card.component';
import { DishApiService } from '../../services/dish-api.service';
import { AsyncPipe } from '@angular/common';
import { startWith, switchMap, takeUntil } from 'rxjs';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-dish-list',
  imports: [DishCardComponent, AsyncPipe, ReactiveFormsModule],
  templateUrl: './dish-list.component.html',
  styleUrl: './dish-list.component.scss',
})
export class DishListComponent {
  title = 'List of dishes';

  dishApiService = inject(DishApiService);

  searchInput = new FormControl();

  searchValue = null;

  //dishes$ = this.dishApiService.getDishes(this.searchValue);

  dishes$ = this.searchInput.valueChanges.pipe(
    takeUntilDestroyed(),
    startWith(null),
    switchMap((searchValue) => this.dishApiService.getDishes(searchValue))
  );
  constructor() {
    /* this.searchInput.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((value) => {
        this.searchValue = value;
      }); */
  }

  onDeleteDish(dishId: number) {
    /* this.dishes$ = this.dishApiService
      .deleteDish(dishId)
      .pipe(switchMap(() => this.dishApiService.getDishes(this.searchValue))); */
  }
}
