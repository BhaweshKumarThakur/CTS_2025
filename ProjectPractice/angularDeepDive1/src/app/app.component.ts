import { Component } from '@angular/core';
import { COURSES } from '../db-data';
import { Course } from '../model/course';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
 
    data =  {
    title : 'Bhawesh'
  }
  title: any;
 
  onKeyUp(newTitle: string){
    this.data.title = newTitle
  }
   courses = COURSES;
  // coreCourse = COURSES[0]
  // rxjsCourse = COURSES[1]
  // ngrxCourse = COURSES[2]

  onCourseSelected(course:Course) {
    console.log('parent.. Clicked',course)
    
  }

}
