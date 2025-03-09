import { Category } from '../../category/models/category.model';
import { DishDto } from './dtos/dish.model';

export type Dish = Omit<DishDto, 'category'> & {
  category: Category;
};
