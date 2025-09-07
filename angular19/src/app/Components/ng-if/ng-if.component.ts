import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ng-if',
  imports: [NgIf,FormsModule],
  templateUrl: './ng-if.component.html',
  styleUrl: './ng-if.component.css'
})
export class NgIfComponent {

  divVisibility : boolean =true;
  num1 : string = ''
  num2 : string = ''

  hide() {
    this.divVisibility=false
  }
  show() {
    this.divVisibility=true
  }
 

}
