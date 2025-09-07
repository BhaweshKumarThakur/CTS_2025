import { CommonModule } from '@angular/common';
import { Component, NgModule, OnInit } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-ngclass',
  imports: [CommonModule, FormsModule],
  templateUrl: './ngclass.component.html',
  styleUrl: './ngclass.component.css'
})
export class NgclassComponent implements OnInit{
  divBgColor:string = "bg-sccess";
  isChecked : boolean = true
  addClass : string = ''

  addDiv1Color(className:string) {
    this.divBgColor = className
  }

  ngOnInit(): void {
    console.log("Hello brother........")
  }
}
