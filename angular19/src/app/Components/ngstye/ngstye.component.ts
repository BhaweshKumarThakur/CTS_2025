import { NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ngstye',
  imports: [NgStyle,FormsModule],
  templateUrl: './ngstye.component.html',
  styleUrl: './ngstye.component.css'
})
export class NgstyeComponent {
 div1BckColor : string = ''
 isChecked : boolean = false

 addDiv1Color(color : string) {
  this.div1BckColor = color
 }

 myCss : any = {
  'background-color': 'red',
  'width' : '200px',
  'height': '200px'
 }
}
