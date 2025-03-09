import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Category } from '../models/category.model';

const API_BASE_URL = 'http://localhost:3000/Categories';

@Injectable({
  providedIn: 'root',
})
export class CategoryApiService {
  private http = inject(HttpClient);

  getCategories() {
    return this.http.get<Category[]>(API_BASE_URL);
  }

  getCategory(CategoryId: number) {
    return this.http.get<Category>(`${API_BASE_URL}/${CategoryId}`);
  }
}
