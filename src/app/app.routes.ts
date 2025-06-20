import { Routes } from '@angular/router';
import { CatalogComponent } from './modules/catalog/catalog.component';
import { CartComponent } from './modules/cart/cart.component';
import { ProductDetailsComponent } from './modules/product-details/product-details.component';
import { HomeComponent } from './modules/home/home.component';
import { SigninComponent } from './modules/signin/signin.component';
import { RegisterComponent } from './modules/register/register.component';
import { ProfileComponent } from './modules/profile/profile.component';
import { ContactusComponent } from './modules/contactus/contactus.component';

export const routes: Routes = [

    {path : 'home', component : HomeComponent, title: 'My Home'},
    {path : 'catalog', component : CatalogComponent, title: 'My Catalog products'},
    {path : 'product-details', component : ProductDetailsComponent, title: 'Product details'},
    {path : 'cart', component : CartComponent, title: 'My cart'},
    {path : 'signin', component : SigninComponent, title: 'My signin page'},
    {path: 'register', component: RegisterComponent, title: 'Register'},
    {path: 'profile', component: ProfileComponent, title: 'My Profile'},
    {path: 'contactus', component: ContactusComponent, title: 'Contact Us'},
    {path : '', redirectTo : '/home', pathMatch : 'full'},

];
