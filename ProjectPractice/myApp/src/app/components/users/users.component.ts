import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-users',
  standalone: false,
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
  allowNewUser = false;
  // userCreatedStatus = 'No user is created'
  userName = 'Text User'
  isUserCreated = false;
  users = ['user1', 'user2']

  constructor() { 
  //   setTimeout(()=>{
  //     this.allowNewUser = true;
  //   },3000)
  // }

  // changeUserCreatedStatus() {
  //   this.isUserCreated = true
  //   // this.userCreatedStatus = 'User is created'
  //   this.users.push(this.userName)


  // }
  // onUpdateUser(event : Event) {
  //   this.userName = (event.target as HTMLInputElement).value;
  // }
  }
}
