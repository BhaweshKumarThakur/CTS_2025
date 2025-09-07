import { Component } from '@angular/core';

@Component({
  selector: 'app-users',
  standalone: false,
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
  userName: string = ''
  userLists :string[]  = []


  addUser() {
    this.userLists.push(this.userName)
    console.log(this.userLists)
  }
  RecivedDataFromChild(event1 : string) {
    this.userLists.push(event1)
  }

}
