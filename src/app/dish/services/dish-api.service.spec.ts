import { TestBed } from '@angular/core/testing';

import { DishApiService } from './dish-api.service';

describe('DishApiService', () => {
  let service: DishApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DishApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
