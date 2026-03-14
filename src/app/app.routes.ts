import { Routes } from '@angular/router';
import { Login } from './pages/login/login'
import { Register } from './pages/register/register'
import { Dashboard } from './pages/dashboard/dashboard'
import { Products } from './pages/products/products'
import { ProductsForm } from './pages/products-form/products-form'

export const routes: Routes = [

{path:'',redirectTo:'dashboard',pathMatch:'full'},

{path:'login',component:Login},

{path:'register',component:Register},

{path:'dashboard',component:Dashboard},

{path:'products',component:Products},

{path:'add-product',component:ProductsForm},

{path:'edit-product/:id',component:ProductsForm}

]