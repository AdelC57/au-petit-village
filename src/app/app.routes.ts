import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ProductDetailComponent } from './pages/product-detail/product-detail';
import { Contact } from './pages/contact/contact';
import { About } from './pages/about/about';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'product/:id', component: ProductDetailComponent },
  { path: '**', redirectTo: '' }
];