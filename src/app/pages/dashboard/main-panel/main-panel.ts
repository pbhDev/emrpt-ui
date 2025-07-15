import {Router, RouterModule, RouterOutlet} from '@angular/router';
import {Component, Input, output, SimpleChanges} from '@angular/core';
import { CommonModule } from '@angular/common';
import {Scheduling} from '../scheduling/scheduling';
import {Patients} from '../patients/patients';
import {EmployeeCreate} from '../../employee-create/employee-create';


@Component({
  selector: 'app-main-panel',
  imports: [CommonModule, RouterOutlet, RouterModule, Patients, Scheduling, EmployeeCreate],
  templateUrl: './main-panel.html',
  styleUrl: './main-panel.scss'
})
export class MainPanel {
  listSidePanel: { [key: string]: boolean } = {'Scheduling': false, 'Patients': false, 'Employees': false};
  @Input() formSelectedMain: string = 'Scheduling';
  formShow = "Scheduling";

  handleChildData(data: string) {
    this.formSelectedMain = data;
    // Process the data as needed
  }

  // // ngOnInit runs once when the component is initialized.
  // ngOnInit(): void {
  //   this.updatePanelVisibility();
  // }
  //
  // // ngOnChanges runs when any @Input() property changes.
  // ngOnChanges(changes: SimpleChanges): void {
  //   // We only update if the 'formSelectedMain' input has changed.
  //   if (changes['formSelectedMain']) {
  //     this.updatePanelVisibility();
  //   }
  // }
  //   /**
  //    * Updates the visibility state of the panels based on the current selection.
  //    */
  // private updatePanelVisibility(): void {
  //     Object.keys(this.listSidePanel).forEach(key => {
  //       // This correctly compares the panel name (key) to the selected form name
  //       // and sets the boolean value directly.
  //       this.listSidePanel[key] = (key === this.formSelectedMain);
  //       this.formShow = (this.listSidePanel[key])?[key].toString():'Scheduling';
  //     })
  //     return
  //   }

}




