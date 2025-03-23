export type DiscountDetails = {
  minQuantity: number;
  maxQuantity: number;
  discountPercentage: number;
};

export type DiscountDto = {
  id: number;
  discounts: DiscountDetails[];
};
