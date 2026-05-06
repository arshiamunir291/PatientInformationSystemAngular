import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { PatientList, PatientDetail, AddPatient, UpdatePatient } from '../models/patient.model';
@Injectable({
  providedIn: 'root',
})
export class PatientService {

  private http = inject(HttpClient);
  private baseUrl = 'https://localhost:7074/api/patient';

  getPatients() {
    return this.http.get<PatientList[]>(`${this.baseUrl}/all-patients`);
  }

  getPatientById(id: number) {
    return this.http.get<PatientDetail>(`${this.baseUrl}/get-by-id/${id}`);
  }

  addPatient(payload: AddPatient) {
    return this.http.post<void>(`${this.baseUrl}/create`, payload);
  }

  updatePatient(id: number, payload: UpdatePatient) {
    return this.http.put<void>(`${this.baseUrl}/update/${id}`, payload);
  }

  deletePatient(id: number) {
    return this.http.delete<void>(`${this.baseUrl}/delete/${id}`);
  }
}
