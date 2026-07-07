import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { StoreOwnerRoutingModule } from './store-owner-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { CreateStoreComponent } from './create-store/create-store.component';
import { ManageProductsComponent } from './manage-products/manage-products.component';


@NgModule({
  declarations: [
    DashboardComponent,
    CreateStoreComponent,
    ManageProductsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    StoreOwnerRoutingModule
  ]
})
export class StoreOwnerModule { }
