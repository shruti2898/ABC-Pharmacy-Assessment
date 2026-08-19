import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Medicines } from '../../services/medicines';
import { Medicine } from '../../models/medicine';
import { AsyncPipe, DatePipe } from '@angular/common';
import { Observable } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { ConfirmationDialog } from '../shared/confirmation-dialog/confirmation-dialog';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-medicine-details',
  imports: [
    RouterLink,
    MatButtonModule,
    DatePipe,
    AsyncPipe,
    MatIconModule
  ],
  templateUrl: './medicine-details.html',
  styleUrl: './medicine-details.scss',
})
export class MedicineDetails implements OnInit {
  medicineId: number | null = null;
  medicine$ = new Observable<Medicine>();

  isEdit: boolean = false;

  constructor(private medicinesService: Medicines, private router: Router, private activatedRoute: ActivatedRoute,
        private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe(params => {
      const idParam = params.get('id');
      
      if(!idParam)
      {
        console.error('Medicine ID is missing in the route parameters.');
        return;
      }

      const id = Number(idParam);
      if (isNaN(id)) {
        console.error('Invalid medicine ID:', idParam);
        return;
      }

      this.medicineId = id;

      this.medicine$ = this.medicinesService.getMedicineById(this.medicineId);
    });
  }

  getDaysUntilExpiry(date: string) : number {
    const today = new Date();
    const expiryDate = new Date(date);

    today.setHours(0, 0, 0, 0);
    expiryDate.setHours(0, 0, 0, 0);

    const difference =
      (expiryDate.getTime() - today.getTime()) /
      (1000 * 60 * 60 * 24);

    return difference;
  }

  onDelete(): void {
    const confirmationRef = this.dialog.open(
      ConfirmationDialog,
      {
        width: '400px',
        data: {
          title: 'Confirm Deletion',
          message: 'Are you sure you want to delete this medicine?',
          confirmText: 'Delete',
          cancelText: 'Cancel',
          confirmColor: 'accent'
        }
      }
    );
    
    confirmationRef.afterClosed().subscribe(confirmed => {
      if (confirmed && this.medicineId !== null) {
        this.medicinesService.deleteMedicine(this.medicineId || 0).subscribe({
          next: () => {
            this.router.navigate(['/medicines']);
          },
          error: (err) => {
          }
        });
      }
    });
  }

  onMedicineUpdated(event: any): void {
    this.isEdit = false;
    if (this.medicineId) {
      this.medicine$ = this.medicinesService.getMedicineById(this.medicineId);
    }
  }

  onEdit(): void {
    this.router.navigate(['/medicines', this.medicineId, 'edit']);
  }
}
