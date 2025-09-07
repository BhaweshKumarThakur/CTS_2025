import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { RouterModule, RouterOutlet, RouterLink, Router } from '@angular/router';
import { LoggingService } from '../../services/logging.service';


@Component({
   selector: 'app-data-binding',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink, RouterOutlet, RouterModule],
  templateUrl: './data-binding.component.html',
  styleUrls: ['./data-binding.component.css'],
  providers: [LoggingService]
})
export class DataBindingComponent {

  name : string = 'Bhawesh (If you type anything here reflect everywhere)'
  age : number = 23
  company : string = 'Cognizant'
 selectCity : string = ''
 country : string = ''
  isIndia : boolean = true;
  constructor(private loggingService : LoggingService) {
    
  }
  buttonClicked(){
    alert('Clicked...')
  }
  changed(){
    alert('Option Changed')
  }

  // toggleCountry(){
  //   this.isIndia = !this.isIndia;
  // }

  CountryCheckIndia(){
    this.isIndia = true;
  }

  CountryCheckUSA(){
    this.isIndia = false;
  }

  navigateToTs(){
  
  }
   clog() {
    console.log("something Happend...")
    // let loggingService = new  LoggingService
    let name = 'bhawesh'
    this.loggingService.logToConsole('user is changed..'+ name)
  }
}
