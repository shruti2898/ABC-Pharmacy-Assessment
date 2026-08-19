import { Component } from '@angular/core';
import { Medicine } from '../../models/medicine';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Medicines } from '../../services/medicines';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialog } from '../shared/confirmation-dialog/confirmation-dialog';
import { MatIconModule } from '@angular/material/icon';
import { Observable } from 'rxjs';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-medicine-edit',
  imports: [FormsModule, ReactiveFormsModule, MatButtonModule, MatIconModule ],
  templateUrl: './medicine-edit.html',
  styleUrl: './medicine-edit.scss',
})
export class MedicineEdit {
  medicineId: number | null = null;
  medicine$ = new Observable<Medicine>();

  medicineForm!: FormGroup;
  isEdit: boolean = false;

  constructor(
    private medicinesService: Medicines, 
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {
    this.medicineForm = new FormGroup({
      name: new FormControl(''),
      brand: new FormControl(''),
      notes: new FormControl(''),
      expiryDate: new FormControl(''),
      price: new FormControl(0),
      quantity: new FormControl(0)
    });
  }

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe(params => {
      
      const idParam = params.get('id');
      
      if(!idParam)
      {
        return;
      }

      const id = Number(idParam);
      if (isNaN(id)) {
        console.error('Invalid medicine ID:', idParam);
        return;
      }

      this.isEdit = id > 0;

      this.medicineId = id;

      if (this.isEdit) {
        this.populateForm(this.medicineId);
      }
    });
  }

  populateForm(id: number): void {
    this.medicinesService.getMedicineById(id).subscribe({
      next: (medicine) => {
        const expiryDate = medicine.expiryDate  ? new Date(medicine.expiryDate).toISOString().split('T')[0] : '';
        this.medicineForm.patchValue({
          name: medicine.name,
          brand: medicine.brand,
          notes: medicine.notes,
          expiryDate: expiryDate,
          price: medicine.price,
          quantity: medicine.quantity
        });
      },
      error: (err) => {
        this.showErrorMessage();
      }
    });
  }

  onSubmit(): void {
    if (this.medicineForm.valid) {
      const medicine: Medicine = {
        id: this.medicineId || 0,
        name: this.medicineForm.value.name,
        brand: this.medicineForm.value.brand,
        notes: this.medicineForm.value.notes,
        expiryDate: this.medicineForm.value.expiryDate,
        price: this.medicineForm.value.price,
        quantity: this.medicineForm.value.quantity,
      };

      if(medicine.id > 0) {
        this.medicinesService.updateMedicine(this.medicineId || 0, medicine).subscribe({
          next: (id) => {
            this.snackBar.open('Medicine updated successfully', 'Close', {
              duration: 3000,
              horizontalPosition: 'right',
              verticalPosition: 'bottom'
            });
            this.router.navigate(['/medicines', medicine.id]);
          },
          error: (err) => {
            this.showErrorMessage();
          }
        });
      } else {
        this.medicinesService.addMedicine(medicine).subscribe({
          next: (id) => {
            this.snackBar.open('Medicine added successfully', 'Close', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'bottom'
          });
            this.router.navigate(['/medicines', id]);
          },
          error: (err) => {
            this.showErrorMessage();
          }
        })
      }

    }
  }

  onCancel(): void {
    if (!this.medicineForm.dirty) {
        this.router.navigate(this.isEdit ? ['/medicines', this.medicineId] : ['/medicines']);
        return;
      }

      const confirmationRef = this.dialog.open(
        ConfirmationDialog,
        {
          width: '400px',
          data: {
            title: 'Unsaved Changes',
            message: 'You have unsaved changes. Do you want to discard them?',
            confirmText: 'Discard',
            cancelText: 'Keep Editing',
            confirmColor: 'warn'
          }
        }
      );

      confirmationRef.afterClosed().subscribe(confirmed => {
        if (confirmed) {
          this.router.navigate(this.isEdit ? ['/medicines', this.medicineId] : ['/medicines']);
        }
      });
  }

  showErrorMessage(): void {
    this.snackBar.open('Something went wrong! Please try again.', 'Close', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'bottom'
    });
  }
}
