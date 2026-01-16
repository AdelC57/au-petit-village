import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../products';

@Pipe({
  name: 'sortByPrice',
  standalone: true
})
export class SortByPricePipe implements PipeTransform {
  transform(products: Product[], order: string): Product[] {
    if (!products || !order) return products;

    return [...products].sort((a, b) => {
      if (order === 'asc') {
        return a.price - b.price;
      } else {
        return b.price - a.price;
      }
    });
  }
}