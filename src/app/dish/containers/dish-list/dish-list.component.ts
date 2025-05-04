import { Component, computed, inject } from '@angular/core';
import { Dish } from '../../models/dish.model';
import { DishCardComponent } from '../../ui/dish-card/dish-card.component';
import { DISH_API_BASE_URL, DishApiService } from '../../services/dish-api.service';
import { startWith } from 'rxjs';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { HttpParams, httpResource } from '@angular/common/http';

@Component({
  selector: 'app-dish-list',
  imports: [DishCardComponent, ReactiveFormsModule],
  templateUrl: './dish-list.component.html',
  styleUrl: './dish-list.component.scss',
})
export class DishListComponent {
  title = 'List of dishes';

  dishApiService = inject(DishApiService);

  searchInput = new FormControl();
  searchValue$ = this.searchInput.valueChanges.pipe(takeUntilDestroyed(), startWith(null));
  searchValue = toSignal(this.searchValue$);

  dishRx = httpResource<Dish[]>(
    () => {
      let params = new HttpParams();
      const searchValue = this.searchValue();
      if (searchValue) {
        params = params.append('name_like', searchValue);
      }
      return {
        method: 'GET',
        url: DISH_API_BASE_URL,
        params,
      };
    },
    {
      defaultValue: [],
    },
  );

  dishes = computed(() => this.dishRx.value());
  isLoading = computed(() => this.dishRx.isLoading());

  onDeleteDish(dishId: number) {
    this.dishApiService.deleteDish(dishId).subscribe(() => {
      this.dishRx.reload();
    });
  }
}
