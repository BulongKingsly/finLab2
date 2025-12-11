import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';


@Component({
  selector: 'app-rabies-case',
  imports: [CommonModule, FormsModule],
  templateUrl: './rabies-case.html',
  styleUrls: ['./rabies-case.css']
})
export class RabiesCase {
  title = signal('Rabies Cases');


  date = signal<Date | null>(null);
  patientName = signal('');
  age = signal<number | null>(null);
  gender = signal('');
  animal = signal('');
  status = signal('');
  treatment = signal('');


  patients: any[] = [];


  constructor(private firestore: Firestore) {
    const patientsCollection = collection(this.firestore, 'rabies_cases');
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
    const animal = this.animal();
    const status = this.status();
    const treatment = this.treatment();


    if (name && age && gender && animal && status && treatment && date) {
    const patientsCollection = collection(this.firestore, 'rabies_cases');
    addDoc(patientsCollection, { name, age, gender, animal, treatment, status, date });
    this.date.set(null);
    this.patientName.set('');
    this.age.set(null);
    this.gender.set('');
    this.animal.set('');
    this.treatment.set('');
    this.status.set('');
    }
  }


  deletePatient(id: string) {
    const patientDoc = doc(this.firestore, `rabies_cases/${id}`);
    deleteDoc(patientDoc);
  }


  updatePatient(id: string, newName: string, newAge: number, newDate: Date, newGender: string, newAnimal: string, newTreatment: string, newStatus: string) {
    const patientDoc = doc(this.firestore, `rabies_cases/${id}`);
    updateDoc(patientDoc, { name: newName, age: newAge, date: newDate, gender: newGender, animal: newAnimal, treatment: newTreatment, status: newStatus });
  }
}
