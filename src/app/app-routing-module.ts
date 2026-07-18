import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ProdList} from './prod-list/prod-list';
import {MylProducto} from './myl-producto/myl-producto';
import { MylContact } from './myl-contact/myl-contact';
import { SignUp } from './sign-up/sign-up';

const routes: Routes = [
  {
    path:'',
    redirectTo:'producto',
    pathMatch:'full'
  },
{
  path: 'producto',
  component: MylProducto
},
{
  path: 'about',
  component:MylContact
},
{
  path:'signup',
  component: SignUp
}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
