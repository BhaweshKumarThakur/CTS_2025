
import { Component } from '@angular/core';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { NavComponent } from './Components/nav/nav.component';
import { DataBindingComponent } from './Components/data-binding/data-binding.component';
import { NgIfComponent } from './Components/ng-if/ng-if.component';
import { NgForComponent } from './Components/ng-for/ng-for.component';
import { NgclassComponent } from './Components/ngclass/ngclass.component';
import { NgstyeComponent } from './Components/ngstye/ngstye.component';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavComponent, DataBindingComponent, NgIfComponent, NgForComponent, NgclassComponent, RouterLink, CommonModule, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular19';
  constructor(private route : Router){}

  navigation(){
    this.route.navigate(['ngClass'])
  }
}
