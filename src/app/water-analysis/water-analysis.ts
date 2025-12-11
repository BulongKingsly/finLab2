import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';


@Component({
  selector: 'app-water-analysis',
  imports: [CommonModule, FormsModule],
  templateUrl: './water-analysis.html',
  styleUrls: ['./water-analysis.css']
})
export class WaterAnalysis {
  title = signal('Water Analysis');


  date = signal<Date | null>(null);
  sourceAddress = signal('');
  waterStatus = signal('');
  remarks = signal('');


  // Options for water status select
  readonly waterStatusOptions: string[] = [
    'Portable',
    'Non-Portable'
  ];


  patients: any[] = [];


  constructor(private firestore: Firestore) {
    const patientsCollection = collection(this.firestore, 'water_analysis_results');
    collectionData(patientsCollection, { idField: 'id' })
    .subscribe(data => {
    this.patients = data; // Assign to array so Angular detects changes
    });
  }


  addPatient() {
    const date = this.date()
    const sourceAddress = this.sourceAddress();
    const waterStatus = this.waterStatus();
    const remarks = this.remarks();


    if (date  && sourceAddress && waterStatus && remarks) {
    const patientsCollection = collection(this.firestore, 'water_analysis_results');
    addDoc(patientsCollection, { date, sourceAddress, waterStatus, remarks });
    this.date.set(null);
    this.sourceAddress.set('');
    this.waterStatus.set('');
    this.remarks.set('');
    }
  }


  deletePatient(id: string) {
    const patientDoc = doc(this.firestore, `water_analysis_results/${id}`);
    deleteDoc(patientDoc);
  }


  updatePatient(id: string, newDate: Date, newSourceAddress: string,newWaterStatus: string, newRemarks: string) {
    const patientDoc = doc(this.firestore, `water_analysis_results/${id}`);
    updateDoc(patientDoc, { date: newDate, sourceAddress: newSourceAddress, waterStatus: newWaterStatus, remarks: newRemarks } );
  }
}
