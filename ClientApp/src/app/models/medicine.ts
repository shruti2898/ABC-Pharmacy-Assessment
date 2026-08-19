export interface Medicine {
  id: number;
  name: string;
  brand: string;
  notes: string;
  expiryDate: string;
  price: number;
  quantity: number;
}

export interface MedicinesResult {
  medicines: Medicine[];
  total: number;
}