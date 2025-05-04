import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Discount } from '../models/discount.model';

export const DISCOUNT_API_BASE_URL = 'http://localhost:3000/discounts';

@Injectable({
  providedIn: 'root',
})
export class DiscountApiService {
  private http = inject(HttpClient);

  getDiscount(dishId: number) {
    return this.http.get<Discount>(`${DISCOUNT_API_BASE_URL}/${dishId}`);
  }
}
