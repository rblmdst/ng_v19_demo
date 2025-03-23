import { inject, Injectable } from '@angular/core';
import { Dish } from '../models/dish.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { DishDto } from '../models/dtos/dish.model';

const API_BASE_URL = 'http://localhost:3000/dishes';

@Injectable({
  providedIn: 'root',
})
export class DishApiService {
  private http = inject(HttpClient);

  // localhost:3000/dishes?available=false&category=1
  getDishes(filter: { available: boolean | null; category: number | null }) {
    const { available, category } = filter;
    let params = new HttpParams();
    if (available !== null) {
      params = params.append('available', available);
    }
    if (category !== null) {
      params = params.append('category', category);
    }
    return this.http.get<Dish[]>(API_BASE_URL, { params });
  }

  getDish(dishId: number) {
    return this.http.get<Dish>(`${API_BASE_URL}/${dishId}`);
  }

  deleteDish(dishId: number) {
    return this.http.delete<void>(`${API_BASE_URL}/${dishId}`);
  }

  updateDish(dishId: number, data: DishDto) {
    return this.http.put<Dish>(`${API_BASE_URL}/${dishId}`, data);
  }
}
