import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'projectPractice1';
  strName :string = 'bhawesh' //Define string for one way data binding

  strImageName : string = 'bg1.jpg' //For property Binding


  // buttonClicked(){
  //   alert('Clicked...')
  // }


  strMessage : string = ''; // For parent to child communication
  
  strMessageFromParentToChild  : string = ''; //
  strMessageFromChildToParent : string = ''
  sendMessageToChild() {
    this.strMessageFromParentToChild = this.strMessage;
  }
  receivedDataFromChild(event1 : string) {
    this.strMessageFromChildToParent = event1;
  }

  //For directives...
  //*ngIf
  // bLogin : boolean = true;
  // displayLogin() {
  //   this.bLogin = true;
  // }

  // displayRegistration() {
  //   this.bLogin = false;
  // }


  // *ngFor
  // productsList = [
  //   {'id':101, 'name':'TV', 'discription':'Sony TV', 'cost':55000},
  //   {'id':102, 'name':'Googles', 'discription':'RayBan', 'cost':1000},
  //   {'id':103, 'name':'Watch', 'discription':'Sonata Watch', 'cost':5000},
  //   {'id':104, 'name':'Car', 'discription':'Supra', 'cost':200000},
  //   {'id':105, 'name':'Earphone', 'discription':'Realme', 'cost':800},
  // ]

  // bDisplayProducts : boolean = false;
  // displayProducts() {
  //   this.bDisplayProducts = true;
  // }



  // *ngSwitch
  // strData : string = '1';


  //ngClass
  bInternetStatus : boolean = true;
  ToggleInternetStatus() {
    this.bInternetStatus = !this.bInternetStatus;
  }

  //ngStyle
  strColor : string = 'green';
  strFontSize : string = '20'


 
}
