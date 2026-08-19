import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Medicine, MedicinesResult } from '../models/medicine';

@Injectable({
  providedIn: 'root'
})
export class Medicines {
    BASE_URL = 'https://localhost:7014/api/medicines';

    constructor(private httpClient: HttpClient) { }

    getAllMedicines(pageIndex: number, pageSize: number, searchText: string) : Observable<MedicinesResult> {
        return this.httpClient.get<MedicinesResult>(`${this.BASE_URL}?pageIndex=${pageIndex}&pageSize=${pageSize}&searchText=${encodeURIComponent(searchText)}`);
    }

    getMedicineById(id: number) : Observable<Medicine> {
        return this.httpClient.get<Medicine>(`${this.BASE_URL}/${id}`);
    }

    addMedicine(medicine: Medicine) : Observable<number> {
        return this.httpClient.post<number>(`${this.BASE_URL}/add`, medicine);
    }

    updateMedicine(id: number, medicine: Medicine) : Observable<Medicine> {
        return this.httpClient.put<Medicine>(`${this.BASE_URL}/${id}`, medicine);
    }

    deleteMedicine(id: number) : Observable<void> {
        return this.httpClient.delete<void>(`${this.BASE_URL}/${id}`);
    }
}
