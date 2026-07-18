import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ProdList } from './prod-list/prod-list';

import { FormsModule } from '@angular/forms';
import { MylContact } from './myl-contact/myl-contact';
import { MylProducto } from './myl-producto/myl-producto';
import { Carrito } from './carrito/carrito';
import { InputStock } from './input-stock/input-stock';
import { HttpClientModule } from '@angular/common/http';
import { SignUp } from './sign-up/sign-up';
import { NgIf } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [App, ProdList, MylContact, MylProducto, Carrito, InputStock, SignUp],
  imports: [BrowserModule, AppRoutingModule, FormsModule, ReactiveFormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
