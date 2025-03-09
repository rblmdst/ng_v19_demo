import { inject, Injectable } from '@angular/core';
import { Dish } from '../models/dish.model';
import { HttpClient } from '@angular/common/http';

const API_BASE_URL = 'http://localhost:3000/dishes';

@Injectable({
  providedIn: 'root',
})
export class DishApiService {
  private http = inject(HttpClient);

  getDishes() {
    return this.http.get<Dish[]>(API_BASE_URL);
  }

  getDish(dishId: number) {
    return this.http.get<Dish>(`${API_BASE_URL}/${dishId}`);
  }

  deleteDish(dishId: number) {
    return this.http.get<void>(`${API_BASE_URL}/${dishId}`);
  }

  updateDish(dishId: number, data: Dish) {
    return this.http.put<Dish>(`${API_BASE_URL}/${dishId}`, data);
  }
}
