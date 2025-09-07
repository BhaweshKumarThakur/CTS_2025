import { NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-for',
  imports: [NgFor],
  templateUrl: './ng-for.component.html',
  styleUrl: './ng-for.component.css'
})
export class NgForComponent {

  cityList : string[] = ["Pune", "Bihar","Nepal","Bengal","Odisa"]
  employeeArray : any[] = [
    {empId:121, name:'AAA', city:'Pune', contactNo:'7737675'},
    {empId:456, name:'BBB', city:'Bihar', contactNo:'765676575'},
    {empId:242, name:'CCC', city:'Nepal', contactNo:'77393675'},
    {empId:577, name:'DDD', city:'Bengal', contactNo:'25326787'},
  ]
}
