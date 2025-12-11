import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-daily-service-record',
  imports: [CommonModule, FormsModule],
  templateUrl: './daily-service-record.html',
  styleUrls: ['./daily-service-record.css']
})
export class DailyServiceRecord {
  title = signal('Patient Record');

  date = signal<Date | null>(null);
  patientName = signal('');
  age = signal<number | null>(null);
  gender = signal('');
  sickness = signal('');
  treatment = signal('');
  physician = signal('');

  patients: any[] = [];

  constructor(private firestore: Firestore) {
    const patientsCollection = collection(this.firestore, 'daily_service_records');
    collectionData(patientsCollection, { idField: 'id' })
    .subscribe(data => {
    this.patients = data; // Assign to array so Angular detects changes
    });
  }

  addPatient() {
    const date = this.date()
    const name = this.patientName();
    const age = this.age();
    const gender = this.gender();
    const sickness = this.sickness();
    const treatment = this.treatment();
    const physician = this.physician();

    if (name && age && gender && sickness && treatment && physician && date) {
    const patientsCollection = collection(this.firestore, 'daily_service_records');
    addDoc(patientsCollection, { name, age, gender, sickness, treatment, physician, date });
    this.date.set(null);
    this.patientName.set('');
    this.age.set(null);
    this.gender.set('');
    this.sickness.set('');
    this.treatment.set('');
    this.physician.set('');
    }
  }

  deletePatient(id: string) {
    const patientDoc = doc(this.firestore, `daily_service_records/${id}`);
    deleteDoc(patientDoc);
  }

  updatePatient(id: string, newName: string, newAge: number, newDate: Date, newGender: string, newSickness: string, newTreatment: string, newPhysician: string) {
    const patientDoc = doc(this.firestore, `daily_service_records/${id}`);
    updateDoc(patientDoc, { name: newName, age: newAge, date: newDate, gender: newGender, sickness: newSickness, treatment: newTreatment, physician: newPhysician });
  }
}
