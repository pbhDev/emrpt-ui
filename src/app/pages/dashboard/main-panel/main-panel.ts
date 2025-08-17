import { RouterModule} from '@angular/router';
import {Component, EventEmitter, Input, Output, signal,} from '@angular/core';
import { CommonModule } from '@angular/common';
import {Scheduling} from '../scheduling/scheduling';
import {Patients} from '../patients/patients';
import {EmployeeCreate} from '../employee-create/employee-create';
import {PatientsSearchForm} from '../patients/patients-search-form/patients-search-form';
import {InsuranceAddForm} from '../insurance/insurance-add-form/insurance-add-form';


@Component({
  selector: 'app-main-panel',
  imports: [CommonModule, RouterModule, Scheduling, EmployeeCreate, PatientsSearchForm, InsuranceAddForm],
  templateUrl: './main-panel.html',
  styleUrl: './main-panel.scss'
})
export class MainPanel {

  @Input() formSelectedMain: string = 'Scheduling';
  formCancelled = signal("Scheduling")
  //formSelectedMain =signal('')
  formShow = "Scheduling";
  // @Output() formSelectedMain = new EventEmitter<string>();

  previousForm ='Scheduling'

  onCancel(){

  }

  handleChildData(data: string) {
    console.log(data + ' in Main')
    this.formSelectedMain = data;
    // if(data ==="Cancelled"){
    //   this.formSelectedMain = this.previousForm;
    //
    //   return;
    // }
    // this.previousForm = data;
    // console.log(this.formSelectedMain + ' in Main')
  // modify formSelectedMain to get an array or object that tell shows
    // the patient and the action we are doing with the patient
    // Process the data as needed
  }

}




