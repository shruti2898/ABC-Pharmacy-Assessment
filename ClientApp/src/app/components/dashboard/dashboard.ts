import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { Medicine, MedicinesResult } from '../../models/medicine';
import { Medicines } from '../../services/medicines';
import { Observable } from 'rxjs';
import { AsyncPipe, DatePipe, NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';
import {MatPaginatorModule} from '@angular/material/paginator';

@Component({
  selector: 'app-dashboard',
  imports: [
    MatButtonModule, 
    MatIconModule, 
    MatFormFieldModule, 
    MatInputModule, 
    FormsModule, 
    MatTableModule, 
    AsyncPipe,
    DatePipe,
    NgClass,
    RouterLink,
    MatPaginatorModule
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  searchText = '';
  displayedColumns: string[] = ['name', 'brand', 'expiryDate', 'quantity', 'price'];


  dataSource$ = new Observable<MedicinesResult>();
  pageIndex = 0;
  pageSize = 10;
  
  constructor(private medicinesService: Medicines) {}

  ngOnInit(): void {
    this.loadMedicines();
  }

  clearSearch(): void {
    this.searchText = '';
    this.pageIndex = 0;
    this.pageSize = 10;
    this.loadMedicines();
  }

  getMedicineBackgroundClass(medicine: Medicine): string {
    const currentDate = new Date();
    const expiryDate = new Date(medicine.expiryDate);

    currentDate.setHours(0, 0, 0, 0);
    expiryDate.setHours(0, 0, 0, 0);

    // Already expired
    if (expiryDate < currentDate) {
      return 'expired';
    }

    // Expiring within 30 days
    if (this.isExpiringSoon(medicine)) {
      return 'expiring-soon';
    }

    // No stock
    if (medicine.quantity <= 0) {
      return 'out-of-stock';
    }

    // Low stock
    if (medicine.quantity < 10) {
      return 'low-stock';
    }

    return '';
  }

  isExpiringSoon(medicine: Medicine): boolean {
    const today = new Date();
    const expiryDate = new Date(medicine.expiryDate);

    today.setHours(0, 0, 0, 0);
    expiryDate.setHours(0, 0, 0, 0);

    const difference =
      (expiryDate.getTime() - today.getTime()) /
      (1000 * 60 * 60 * 24);

    return difference >= 0 && difference <= 30;
  }

  onSearch(): void {
    if(this.searchText) {
      this.loadMedicines();
    }
  }

  onPageChange(event: any): void{
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadMedicines();
  }

  loadMedicines(): void
  {
    this.dataSource$ = this.medicinesService.getAllMedicines(this.pageIndex + 1, this.pageSize, this.searchText);
  }
}
