import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductsService, Product } from '../../products';
import { FilterByNamePipe } from '../../pipes/filter-by-name-pipe';
import { SortByPricePipe } from '../../pipes/sort-by-price-pipe';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, FilterByNamePipe, SortByPricePipe],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  productList: Product[] = [];
  searchText: string = '';
  sortOrder: string = 'asc'; 

  constructor(private productsService: ProductsService) {}

  ngOnInit(): void {
    this.productList = this.productsService.getAllProducts();
  }
}