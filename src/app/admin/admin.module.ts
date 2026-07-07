import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { AdminRoutingModule } from './admin-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { StoresComponent } from './stores/stores.component';
import { UsersComponent } from './users/users.component';
import { CategoriesComponent } from './categories/categories.component';


@NgModule({
  declarations: [
    DashboardComponent,
    StoresComponent,
    UsersComponent,
    CategoriesComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    AdminRoutingModule
  ]
})
export class AdminModule { }
