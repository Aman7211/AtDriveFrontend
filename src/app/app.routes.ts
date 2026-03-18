import { Routes } from '@angular/router';
import { Login } from './pages/login/login'
import { Register } from './pages/register/register'
import { Dashboard } from './pages/dashboard/dashboard'
import { Products } from './pages/products/products'
import { ProductForm } from './pages/products-form/products-form'
import { Orders } from './pages/orders/orders';

export const routes: Routes = [

{path:'',redirectTo:'dashboard',pathMatch:'full'},

{path:'login',component:Login},

{path:'register',component:Register},

{path:'dashboard',component:Dashboard},

{path:'products',component:Products},

{path:'add-product',component:ProductForm},

{path:'edit-product/:id',component:ProductForm},

{path:'orders',component:Orders},

]